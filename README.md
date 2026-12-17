# 电赛设计报告写作助手 (diansai-report-writer)

[![CSDN](https://img.shields.io/badge/CSDN-配套文章-red.svg)](https://blog.csdn.net/2503_93333717/article/details/163283622)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/node-%3E%3D14-brightgreen)](https://nodejs.org)
[![GitHub release](https://img.shields.io/github/v/release/Asxiangeshennan%2Fdiansai-report-writer)](https://github.com/Asxiangeshennan/diansai-report-writer/releases)

面向全国大学生电子设计竞赛（NUEDC）设计报告撰写的 AI Skill，适用于 Claude Code、Codex CLI 等支持 `SKILL.md` 契约的 AI Agent。

> 📝 配套 CSDN 文章：[电赛设计报告写作助手（CSDN）](https://blog.csdn.net/2503_93333717/article/details/163283622)

## 📖 功能介绍

本 Skill 专为参加全国大学生电子设计竞赛的学生设计，帮助快速生成符合官方评分标准的设计报告。它能够：

### 核心能力

- **赛题拆解与方案论证**：内置常见模块方案速查库（DDS/PLL 信号源、接收调理电路、ADC 采集方案等）
- **理论分析与公式计算**：自动匹配超声波测速、阻抗测量、THD 计算等常用公式
- **电路与程序设计**：生成电路图占位说明、软件流程图描述、核心代码片段
- **测试结果与误差分析**：提供标准化测试表格模板和误差分析方法
- **8 页排版约束**：严格控制在 8 页 A4 纸以内（不含封面），按推荐页数分配各章节
- **格式合规检查**：自动检查 10 项扣分点，包括密封线、个人信息、方案对比表等

### 评分权重驱动

按照官方评分标准分配内容深度：

| 维度 | 权重 | 生成重点 |
|:---|:---:|:---|
| 方案设计与论证 | 25% | 多方案对比表、选型理由 |
| 理论分析与计算 | 25% | 公式推导、参数计算过程 |
| 电路与程序设计 | 25% | 原理图占位、流程图、关键代码 |
| 测试结果与分析 | 15% | 测试数据表、误差分析 |
| 报告规范性 | 10% | 格式检查、参考文献 |

### 工作流程

1. **信息采集**：收集赛题编号、题目要求、核心方案、测试数据等
2. **摘要生成**：300 字以内独立摘要页
3. **方案论证**：逐模块进行方案对比（含对比表）
4. **理论计算**：引用公式库进行参数推导
5. **电路/程序**：硬件原理图占位 + 软件流程图描述
6. **测试结果**：生成标准化测试表格模板
7. **结论撰写**：三段式结论（完成情况、优点、改进方向）
8. **合规检查**：自动执行 10 项格式检查

## 🛠️ 安装

### 前置要求

- Node.js >= 14
- npm 或 npx
- Claude Code / Codex CLI 或其他支持 SKILL.md 的 AI Agent

### 方式一：npmjs / npx 直接安装（推荐，已发布 v1.0.0）

npm 页面：https://www.npmjs.com/package/diansai-report-writer

```bash
npx --yes diansai-report-writer
```

此命令会自动将 Skill 安装到当前项目的 `.agents/skills/diansai-report-writer/` 目录。

也可以直接从 GitHub 安装作为备选：

```bash
npx github:Asxiangeshennan/diansai-report-writer
```

> **注意**：`npx github:...` 需要配置 GitHub 令牌（`GITHUB_TOKEN` 环境变量）才能避免 API 速率限制。如果遇到限流，请改用上面的 npmjs 版本或 `git clone` 方式安装。

### 方式二：npm 全局安装

```bash
npm install -g diansai-report-writer
```

安装后可在任意目录运行：

```bash
diansai-report-writer
# 或使用短命令
diansai
```

全局安装会将 Skill 复制到用户主目录的 `~/.agents/skills/diansai-report-writer/`。

### 方式三：Git Clone 手动安装

```bash
git clone https://github.com/Asxiangeshennan/diansai-report-writer.git
cd diansai-report-writer
```

然后将 `SKILL.md` 复制到你的 AI Agent 技能目录：

```bash
# Claude Code
cp SKILL.md ~/.claude/skills/diansai-report-writer/

# 或通用目录
cp SKILL.md .agents/skills/diansai-report-writer/
```

### 方式四：指定目标目录安装

```bash
npx github:Asxiangeshennan/diansai-report-writer --target /path/to/your/skills/
```

## ⚙️ 安装参数

安装脚本支持以下参数：

| 参数 | 别名 | 说明 | 示例 |
|:---|:---|:---|:---|
| `--global` | `-g` | 全局安装到用户主目录 | `npx ... --global` |
| `--target <path>` | `-t <path>` | 指定安装目标目录 | `npx ... --target ./my-skills/` |
| `--agent <name>` | `-a <name>` | 指定目标 AI Agent，自动选择对应目录 | `npx ... -a codex` |
| `--force` | `-f` | 强制覆盖已存在的文件 | `npx ... --force` |
| `--help` | `-h` | 显示帮助信息 | `npx ... --help` |

### `--agent` 参数说明

使用 `-a` 或 `--agent` 可以指定目标 AI Agent，安装脚本会自动将 Skill 安装到对应的目录：

| Agent 名称 | 对应目录 |
|:---|:---|
| `codex` / `openai` | `~/.codex/skills/diansai-report-writer/` |
| `claude` / `anthropic` | `~/.claude/skills/diansai-report-writer/` |
| 其他 | 使用默认目录（全局或当前项目） |

### 参数使用示例

```bash
# 全局安装
npx github:Asxiangeshennan/diansai-report-writer --global

# 安装到指定目录
npx github:Asxiangeshennan/diansai-report-writer --target ./skills/

# 为 Codex CLI 安装
npx github:Asxiangeshennan/diansai-report-writer -a codex

# 为 Claude Code 安装
npx github:Asxiangeshennan/diansai-report-writer -a claude

# 强制覆盖已有安装
npx github:Asxiangeshennan/diansai-report-writer --force

# 组合使用
npx github:Asxiangeshennan/diansai-report-writer --global --agent claude
npx github:Asxiangeshennan/diansai-report-writer -g -a codex
```

## 🚀 使用方法

### 自动激活

安装后，AI Agent 会自动发现此 Skill。当你说以下任意语句时会自动激活：

- "帮我写电赛设计报告"
- "生成设计报告"
- "整理报告"
- "写 NUEDC 报告"

### 手动激活

你也可以手动唤醒：

```
使用 diansai-report-writer
```

或在 AI 对话中直接指定：

```
@diansai-report-writer 帮我写 2025 年 K 题的设计报告
```

### 使用流程示例

1. **启动 Skill**：告诉 AI 你要写电赛报告
2. **提供赛题信息**：输入题目编号、名称、具体要求
3. **描述设计方案**：说明你采用的主控芯片、关键模块
4. **生成报告草稿**：AI 按步骤生成完整报告
5. **填充实测数据**：将你的实际测试数据填入模板
6. **格式检查**：AI 自动执行合规性检查

## 📁 项目结构

```
diansai-report-writer/
├── SKILL.md          # AI Skill 核心指令文件（必需）
├── bin/
│   └── install.js    # CLI 安装脚本
├── package.json      # npm 包配置
├── README.md         # 本说明文档
└── LICENSE           # MIT 许可证
```

## ⚠️ 注意事项

### 10 项扣分点警示

本 Skill 会在生成过程中持续检查以下扣分点：

1. ❌ **超页**：正文超过 8 页直接扣分
2. ❌ **无密封线**：每页上方没有留 3cm 空白
3. ❌ **出现个人信息**：学校、姓名、代码出现在正文
4. ❌ **数据造假**：评审会核对波形图和数据的一致性
5. ❌ **无方案对比**：没有对比直接选择一个方案
6. ❌ **公式错误**：关键公式推导有误
7. ❌ **图表模糊**：电路图、流程图分辨率低
8. ❌ **无误差分析**：只有数据没有分析
9. ❌ **参考文献缺失**：没有引用任何文献
10. ❌ **结论太短**：结论只有一两句话

### 重要提醒

- 所有测试数据会标注"示例数据，需替换为实测值"，请勿直接使用
- 封面及每页均不得出现学校、代码、姓名等个人信息
- 生成的报告为草稿，需根据实际作品进行修改和完善

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交你的改动 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开一个 Pull Request

请确保你的改动经过测试，并遵循现有的代码风格。

## 📄 License

MIT License
