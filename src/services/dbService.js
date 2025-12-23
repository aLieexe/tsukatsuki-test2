require('dotenv').config();

class DbService {
    constructor() {
        this.pg = require('pg');
        this.pool = new this.pg.Pool({
            connectionString: process.env.DATABASE_URL,
        });
    }

    async query(text, params) {
        const client = await this.pool.connect();
        try {
            const res = await client.query(text, params);
            return res;
        } finally {
            client.release();
        }
    }

    async getAllTodos() {
        const result = await this.query('SELECT * FROM todos ORDER BY created_at DESC');
        return result.rows;
    }

    async createTodo(title) {
        const result = await this.query(
            'INSERT INTO todos (title) VALUES ($1) RETURNING *',
            [title]
        );
        return result.rows[0];
    }

    async toggleTodo(id) {
        const result = await this.query(
            'UPDATE todos SET completed = NOT completed WHERE id = $1 RETURNING *',
            [id]
        );
        return result.rows[0];
    }

    async deleteTodo(id) {
        await this.query('DELETE FROM todos WHERE id = $1', [id]);
    }

    async close() {
        await this.pool.end();
    }
}

module.exports = DbService;