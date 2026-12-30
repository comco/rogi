// Run with Node.js. The standalone release needs only index.html.
const fs = require('node:fs');
const path = require('node:path');
const project = path.resolve(__dirname, '..');
const output = path.join(project, 'docs');
const source = fs.readFileSync(path.join(project, 'work', 'rogi-compendium.html'), 'utf8');

// Keep the interactive study identical while using browser-local saves on
// static hosts. Some browsers disable storage for local files and embeds.
const study = source
  .replace(/^ window\.openai\?\.setWidgetState.*$/m,
    " try { localStorage.setItem('rogi.study.v1', JSON.stringify(snapshot())) } catch {}")
  .replace(/^if\(!restore\(window\.openai.*$/m, `let savedStudy;
try { savedStudy=JSON.parse(localStorage.getItem('rogi.study.v1')) } catch {}
if(!restore(savedStudy))reset('shadhavar');`)
  .replace(/^window\.addEventListener\('openai:set_globals'.*$/m, '');
if (/window\.openai|openai:set_globals/.test(study) ||
    !study.includes('if(!restore(savedStudy))') || !study.includes("localStorage.setItem('rogi.study.v1'")) {
  throw Error('Review the save and restore hooks before exporting.');
}

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#101b1c">
<meta name="description" content="Grow horns, shells and antlers. Listen to the wind and breed a Shadhavar that sings a chord.">
<title>Rogi · Nature compendium</title>
<link rel="icon" href="data:,">
<style>
html{color-scheme:dark;background:#101b1c}
body{margin:0 auto;max-width:1120px;padding-bottom:env(safe-area-inset-bottom)}
@media(min-width:640px){body{padding:16px}}
</style>
</head>
<body>
<noscript>Enable JavaScript to grow and play the horns in Rogi.</noscript>
${study}
</body>
</html>
`;
fs.mkdirSync(output, {recursive:true});
fs.writeFileSync(path.join(output, 'index.html'), page);
console.log('docs/index.html', Buffer.byteLength(page), 'bytes');
