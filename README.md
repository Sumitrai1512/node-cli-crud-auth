# CLI CRUD and Auth

A Node.js command-line application that performs file-based CRUD operations and simple user authentication.

## Commands

- `node index.js read <filename>` — read and print the contents of the file.
- `node index.js create <filename> "<text>"` — append a new record to the file.
- `node index.js update <filename> <record_number> "<new_text>"` — update a record in the file.
- `node index.js delete <filename> <record_number>` — delete a record from the file.
- `node index.js list <filename>` — list all records with their line numbers.
- `node index.js login <email> <password>` — check credentials against users.txt.
- `node index.js register <email> <password>` — add a new user to users.txt.
