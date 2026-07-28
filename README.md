# 电赛设计报告写作助手

面向全国大学生电子设计竞赛设计报告撰写的 AI Skill，适用于 Claude Code、Codex CLI 等支持 `SKILL.md` 契约的 AI Agent。

## 安装

### 方式一：npx 直接从 GitHub 安装（推荐）

```bash
npx github:Asxiangeshennan/diansai-report-writer
```

自动将 skill 安装到当前项目的 `.agents/skills/diansai-report-writer/` 目录。

### 方式二：Git Clone 手动安装

```bash
git clone https://github.com/Asxiangeshennan/diansai-report-writer.git
# 然后将 SKILL.md 复制到你的 .agents/skills/ 或 .claude/skills/ 目录
```

## 使用

安装后 AI Agent 会自动发现此 Skill。当你说"帮我写电赛设计报告"时，AI 会自动加载。

也可手动唤醒：`使用 diansai-report-writer`。

## 能力

- 赛题拆解与方案论证（含模块方案速查库）
- 理论分析与公式计算
- 电路与程序设计（流程图/代码片段）
- 测试结果与误差分析
- 8页排版约束与格式合规检查
- 10项扣分点自动警示

## 项目结构

```
diansai-report-writer/
  SKILL.md      - AI Skill 核心指令
  bin/install.js - CLI 安装脚本
  package.json  - npm 包配置
  README.md     - 本文件
  LICENSE       - MIT 许可证
```

## License

MIT