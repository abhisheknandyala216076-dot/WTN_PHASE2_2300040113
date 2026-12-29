const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'sample-students.json');

function loadStudents() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload, null, 2));
}

const server = http.createServer((req, res) => {
  const method = req.method || 'GET';
  const requestUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = requestUrl.pathname;

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (method === 'GET' && pathname === '/health') {
    sendJson(res, 200, { status: 'UP', timestamp: new Date().toISOString() });
    return;
  }

  if (method === 'GET' && pathname === '/api/students') {
    const students = loadStudents();
    sendJson(res, 200, students);
    return;
  }

  const idMatch = pathname.match(/^\/api\/students\/(\d+)$/);
  if (method === 'GET' && idMatch) {
    const targetId = Number(idMatch[1]);
    const students = loadStudents();
    const student = students.find((s) => s.id === targetId);

    if (!student) {
      sendJson(res, 404, {
        error: 'Not Found',
        message: `Student with id ${targetId} does not exist`,
      });
      return;
    }

    sendJson(res, 200, student);
    return;
  }

  sendJson(res, 404, {
    error: 'Not Found',
    message: `Route ${method} ${pathname} not found`,
    availableEndpoints: ['GET /health', 'GET /api/students', 'GET /api/students/:id'],
  });
});

server.listen(PORT, () => {
  console.log(`Student JSON API running at http://localhost:${PORT}`);
  console.log(`  GET http://localhost:${PORT}/api/students`);
  console.log(`  GET http://localhost:${PORT}/api/students/101`);
});
