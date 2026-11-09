const fs = require('fs');
const buffer = fs.readFileSync('c:\\Users\\tamu\\Downloads\\4422. WANGSIT CPNS & PPPK 2024 2025.pdf');

let count = 0;
let offset = 0;
while (count < 8 && offset < buffer.length) {
  const start = buffer.indexOf(Buffer.from([0xFF, 0xD8, 0xFF]), offset);
  if (start === -1) break;
  const end = buffer.indexOf(Buffer.from([0xFF, 0xD9]), start + 3);
  if (end === -1) break;
  const imgBuffer = buffer.slice(start, end + 2);
  if (imgBuffer.length > 20000) {
    count++;
    fs.writeFileSync('temp_page_' + count + '.jpg', imgBuffer);
    console.log('Saved temp_page_' + count + '.jpg (' + (imgBuffer.length/1024).toFixed(1) + ' KB)');
  }
  offset = end + 2;
}

