const fs = require('fs');
const path = require('path');

const dir = process.argv[1] ? path.dirname(process.argv[1]) : '.';

const files = {
  'LICENSE': `MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.`,

  '.gitignore': `node_modules/
*.log
.DS_Store
`,

  'bin/install.js': `#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const SKILL_SRC = path.join(__dirname, '..', 'SKILL.md');

function getTargetDir() {
  const isGlobal = process.argv.includes('--global');
  if (isGlobal) {
    const home = process.env.HOME || process.env.USERPROFILE;
    return path.join(home, '.agents', 'skills', 'diansai-report-writer');
  }
  return path.join(process.cwd(), '.agents', 'skills', 'diansai-report-writer');
}

function install() {
  const targetDir = getTargetDir();
  const targetFile = path.join(targetDir, 'SKILL.md');

  fs.mkdirSync(targetDir, { recursive: true });
  fs.copyFileSync(SKILL_SRC, targetFile);

  console.log('diansai-report-writer installed to: ' + targetDir);
  console.log('The skill is now ready for Claude Code / Codex CLI.');
}

install();
`
};

for (const [name, content] of Object.entries(files)) {
  const p = path.join(dir, name);
  const parent = path.dirname(p);
  if (!fs.existsSync(parent)) fs.mkdirSync(parent, { recursive: true });
  fs.writeFileSync(p, content.trimStart(), 'utf8');
  console.log('Created: ' + p);
}