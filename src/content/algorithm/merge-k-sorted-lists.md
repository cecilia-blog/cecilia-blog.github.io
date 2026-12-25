---
title: Merge K Sorted Lists
description: 从合并两个链表出发，用最小堆把 O(NK) 的朴素扫描优化到 O(N log K)。
pubDate: 2026-12-25
number: 23
difficulty: Hard
topics: [Linked List, Heap, Divide & Conquer]
lab: labs/merge-k-sorted-lists/index.html
---

> 给定 K 个升序链表，把它们合并成一个升序链表并返回。（LeetCode 23）

## 这一课你会学到

1. **Merge Two Sorted Lists**：双指针、Dummy Head 与 tail 指针。
2. **Why K Changes Everything**：每一步的候选从 2 个变成 K 个，朴素扫描为什么是 `O(NK)`。
3. **Understand Min Heap**：完全二叉树、数组表示、上浮与下沉。
4. **Build the K-Way Merge**：让最小堆始终持有“每条链表当前的头节点”。
5. **Implement & Practice**：C++ `priority_queue` 与 Python `heapq` 实现，加上 6 个边界用例。

## 一句话总结

全局最小的未处理节点，一定是某条链表当前的头节点。把这 K 个头放进最小堆：
每次弹出堆顶接到结果后面，再把它的后继放回堆里。

| 方法 | 时间 | 额外空间 |
|---|---|---|
| 朴素扫描 K 个头 | `O(NK)` | `O(1)` |
| 最小堆 | `O(N log K)` | `O(K)` |

```python
import heapq

def mergeKLists(lists):
    heap = [(h.val, i, h) for i, h in enumerate(lists) if h]
    heapq.heapify(heap)
    dummy = tail = ListNode(0)
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next
```

元组里的 `i` 不是多余的：当两个节点值相同时，Python 会继续比较第二个元素；
如果没有 `i`，就会去比较两个 `ListNode` 对象而报错。

点击上方 **Start learning** 进入完整的交互课程。
