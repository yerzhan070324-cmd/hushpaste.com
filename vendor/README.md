# Self-hosted import dependencies

Files are copied from npm releases, never fetched from a CDN at runtime.
The editor loads these assets only for the corresponding import. Serve .mjs
as JavaScript and .wasm as application/wasm.

- pdfjs-dist 5.4.624, legacy/build/pdf.min.mjs and pdf.worker.min.mjs (Mozilla contributors, Apache-2.0).
- tesseract.js 6.0.1, dist/tesseract.esm.min.js, worker.min.js and license notices (Apache-2.0).
- tesseract.js-core 6.1.2, tesseract-core-lstm.js and .wasm (Apache-2.0).
- @tesseract.js-data/{eng,rus,tur,kaz} 1.0.0, 4.0.0_best_int/*.traineddata.gz
  (Tesseract trained data, Apache-2.0, npm wrapper MIT).

See LICENSE.txt and the bundled license notices. Verify the exact resources
after copying them with sha256sum -c SHA256SUMS from this directory.
