const http = require('http');

// ВИМОГА: Використати process.env.PORT
// Якщо змінна оточення PORT є — беремо її.
// Якщо немає — намагаємося взяти аргумент командного рядка.
// Якщо й він відсутній — використовуємо резервний порт 3000.
const port = process.env.PORT || process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // ВИМОГА: Обробити GET / і повернути статус 200
  if (req.method === 'GET' && req.url === '/') {
    res.statusCode = 200;
    res.end('Environment config works perfectly!');
  } else {
    // Для всіх інших маршрутів
    res.statusCode = 404;
    res.end('Not Found');
  }
});

// ВИМОГА: Запустити сервер, навіть якщо CLI-аргумент не передано
server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});