import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const pass = JSON.parse(readFileSync(new URL('../wallet/source/pass.json', import.meta.url)));
test('Wallet identity matches the installed TRC certificate', () => {
  assert.equal(pass.formatVersion, 1);
  assert.equal(pass.passTypeIdentifier, 'pass.io.tinyrobotcompany.businesscard');
  assert.equal(pass.teamIdentifier, '2PA85SU4UQ');
  assert.equal(pass.organizationName, 'Tiny Robot Company');
});
test('Wallet QR contains the approved contact rather than a website link', () => {
  const qr=pass.barcodes?.[0];
  assert.equal(qr?.format,'PKBarcodeFormatQR');
  assert.ok(qr.message.startsWith('BEGIN:VCARD\r\n'));
  for(const line of ['FN:Dr Simon Holmes','ORG:Tiny Robot Company','TITLE:Founder','TEL;TYPE=CELL:+33631292338','EMAIL;TYPE=INTERNET:hello@tinyrobotcompany.io','URL:https://www.tinyrobotcompany.io/']) assert.ok(qr.message.split('\r\n').includes(line));
});
test('TRC styling and visible contact fields are present', () => {
  assert.equal(pass.backgroundColor,'rgb(10, 10, 10)');
  assert.equal(pass.generic?.primaryFields?.[0]?.value,'Dr Simon Holmes');
  assert.equal(pass.generic?.secondaryFields?.[0]?.value,'hello@tinyrobotcompany.io');
  assert.equal(pass.generic?.auxiliaryFields?.[0]?.value,'+33 6 31 29 23 38');
  assert.equal(pass.sharingProhibited,false);
  assert.equal(pass.nfc,undefined);
});

test('signed Wallet source matches its manifest and packaged deliverable', async () => {
  const { createHash } = await import('node:crypto');
  const { execFileSync } = await import('node:child_process');
  const manifest = JSON.parse(readFileSync(new URL('../wallet/source/manifest.json', import.meta.url)));
  const archive = new URL('../wallet/TRC-Simon-Holmes.pkpass', import.meta.url).pathname;
  const names = [...Object.keys(manifest), 'manifest.json', 'signature'];
  const entries = execFileSync('unzip', ['-Z1', archive], { encoding: 'utf8' }).trim().split('\n');
  assert.deepEqual(entries.sort(), names.sort());
  for (const name of names) {
    const bytes = readFileSync(new URL('../wallet/source/' + name, import.meta.url));
    assert.deepEqual(execFileSync('unzip', ['-p', archive, name]), bytes);
    if (manifest[name]) assert.equal(createHash('sha1').update(bytes).digest('hex'), manifest[name]);
  }
});
