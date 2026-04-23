const fs = require('fs');
const files = ['src/App.jsx', 'src/components/Carousel.jsx', 'src/components/Present.jsx'];
files.forEach(f => {
  let txt = fs.readFileSync(f, 'utf8');
  txt = txt.replace(/"\/images\//g, '"images/');
  fs.writeFileSync(f, txt);
});
console.log('Paths fixed!');
