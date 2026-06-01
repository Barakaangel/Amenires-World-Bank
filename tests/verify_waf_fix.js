
const wafMiddleware = (req, res, next) => {
  const body = JSON.stringify(req.body);
  const patterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|EXEC|EXECUTE)\b)/i
  ];

  for (const pattern of patterns) {
    if (pattern.test(body)) {
      return res.status(403).json({ status: 'error', message: 'Blocked' });
    }
  }
  next();
};

const mockRequest = {
  body: { query: 'SELECT * FROM users' },
  query: {},
  params: {},
  path: '/test',
  get: () => 'mock-ua'
};

const mockResponse = {
  status: function(code) {
    this.statusCode = code;
    return this;
  },
  json: function(data) {
    this.body = data;
    return this;
  }
};

const next = () => {
  console.log('Middleware passed - Request allowed');
};

console.log('Testing WAF with populated body...');
wafMiddleware(mockRequest, mockResponse, next);

if (mockResponse.statusCode === 403) {
  console.log('SUCCESS: WAF correctly blocked the malicious request body.');
} else {
  console.log('FAILURE: WAF failed to block the malicious request body.');
  process.exit(1);
}
