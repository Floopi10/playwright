const { test } = require('@playwright/test');

test('prints non-ASCII text', () => {
  process.stdout.write('string: Привет, 你好, café\n');
  process.stdout.write(Buffer.from('buffer: Привет, 你好, café\n'));
});
