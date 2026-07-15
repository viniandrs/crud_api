# Task API
A simple REST API built with Express and TypeScript for managing tasks. It uses an in‑memory data store and includes Swagger UI documentation.

## Features

- List all tasks
- Get a single task by ID
- Create a new task
- Update an existing task (title and/or done status)
- Delete a task
- Built‑in OpenAPI documentation via Swagger UI

## Prerequisites
- [Node.js](https://nodejs.org/)

## Installation & Running
Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd <project-folder>
npm install
```

Run the server with a single command (`launch.sh` uses `tsx` to execute TypeScript directly):
```bash
./launch.sh
```

Alternatively, if you prefer to compile first:
```bash
npm run build   # compiles to ./dist
npm start       # runs the compiled JavaScript
```

The server will start at `http://localhost:3000`.

## API Endpoints
|Method|Endpoint|Description|Request Body (JSON)|Response|
|-|-|-|-|-|
|GET	|/          |	API metadata (name, version, endpoints)	| –	                                                         | 200 with API info
|GET	|/health    |	Health check	                        | –	                                                         | 200 with { status: "alive" }
|GET	|/tasks     |	Retrieve all tasks	                    | –	                                                         | 200 with array of tasks
|GET	|/tasks/:id |	Retrieve a single task by ID            | –	                                                         | 200 with task object or 404
|POST	|/tasks     |	Create a new task	                    | { "title": "string" } (done defaults to false)	         | 201 with created task
|PUT	|/tasks/:id |	Update an existing task	                | { "title": "string", "done": "boolean" } (optional fields) | 200 with updated task or 400/404
|DELETE	|/tasks/:id |	Delete a task	                        | –	                                                         | 204 No Content or 404

## Example `curl` Request

Below is a full `curl -i` request for creating a new task and the corresponding response:

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write a README"}'
```

### Output:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 42
Date: Wed, 15 Jul 2026 10:00:00 GMT
Connection: keep-alive

{"id":4,"title":"Write a README","done":false}
```

## Swagger UI

API documentation is available at the `/docs` endpoint.

- ![SwaggerUI screenshot](./media/swaggerui-screenshot.png)
