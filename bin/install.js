#!/usr/bin/env node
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
