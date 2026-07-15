import express, { type Request, type Response } from 'express';
import SwaggerUI from 'swagger-ui-express'
import swaggerDocument from './open-api.json' with { type: 'json' };

const app = express();
const PORT = 3000;

app.use(express.json()); // automatically parse incoming JSON payloads

interface TaskParams {
  id: string;
}

// Define Task object
interface Task {
  id: number;
  title: string;
  done: boolean;
}

// in-memory data store pre-filled with 3 sample tasks
let tasks: Task[] = [
  { id: 1, title: 'Learn vanilla Node.js HTTP routing', done: true },
  { id: 2, title: 'Build a /tasks GET endpoint', done: false },
  { id: 3, title: 'Refactor the project to Express', done: false }
];

// ----------- GET ENDPOINTS -----------
app.get('/', (req: Request, res: Response) => {
  const responseData = { 
    "name": "Task API", 
    "version": "1.0", 
    "endpoints": ["/tasks"] 
  };
  res.status(200).send(JSON.stringify(responseData));
});

app.get('/health', (req: Request, res: Response) => {
  const responseData = {
    status: 'alive'
  };
  res.status(200).send(JSON.stringify(responseData));
});

app.get('/tasks', (req: Request, res: Response) => {
  res.status(200).send(JSON.stringify(tasks));
});

app.get('/tasks/:id', (req: Request<TaskParams>, res: Response) => {
  const taskId = parseInt(req.params.id, 10);
  const task = get_task(taskId);
  if (task) {
    res.status(200).send(JSON.stringify(task));
    return;
  }

  // if no task matching the id is found, return 404
  const responseData = {
    "error": `Task ${taskId} not found}`
  };
  res.status(404).send(JSON.stringify(responseData));
});

// SwaggerUI
app.use('/docs', SwaggerUI.serve);
app.get('/docs', SwaggerUI.setup(swaggerDocument));

// ----------- POST ENDPOINTS -----------

app.post('/tasks', (req: Request, res: Response) => { 
  // validate input
  if (validate_input_post(req.body)) {
    res.status(404).send('Bad Request: Title must be a valid and non-empty string.');
    return;
  }

  // new id = highest_id + 1
  let highest_id: number = -1;
  for (const task of tasks) {
    if (task.id > highest_id) {
      highest_id = task.id;
    }
  }
  const new_id = highest_id + 1;

  const newTask = {
    id: new_id,
    title: req.body.title.trim(),
    done: false
  };
  tasks.push(newTask);

  res.status(201).send(JSON.stringify(tasks[new_id]));
});

// ----------- PUT ENDPOINTS -----------

app.put('/tasks/:id', (req: Request<TaskParams>, res: Response) => {
  // search task
  const taskId = parseInt(req.params.id, 10);
  const task = get_task(taskId);
  if (!task) {
    const responseData = {
      "error": `Task ${taskId} not found}`
    };
    res.status(404).send(JSON.stringify(responseData));
    return;
  }

  // validate new title and update
  const { title, done } = req.body;
  
  if ('title' in req.body) {
    if (typeof title === 'string') { 
      if (title.trim()!=='') {
        task.title = title;
      } else {
        res.status(400).send('Bad Request: Title can only be updated to a valid and non-empty string.');
        return;
      }
    } else {
      res.status(400).send('Bad Request: Title can only be updated to a valid and non-empty string.');
      return;
    }
  } 

  // validate done and update
  if ('done' in req.body) {
    if (typeof done === 'boolean') { task.done = done; }
    else {
      res.status(400).send('Bad Request: Done must be boolean.');
      return;
    }
  } 

  res.status(200).send(JSON.stringify(task));
});

// ----------- DELETE ENDPOINTS -----------

app.delete('/tasks/:id', (req: Request<TaskParams>, res: Response) => {
  const taskId = parseInt(req.params.id, 10);
  const task = get_task(taskId);
  if (!task) {
    const responseData = {
      "error": `Task ${taskId} not found}`
    };
    res.status(404).send(JSON.stringify(responseData));
    return;
  }

  tasks.splice(taskId, 1); 
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}/`);
});

// ----------- AUX FUNCTIONS -----------

function validate_input_post(task: Task): boolean {
  const { title, done } = task;

  // validate title
  if (!('title' in task) || typeof title !== 'string') { return false; }
  else if (title.trim() === '') { return false; }

  // validate done
  if (!done && typeof done !== 'boolean') { return false; }

  return true;
}

function get_task(taskId: number): Task | null {
  for (const task of tasks) {
    if (task.id === taskId) {
      return task;
    }
  }
  return null;
}