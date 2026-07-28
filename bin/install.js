#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const SKILL_SRC = path.join(__dirname, '..', 'SKILL.md');

function showHelp() {
  console.log(`
diansai-report-writer - 电赛设计报告写作助手安装脚本

用法: npx github:Asxiangeshennan/diansai-report-writer [选项]

选项:
  -g, --global           全局安装到用户主目录 (~/.agents/skills/)
  -t, --target <path>    指定安装目标目录
  -a, --agent <name>     指定目标 AI Agent (codex, claude, 等)
  -f, --force            强制覆盖已存在的文件
  -h, --help             显示帮助信息

示例:
  npx github:Asxiangeshennan/diansai-report-writer
  npx github:Asxiangeshennan/diansai-report-writer --global
  npx github:Asxiangeshennan/diansai-report-writer --target ./skills/
  npx github:Asxiangeshennan/diansai-report-writer -a codex
  npx github:Asxiangeshennan/diansai-report-writer --global --agent claude
`);
}

function getTargetDir() {
  const args = process.argv;
  
  // 检查帮助参数
  if (args.includes('--help') || args.includes('-h')) {
    showHelp();
    process.exit(0);
  }
  
  const isGlobal = args.includes('--global') || args.includes('-g');
  
  // 检查 --target 参数
  const targetIndex = args.findIndex(a => a === '--target' || a === '-t');
  if (targetIndex !== -1 && args[targetIndex + 1]) {
    return path.resolve(args[targetIndex + 1]);
  }
  
  // 检查 --agent 参数，根据不同 agent 设置默认目录
  const agentIndex = args.findIndex(a => a === '--agent' || a === '-a');
  if (agentIndex !== -1 && args[agentIndex + 1]) {
    const agentName = args[agentIndex + 1].toLowerCase();
    const home = process.env.HOME || process.env.USERPROFILE;
    
    switch (agentName) {
      case 'codex':
      case 'openai':
        return path.join(home, '.codex', 'skills', 'diansai-report-writer');
      case 'claude':
      case 'anthropic':
        return path.join(home, '.claude', 'skills', 'diansai-report-writer');
      default:
        // 未知 agent，使用通用目录
        if (isGlobal) {
          return path.join(home, '.agents', 'skills', 'diansai-report-writer');
        }
        return path.join(process.cwd(), '.agents', 'skills', 'diansai-report-writer');
    }
  }
  
  // 默认行为
  if (isGlobal) {
    const home = process.env.HOME || process.env.USERPROFILE;
    return path.join(home, '.agents', 'skills', 'diansai-report-writer');
  }
  return path.join(process.cwd(), '.agents', 'skills', 'diansai-report-writer');
}

function install() {
  const args = process.argv;
  const targetDir = getTargetDir();
  const targetFile = path.join(targetDir, 'SKILL.md');
  const isForce = args.includes('--force') || args.includes('-f');

  // 检查文件是否已存在
  if (fs.existsSync(targetFile) && !isForce) {
    console.error(`错误：目标文件已存在：${targetFile}`);
    console.error('使用 --force 或 -f 参数强制覆盖');
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });
  fs.copyFileSync(SKILL_SRC, targetFile);

  console.log('✓ diansai-report-writer 已安装到：' + targetDir);
  console.log('✓ 该 Skill 现已可用于 Claude Code / Codex CLI 等 AI Agent。');
  
  // 提示如何激活
  const agentIndex = args.findIndex(a => a === '--agent' || a === '-a');
  if (agentIndex !== -1 && args[agentIndex + 1]) {
    const agentName = args[agentIndex + 1].toLowerCase();
    if (agentName === 'codex' || agentName === 'openai') {
      console.log('\\n💡 在 Codex CLI 中使用：@diansai-report-writer');
    } else if (agentName === 'claude' || agentName === 'anthropic') {
      console.log('\\n💡 在 Claude Code 中使用：@diansai-report-writer');
    }
  } else {
    console.log('\\n💡 在 AI Agent 中使用：@diansai-report-writer');
  }
}

install();
