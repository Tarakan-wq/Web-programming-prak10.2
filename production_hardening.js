const http = require('http');

// ВИМОГА: Використовуємо process.env.PORT
const port = process.env.PORT || process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // 1. БЕЗПЕКА ТА CORS: Встановлюємо заголовки для кожної відповіді
  // Ці заголовки захищають від вбудовування вашого сайту в iframe (Clickjacking), 
  // підміни типів файлів та витоку інформації про джерело переходу.
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  
  // Дозволяємо браузерам з інших доменів робити запити до нашого API
  res.setHeader('Access-Control-Allow-Origin', '*'); 

  // Обертаємо всю логіку маршрутизації в try...catch. 
  // Це гарантує, що будь-яка синхронна помилка буде спіймана, і сервер продовжить працювати.
  try {
    // 2. Обробка CORS Preflight (OPTIONS)
    // Браузери часто надсилають попередній запит OPTIONS, щоб перевірити дозволи CORS
    if (req.method === 'OPTIONS' && req.url === '/health') {
      res.statusCode = 204; // 204 No Content - успішно, але без тіла
      return res.end();
    }

    // 3. Обробка /health (Healthcheck)
    // Використовується балансувальниками навантаження (напр., AWS або Docker), 
    // щоб переконатися, що ваш сервер "живий"
    if (req.method === 'GET' && req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true }));
    }

    // 4. Обробка /boom (Симуляція критичної помилки)
    if (req.method === 'GET' && req.url === '/boom') {
      // Штучно викидаємо помилку, щоб перевірити наш захист
      throw new Error('Boom! Simulated internal error.');
    }

    // 5. Невідомі маршрути
    res.statusCode = 404;
    res.end('Not Found');

  } catch (error) {
    // 6. ПЕРЕХОПЛЕННЯ ПОМИЛОК (Keep server alive)
    // Сюди потрапить помилка з маршруту /boom або будь-яка інша непередбачена біда
    if (!res.headersSent) {
      res.statusCode = 500;
      res.end('Internal Server Error');
    }
  }
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});