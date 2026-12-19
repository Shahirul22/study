// Build the single offline HTML: node Study/src/build.js
const fs = require('fs'), path = require('path');
const src = __dirname, out = path.join(src, '..', 'SCSE2133-Study.html');
const rd = f => fs.readFileSync(path.join(src, f), 'utf8');
const files = fs.readdirSync(path.join(src, 'content')).filter(f => /^c\d[a-z]?\.js$/.test(f)).sort();
const js = ['var CH = []; var EXAM = { papers: [], gym: [] };',
  ...files.map(f => `/* ${f} */\n` + rd('content/' + f)),
  fs.existsSync(path.join(src, 'content/exam.js')) ? rd('content/exam.js') : '',
  fs.existsSync(path.join(src, 'content/practice.js')) ? rd('content/practice.js') : '',
  rd('viz.js'), rd('engine.js')].join('\n;\n');
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#5b45e0"><title>SCSE2133 · 4-day study</title><style>${rd('style.css')}</style></head>
<body><div id="app"></div><script>${js.replace(/<\/script/gi, '<\\/script')}</script></body></html>`;
fs.writeFileSync(out, html);
console.log('built', out, (html.length / 1024).toFixed(0) + ' KB', files.join(', '));
