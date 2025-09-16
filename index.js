const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const command = args[0];
const file = args[1];

const filePath = file ? path.join(__dirname, file) : null;

const readLines = (file) => {
    if (!fs.existsSync(file)) {
        return null;
    }
    return fs.readFileSync(file, 'utf-8').split('\n').filter(Boolean);
};

const writeLines = (file, lines) => {
    fs.writeFileSync(file, lines.join('\n'));
};

switch (command) {
    case 'read':
    case 'list':
        if (!filePath) {
            console.log('Please specify a file to read.');
            process.exit(1);
        }
        const lines = readLines(filePath);
        if (lines === null) {
            console.log(`No file found: ${file}`);
            process.exit(1);
        }
        lines.forEach((line, index) => {
            console.log(`${index + 1}. ${line}`);
        });
        if (command === 'list') {
            console.log(`Total records: ${lines.length}`);
        }
        break;

    case 'create':
        const record = args[2];
        if (!filePath || !record) {
            console.log('Usage: node index.js create <file> "<record>"');
            process.exit(1);
        }
        const currentLines = fs.existsSync(filePath) ? readLines(filePath) : [];
        currentLines.push(record);
        writeLines(filePath, currentLines);
        console.log(`Created record #${currentLines.length}`);
        break;

    case 'update':
        const lineNumUpdate = parseInt(args[2], 10);
        const newText = args[3];
        if (!filePath || isNaN(lineNumUpdate) || !newText) {
            console.log('Usage: node index.js update <file> <line_number> "<new_text>"');
            process.exit(1);
        }
        let linesUpdate = readLines(filePath);
        if (linesUpdate === null || lineNumUpdate <= 0 || lineNumUpdate > linesUpdate.length) {
            console.log(`Error: Line number ${lineNumUpdate} does not exist.`);
            process.exit(1);
        }
        linesUpdate[lineNumUpdate - 1] = newText;
        writeLines(filePath, linesUpdate);
        console.log(`Updated record #${lineNumUpdate}`);
        break;

    case 'delete':
        const lineNumDelete = parseInt(args[2], 10);
        if (!filePath || isNaN(lineNumDelete)) {
            console.log('Usage: node index.js delete <file> <line_number>');
            process.exit(1);
        }
        let linesDelete = readLines(filePath);
        if (linesDelete === null || lineNumDelete <= 0 || lineNumDelete > linesDelete.length) {
            console.log(`Error: Line number ${lineNumDelete} does not exist.`);
            process.exit(1);
        }
        linesDelete.splice(lineNumDelete - 1, 1);
        writeLines(filePath, linesDelete);
        console.log(`Deleted record #${lineNumDelete}`);
        break;

    case 'register':
        const email = args[1];
        const password = args[2];
        const usersFile = path.join(__dirname, 'users.txt');

        if (!email || !password) {
            console.log('Usage: node index.js register <email> <password>');
            process.exit(1);
        }

        let users = [];
        if (fs.existsSync(usersFile)) {
            users = readLines(usersFile).map(line => JSON.parse(line));
        }

        if (users.find(user => user.email === email)) {
            console.log('User already exists');
            process.exit(1);
        }

        users.push({ email, password });
        writeLines(usersFile, users.map(user => JSON.stringify(user)));
        console.log(`Registered ${email}`);
        break;

    case 'login':
        const loginEmail = args[1];
        const loginPassword = args[2];
        const usersLoginFile = path.join(__dirname, 'users.txt');

        if (!loginEmail || !loginPassword) {
            console.log('Usage: node index.js login <email> <password>');
            process.exit(1);
        }

        if (!fs.existsSync(usersLoginFile)) {
            console.log('Invalid credentials');
            process.exit(1);
        }

        const loginUsers = readLines(usersLoginFile).map(line => JSON.parse(line));
        const foundUser = loginUsers.find(user => user.email === loginEmail && user.password === loginPassword);

        if (foundUser) {
            console.log('Login successful');
            process.exit(0);
        } else {
            console.log('Invalid credentials');
            process.exit(1);
        }
        break;

    default:
        console.log('Unknown command. Please use one of: read, create, update, delete, list, login, register');
        break;
}
