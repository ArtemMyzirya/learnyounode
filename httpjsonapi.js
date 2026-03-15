const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);

  if (parsed.pathname === '/api/parsetime') {
    const date = new Date(parsed.query.iso);
    const result = {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds()
    };
    res.end(JSON.stringify(result));
  }

  if (parsed.pathname === '/api/unixtime') {
    const date = new Date(parsed.query.iso);
    res.end(JSON.stringify({ unixtime: date.getTime() }));
  }
});

server.listen(Number(process.argv[2]));