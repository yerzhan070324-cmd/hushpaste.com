// The file is read in this tab. Only the parser, worker and language models are downloaded.
export async function extract(file, language, progress, signal, limit) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  signal.throwIfAborted();
  if (String.fromCharCode(...bytes.subarray(0, 5)) === '%PDF-') {
    const pdf = await import('./vendor/pdf.min.mjs');
    pdf.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.min.mjs';
    const task = pdf.getDocument({data:bytes, isEvalSupported:false, useWasm:false, disableFontFace:true,
      enableXfa:false, stopAtErrors:true, verbosity:0});
    const cancel = () => task.destroy();
    signal.addEventListener('abort', cancel, {once:true});
    try {
      const doc = await task.promise;
      if (doc.numPages > 80) throw Error('limit');
      let text = '';
      for (let n = 1; n <= doc.numPages; n++) {
        signal.throwIfAborted();
        progress(n + ' / ' + doc.numPages);
        const page = await doc.getPage(n);
        const {items} = await page.getTextContent();
        const lines = items.map(i => (i.str || '') + (i.hasEOL ? '\n' : '')).join('').trim();
        page.cleanup();
        if (!lines) throw Error('scan');
        text += (n > 1 ? '\n\n' : '') + lines;
        if (text.length > limit) throw Error('limit');
      }
      return text;
    } finally {
      signal.removeEventListener('abort', cancel);
      await task.destroy();
    }
  }
  if (!(bytes[0] === 137 && bytes[1] === 80 || bytes[0] === 255 && bytes[1] === 216 ||
    String.fromCharCode(...bytes.subarray(8,12)) === 'WEBP')) throw Error('format');
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  try {
    if (bitmap.width * bitmap.height > 16000000) throw Error('limit');
    const scale = Math.min(1, 3200 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d', {alpha:false});
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  } finally { bitmap.close(); }
  const {default:ocr} = await import('./vendor/tesseract.esm.min.js');
  signal.throwIfAborted();
  const languages = {en:'eng',ru:'rus+eng',tr:'tur+eng',kk:'kaz+eng'};
  const worker = await ocr.createWorker(languages[language] || 'eng', 1, {
    workerPath:'/vendor/worker.min.js', workerBlobURL:false, cacheMethod:'none',
    langPath:'/vendor', corePath:'/vendor/tesseract-core-lstm.js',
    logger:e => { if (e.status === 'recognizing text') progress(Math.round(e.progress*100)+'%'); },
    errorHandler:() => {}
  });
  try {
    signal.throwIfAborted();
    const result = await worker.recognize(canvas);
    return result.data.text.trim();
  } finally { await worker.terminate(); }
}
