const test = require('node:test');
const assert = require('node:assert');
const { apiUrlFrom, parseConnectQuery, dashboardUrlFrom } = require('../out/src/connect');

const KEY = '123e4567-e89b-42d3-a456-426614174000';
const query = (url, key = KEY) => new URLSearchParams({ url, key }).toString();

test('accepts a server address or its API URL', () => {
  const expected = 'https://time.example.com/api/hackatime/v1';
  assert.strictEqual(apiUrlFrom('https://time.example.com'), expected);
  assert.strictEqual(apiUrlFrom(' https://time.example.com/ '), expected);
  assert.strictEqual(apiUrlFrom(expected + '/'), expected);
});

test('allows plain http only on this computer', () => {
  assert.strictEqual(apiUrlFrom('http://localhost:3002'), 'http://localhost:3002/api/hackatime/v1');
  assert.strictEqual(apiUrlFrom('http://time.example.com'), undefined);
});

test('rejects addresses that could mislead', () => {
  assert.strictEqual(apiUrlFrom('https://time.example.com@evil.test'), undefined);
  assert.strictEqual(apiUrlFrom('https://time.example.com/steal'), undefined);
  assert.strictEqual(apiUrlFrom('javascript:alert(1)'), undefined);
  assert.strictEqual(apiUrlFrom('not a url'), undefined);
});

test('reads a connect link only with a valid key and server', () => {
  assert.deepStrictEqual(parseConnectQuery(query('https://time.example.com')), {
    apiUrl: 'https://time.example.com/api/hackatime/v1',
    apiKey: KEY,
    host: 'time.example.com',
  });
  assert.strictEqual(parseConnectQuery(query('https://time.example.com', 'abc')), undefined);
  assert.strictEqual(parseConnectQuery(query('http://time.example.com')), undefined);
  assert.strictEqual(parseConnectQuery(''), undefined);
});

test('opens the dashboard at the server root', () => {
  assert.strictEqual(dashboardUrlFrom('http://localhost:3002/api/hackatime/v1'), 'http://localhost:3002');
});
