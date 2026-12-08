// Ubah semua file .pgn di folder assets jadi kembaran.js, supaya tiap file jadi lawan bawaan di game
// (juga jalan kalau game dibuka langsung dari file, tanpa server).
// Cara pakai setelah menambah / mengganti file PGN di folder ini:  node assets/buat-kembaran.js
const fs = require('fs'), path = require('path');
const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.toLowerCase().endsWith('.pgn')).sort();
const list = files.map(f => ({ file: f, text: fs.readFileSync(path.join(dir, f), 'utf8') }));
fs.writeFileSync(path.join(dir, 'kembaran.js'),
  '// Dibuat otomatis dari: ' + files.join(', ') + '\n// Jangan diedit manual. Jalankan: node assets/buat-kembaran.js\nwindow.KEMBARAN_FILES=' + JSON.stringify(list) + ';\n');
console.log('kembaran.js dibuat dari', files.length, 'file PGN:', files.join(', '));
