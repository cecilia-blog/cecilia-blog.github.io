#!/usr/bin/env node
// Usage:
//   npm run new -- post "My Title"
//   npm run new -- algo "Two Sum" --number 1 --difficulty Easy
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [kind, title, ...rest] = process.argv.slice(2);
if (!['post', 'algo'].includes(kind) || !title) {
  console.error('Usage: npm run new -- <post|algo> "Title" [--number N] [--difficulty Easy|Medium|Hard]');
  process.exit(1);
}

const flag = (name) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : undefined;
};

const slug = title
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, '-')
  .replace(/^-+|-+$/g, '');
const today = new Date().toISOString().slice(0, 10);
const dir = join('src/content', kind === 'post' ? 'posts' : 'algorithm');
const file = join(dir, `${slug}.md`);

if (existsSync(file)) {
  console.error(`Already exists: ${file}`);
  process.exit(1);
}

function nextNumber() {
  const nums = readdirSync(dir)
    .map((f) => readFileSync(join(dir, f), 'utf8').match(/^number:\s*(\d+)/m))
    .filter(Boolean)
    .map((m) => Number(m[1]));
  return nums.length ? Math.max(...nums) + 1 : 1;
}

const body =
  kind === 'post'
    ? `---
title: ${title}
description: 一句话说明这篇文章讲什么。
pubDate: ${today}
tags: []
draft: true
---

`
    : `---
title: ${title}
description: 一句话说明这道题的核心思路。
pubDate: ${today}
number: ${flag('number') ?? nextNumber()}
difficulty: ${flag('difficulty') ?? 'Medium'}
topics: []
draft: true
---

> 题目描述。

## 直觉

## 关键观察

## 实现

\`\`\`python
\`\`\`

## 复杂度

| 方法 | 时间 | 空间 |
|---|---|---|
|  |  |  |
`;

mkdirSync(dir, { recursive: true });
writeFileSync(file, body);
console.log(`Created ${file}  (draft: true — set to false when ready to publish)`);
