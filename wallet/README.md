# TRC Apple Wallet business card

[TRC-Simon-Holmes.pkpass](TRC-Simon-Holmes.pkpass) is the signed card Simon installed and approved on his iPhone on 30 November 2026. AirDrop it to the iPhone, open it and select **Add**.

The generic pass uses TRC colours and the existing robot artwork. Its native QR contains a complete vCard with the approved mobile and main website URL. Compatible scanners can offer to save the contact without a webpage; recipients confirm the import. Sharing the pass sends the Wallet card itself. This pass does not enable NFC or Android Wallet installation; Android recipients can scan its QR.

Apple renders the native Wallet QR and offers no mascot overlay option. With Simon’s approval, only the website and downloadable PNG/SVG have the central mascot. The installed Wallet pass remains unchanged.

## Creation procedure

1. Register `pass.io.tinyrobotcompany.businesscard` in Apple Developer under team `2PA85SU4UQ`.
2. In macOS Keychain Access, use Certificate Assistant → Request a Certificate From a Certificate Authority to save a CSR. Upload it when creating the Pass Type ID certificate. Import the certificate into the login keychain alongside its private key.
3. Define identity, colours, fields and back links in `source/pass.json`. Set the QR message to the complete vCard from `app/data/contact.ts`.
4. Rasterize `public/brand/icon.svg` into icon (29 × 29) and logo (50 × 50) PNGs, and `public/brand/mascot.svg` into thumbnail (90 × 90) PNGs. Include 1×, 2× and 3× sizes. These ready-to-use images are preserved in `source/`.
5. Hash the payload files into `manifest.json`, sign using the Keychain identity, then ZIP the bundle at the archive root with a `.pkpass` extension.
6. Verify the signature and archive, then install on an iPhone and test with recipient phones.

The private key stays in Keychain. Never commit a private key, CSR, signing-identity export or password. The public certificate chain inside the signed pass is expected. The signing certificate expires **30 December 2027**; renew it before signing new passes after that date.

## Rebuild after changes

Use a feature worktree. Edit `source/pass.json` or the PNGs, keeping the QR aligned with `app/data/contact.ts`. Re-sign and redistribute after every change: installed cards do not automatically update. Keep the pass type and serial number stable for updates to this card.

From the repository root, generate the manifest. SHA-1 hashes are required by Apple’s manifest format; the signature uses SHA-256.

```sh
node --input-type=module <<'JS'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const directory = 'wallet/source';
const files = readdirSync(directory).filter(name => name === 'pass.json' || name.endsWith('.png')).sort();
const manifest = Object.fromEntries(files.map(name => [name,
  createHash('sha1').update(readFileSync(directory + '/' + name)).digest('hex')]));
writeFileSync(directory + '/manifest.json', JSON.stringify(manifest));
JS
security cms -S -N 'Pass Type ID: pass.io.tinyrobotcompany.businesscard' \
  -T -G -H SHA256 -u 6 \
  -i wallet/source/manifest.json -o wallet/source/signature
```

Approve the macOS signing prompt. The matching private key and Apple WWDR G4 intermediate must be available in Keychain. Verify the full chain using the Mac’s Apple roots:

```sh
mkdir -p .artifacts/wallet
security find-certificate -a -c 'Apple Root CA' -p \
  /System/Library/Keychains/SystemRootCertificates.keychain > .artifacts/wallet/apple-roots.pem
openssl smime -verify -inform DER -in wallet/source/signature \
  -content wallet/source/manifest.json -CAfile .artifacts/wallet/apple-roots.pem \
  -purpose any -out .artifacts/wallet/verified-manifest.json
cmp wallet/source/manifest.json .artifacts/wallet/verified-manifest.json
```

Create a fresh archive; move any previous output aside first so stale ZIP entries cannot survive:

```sh
node --input-type=module <<'JS'
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
const output = resolve('.artifacts/wallet/TRC-Simon-Holmes.pkpass');
if (existsSync(output)) throw new Error('Move the previous output aside before packaging');
const files = Object.keys(JSON.parse(readFileSync('wallet/source/manifest.json', 'utf8')));
execFileSync('/usr/bin/zip', ['-X', '-q', output, ...files, 'manifest.json', 'signature'], { cwd: 'wallet/source' });
JS
unzip -t .artifacts/wallet/TRC-Simon-Holmes.pkpass
```

Replace `wallet/TRC-Simon-Holmes.pkpass` with the verified output, run `npm test`, install on iPhone and test the QR before committing. Tests verify content and bundle consistency; they cannot prove phone-specific import behaviour or Apple certificate trust.

## Verification of the first card

Three content tests were observed failing before the original pass was populated, then passed. All ten manifest hashes matched. OpenSSL verified the detached signature against Apple roots and the recovered manifest matched exactly. ZIP integrity and entry names were checked. Simon confirmed installation and appearance in Wallet. Device QR import remains a separate manual check.

Reference: [Apple: Building a pass](https://developer.apple.com/documentation/walletpasses/building-a-pass).
