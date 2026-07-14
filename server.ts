import express, { type Request, type Response } from 'express';

const app = express();
const PORT = 3000;

app.use(express.json()); // automatically parse incoming JSON payloads

interface TaskParams {
  id: number;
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
  const taskId = req.params.id;
  for (const task of tasks) {
    if (task.id === taskId) {
      res.status(200).send(JSON.stringify(task));
      return;
    }
  }

  const responseData = {
    "error": `Task ${taskId} not found}`
  };
  res.status(404).send(JSON.stringify(responseData));
});

// ----------- POST ENDPOINTS -----------

app.post('/tasks', async (req: Request, res: Response) => {
  const { title } = req.body.title;
  
  // validate input
  if (!title || typeof title !== 'string' || title.trim() === '') {
    res.status(400).send('Bad Request: Title must be a valid non-empty string.');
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
  tasks.push( {
    id: new_id,
    title: title.trim(),
    done: false
  });

  res.status(201).send(JSON.stringify(tasks[new_id]));
});

app.listen(PORT, () => {
  console.log(`🚀 Express server running at http://localhost:${PORT}/`);
});