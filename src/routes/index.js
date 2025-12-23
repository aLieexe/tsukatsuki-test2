const HomeController = require('../controllers/homeController');

const homeController = new HomeController();

function routes(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    if (pathname === '/' && req.method === 'GET') {
        homeController.getHome(req, res);
    } else if (pathname === '/api/todos' && req.method === 'GET') {
        homeController.getTodos(req, res);
    } else if (pathname === '/api/todos' && req.method === 'POST') {
        homeController.createTodo(req, res);
    } else if (pathname.match(/^\/api\/todos\/\d+$/) && req.method === 'PATCH') {
        const id = pathname.split('/')[3];
        homeController.toggleTodo(req, res, id);
    } else if (pathname.match(/^\/api\/todos\/\d+$/) && req.method === 'DELETE') {
        const id = pathname.split('/')[3];
        homeController.deleteTodo(req, res, id);
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
}

module.exports = routes;