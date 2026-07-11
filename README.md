# Simple HTTP Server
A minimal Rust HTTP server with two JSON endpoints.
Runs on a configurable port. ~20 lines of code.

## Setup

1. Install Rust (if not already):

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

2. Clone this repository.

3. Compile using cargo:

```bash
cargo build
```

## Run the Server
Start the server with the default port (8080):

```bash
cargo run
```

Specify a custom port:

```bash
cargo run -- 3000
```

You’ll see:

```text
Server initialized on 0.0.0.0:8080
```

## Endpoints

|Path	| Method | Response |
| ----- | ------ | -------- |
|/endpoint1	| GET	| {"message": "Hello from endpoint1!"} |
|/endpoint2	| GET	| {"message": "Hello from endpoint2!"} |
|any other	| GET	| Not found (404) |


### Test with curl
```bash
curl http://localhost:8080/endpoint1
# {"message": "Hello from endpoint1!"}

curl http://localhost:8080/endpoint2
# {"message": "Hello from endpoint2!"}

curl http://localhost:8080/foobar
# Not found
```

### Test in a Browser
Open http://localhost:8080/endpoint1 – you’ll see the JSON response directly.

## How It Works
Uses the tiny_http crate for a lightweight, synchronous HTTP server.

Listens on all interfaces (0.0.0.0).

Parses the request URL and returns the appropriate JSON response with the correct Content-Type header.

Port is taken from the first command-line argument, defaulting to 8080.

## Stop the Server
Press Ctrl+C in the terminal.

