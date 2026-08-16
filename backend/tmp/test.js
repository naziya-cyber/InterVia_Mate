const { PDFParse } = require('pdf-parse');
console.log(PDFParse.length);
console.log(PDFParse.name);
try { 
  const p = new PDFParse({ data: Buffer.from('hello') }); 
  console.log('constructed'); 
} catch(e) { 
  console.error(e);
}
