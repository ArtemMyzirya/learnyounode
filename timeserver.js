const net = require('net');

function now() {
  const d = new Date();
  return d.getFullYear() + '-' +
    String(d.getMonth()+1).padStart(2,'0') + '-' +
    String(d.getDate()).padStart(2,'0') + ' ' +
    String(d.getHours()).padStart(2,'0') + ':' +
    String(d.getMinutes()).padStart(2,'0');
}

const server = net.createServer(socket => {
  socket.end(now() + '\n');
});

server.listen(Number(process.argv[2]));