const fs = require('fs');
const path = require('path');
const DbService = require('../services/dbService');

class HomeController {
    constructor() {
        this.dbService = new DbService();
    }

    getHome(req, res) {
        const filePath = path.join(__dirname, '../views/index.html');
        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading page');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(content);
            }
        });
    }

    async getTodos(req, res) {
        try {
            const todos = await this.dbService.getAllTodos();
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(todos));
        } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: err.message }));
        }
    }

    async createTodo(req, res) {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', async () => {
            try {
                const { title } = JSON.parse(body);
                const todo = await this.dbService.createTodo(title);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(todo));
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: err.message }));
            }
        });
    }

    async toggleTodo(req, res, id) {
        try {
            const todo = await this.dbService.toggleTodo(id);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(todo));
        } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: err.message }));
        }
    }

    async deleteTodo(req, res, id) {
        try {
            await this.dbService.deleteTodo(id);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Deleted' }));
        } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: err.message }));
        }
    }
}

module.exports = HomeController;