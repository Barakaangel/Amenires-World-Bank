
/**
 * Standalone verification of WAF logic bypass
 */

// Mock the WAF middleware logic
const WAFRules = {
  SQL_INJECTION_PATTERNS: [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|EXEC|EXECUTE)\b)/i,
    /(\b(OR|AND)\s+\d+\s*=\s*\d+)/i,
    /(\-\-|\#|\/\*|\*\/)/,
    /(\b(0x[0-9a-f]+)\b)/i
  ]
};

const wafLogic = (req) => {
  const violations = [];
  const body = JSON.stringify(req.body);
  const query = JSON.stringify(req.query || {});
  const params = JSON.stringify(req.params || {});
  const combinedInput = `${body} ${query} ${params}`;

  for (const pattern of WAFRules.SQL_INJECTION_PATTERNS) {
    if (pattern.test(combinedInput)) {
      violations.push({ type: 'sql_injection', pattern: pattern.toString() });
    }
  }
  return violations;
};

// Simulation 1: WAF runs before body parser
// In Express, if it runs before express.json(), req.body is undefined
const reqBeforeBodyParser = {
  body: undefined,
  query: {},
  params: {}
};

console.log('--- Simulation 1: WAF runs BEFORE body-parser ---');
console.log('Incoming malicious payload in body, but body is unparsed (undefined).');
const violations1 = wafLogic(reqBeforeBodyParser);
console.log('JSON.stringify(undefined) is:', JSON.stringify(reqBeforeBodyParser.body));
console.log('Violations detected:', violations1.length);
if (violations1.length === 0) {
  console.log('❌ VULNERABILITY CONFIRMED: WAF is blind to unparsed body!');
}

// Simulation 2: WAF runs after body parser
const reqAfterBodyParser = {
  body: { query: "SELECT * FROM users WHERE id = '1' OR 1=1 --" },
  query: {},
  params: {}
};

console.log('\n--- Simulation 2: WAF runs AFTER body-parser ---');
console.log('Incoming malicious payload in parsed body.');
const violations2 = wafLogic(reqAfterBodyParser);
console.log('Violations detected:', violations2.length);
if (violations2.length > 0) {
  console.log('✅ Success: WAF detected the payload in the parsed body.');
} else {
  console.log('❌ Failure: WAF did not detect the payload even when parsed.');
}
