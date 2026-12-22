---
title: 代码高亮与复制：一份散步记录
date: 2026-12-19
categories: [开发笔记]
tags: [Python, JavaScript, CSS, Hugo]
---
用同一组里程数据测试 Python、JavaScript 和 JSON 的语法高亮，再用一行长 CSS 检查窄屏滚动。每段代码右上角都有独立的复制按钮。
<!--more-->

## Python · 汇总里程

```python
from decimal import Decimal

# 以千米为单位记录每一段路程
legs = ["0.85", "1.20", "2.45"]
distance = sum(Decimal(value) for value in legs)
print(f"今天走了 {distance:.2f} km")
```

## JavaScript · 相同的结果

```js
const legs = [0.85, 1.20, 2.45];
const total = legs.reduce((sum, km) => sum + km, 0);
console.log(`今天走了 ${total.toFixed(2)} km`);
```

两段程序都应输出 `今天走了 4.50 km`。

## JSON · 记录原始数据

```json
{
  "route": "北门到车站",
  "distance": [0.85, 1.20, 2.45],
  "unit": "km",
  "completed": true
}
```

## CSS · 长行溢出

缩小浏览器窗口，下面这行应能在代码框内独立横向滚动。

```css
.route { background: linear-gradient(90deg, #233b5c 0%, #385a7a 20%, #7598ac 40%, #c7d4cd 60%, #e6c298 80%, #b44434 100%); }
```

## Bash · 统计记录

```bash
printf '%s\n' 0.85 1.20 2.45 | awk '{ sum += $1 } END { print sum }'
```
