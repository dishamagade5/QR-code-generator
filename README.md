# QR-code-generator
## How This Project Works

1. The user enters an `id` and `price` in `client/index.html` and submits the form.
2. `client/client.js` prevents default reload and sends a `POST` request with JSON to `/generate-qr`.
3. The Express server (`server/app.js`) parses the body, validates input, and generates a PNG `Buffer` using `qrcode`.
4. The server responds with `image/png`, and the browser converts it via `Blob` + `URL.createObjectURL` to render `<img>`.
5. Previous blob URLs are revoked with `URL.revokeObjectURL` to avoid browser memory leaks.

## Key Takeaways

- **Paths & Structure:** Handled split `client/` and `server/` folders with `path.join`.
- **Networking:** Understood same-origin vs multi-port setups, `CORS`, `404` route errors, and `POST` payloads.
- **Node & Express:** Learned how `require('express')` returns a callable factory (`const app = express()`) and how middleware runs in order.
- **Memory Management:** Differentiated server `Buffer` from browser `Blob` and learned how browser RAM leaks happen.
