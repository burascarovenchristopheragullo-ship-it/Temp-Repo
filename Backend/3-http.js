const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/homepage') {
        res.end('WELCOME TO MY HOMEPAGE')
    } else if (req.url === '/about') {
        res.end('HELLO THIS IS A SHORT TEXT ABOUT ME')
    } else {
        res.end(`
            <h1>ERROR!</h1>
            <p>This page doesn't exist <button>Click Here to Return</button></p>
            `)
    }
})

server.listen(5000)