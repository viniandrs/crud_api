use std::env;
use tiny_http::{Header, Response, Server};

fn main() {    
    let args: Vec<String> = env::args().collect();
    let default_port = "8080".to_string();
    let port = args.get(1).unwrap_or(&default_port);
    let addr: String = format!("0.0.0.0:{}", port);

    let server = Server::http(&addr).unwrap();
    println!("Server initialized on {addr}");

    for request in server.incoming_requests() {
        let response = match request.url() {
            "/endpoint1" => Response::from_string(r#"{"message": "Hello from endpoint1!"}"#)
                .with_header(Header::from_bytes(&b"Content-Type"[..], &b"application/json"[..]).unwrap()),
            "/endpoint2" => Response::from_string(r#"{"message": "Hello from endpoint2!"}"#)
                .with_header(Header::from_bytes(&b"Content-Type"[..], &b"application/json"[..]).unwrap()),
            _ => Response::from_string("Not found").with_status_code(404),
        };
        request.respond(response).unwrap();
    }
}