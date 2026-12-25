---
title: Python 栈与堆操作速查
description: 刷题常用的 Python 栈（list / deque）与最小堆（heapq）完整操作、写法细节与复杂度分析。
pubDate: 2026-12-25
category: fundamentals
number: 1
topics: [Python, Stack, Heap, Complexity]
---

> 写算法题时，熟练掌握语言内置容器的接口与时间复杂度，可以避免很多无谓的卡壳。这一篇整理 Python 中最常用的 **栈（Stack）** 与 **最小堆（Min Heap）**。

## 一、栈（Stack）

栈遵循 **LIFO（后进先出）** 原则。在 Python 中不需要专门的 `Stack` 类，直接用内置 `list` 即可，也可以用 `collections.deque`。

### 常用操作与复杂度

| 操作 | `list` 写法 | 时间复杂度 | 说明 |
|---|---|---|---|
| 初始化 | `stack = []` | `O(1)` | 空栈 |
| 入栈（push） | `stack.append(x)` | 均摊 `O(1)` | 加到列表末尾 |
| 出栈（pop） | `stack.pop()` | `O(1)` | 弹出末尾元素；空栈抛 `IndexError` |
| 查看栈顶（peek） | `stack[-1]` | `O(1)` | 不移除元素；空栈抛 `IndexError` |
| 判空 | `not stack` | `O(1)` | 空为 `True`，非空为 `False` |
| 长度 | `len(stack)` | `O(1)` | 当前元素个数 |
| 清空 | `stack.clear()` | `O(1)` | 原地清空 |

### 代码示例

```python
stack = []

# 入栈
stack.append(10)
stack.append(20)
stack.append(30)

# 查看栈顶 & 长度
top = stack[-1]   # 30
n = len(stack)    # 3

# 安全出栈（先判空）
while stack:
    val = stack.pop()
    print(val)    # 依次输出 30, 20, 10
```

> **注意：** 不要用 `stack.insert(0, x)` 和 `stack.pop(0)` 来模拟栈，列表头部增删是 `O(N)` 的。如果需要双端操作（例如队列或滑动窗口），请使用 `collections.deque`，它的 `append`、`appendleft`、`pop`、`popleft` 都是 `O(1)`。

```python
from collections import deque

d = deque()
d.append(1)       # 右端入，O(1)
d.appendleft(0)   # 左端入，O(1)
d.pop()           # 右端出，O(1)
d.popleft()       # 左端出，O(1)
```

---

## 二、最小堆（Min Heap / `heapq`）

Python 标准库 `heapq` 提供的是**最小堆**（堆顶 `heap[0]` 始终是最小元素）。它直接操作普通 `list`。

### 常用操作与复杂度

| 操作 | `heapq` 写法 | 时间复杂度 | 说明 |
|---|---|---|---|
| 原地建堆 | `heapq.heapify(arr)` | `O(N)` | 把已有列表变成合法最小堆 |
| 入堆（push） | `heapq.heappush(heap, x)` | `O(log N)` | 插入并上浮 |
| 弹出最小值（pop） | `heapq.heappop(heap)` | `O(log N)` | 移除并返回堆顶；空堆抛 `IndexError` |
| 查看最小值（peek） | `heap[0]` | `O(1)` | 不移除元素 |
| 推入并弹出 | `heapq.heappushpop(heap, x)` | `O(log N)` | 比先 push 再 pop 略快 |
| 弹出并推入 | `heapq.heapreplace(heap, x)` | `O(log N)` | 先 pop 再 push |

### 常见技巧与避坑

1. **大顶堆怎么写？**
   `heapq` 只有最小堆；存数字时可以取相反数（`-x` 入堆，弹出后再取 `-val`）。
2. **自定义对象入堆报错 `TypeError: '<' not supported`？**
   放入元组 `(priority, tie_breaker, obj)`，例如 Merge K Sorted Lists 中的 `(head.val, list_index, head)`。当 `priority` 相同时，Python 会比较第二个元素 `tie_breaker`，从而避免直接比较对象。
