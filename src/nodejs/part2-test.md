# Part 2 自测

本卷覆盖 Part 2 的七章：文件系统、Stream、Buffer、Events、网络编程、子进程与集群、错误处理与调试。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题打开 `<details>` 对答案；每题答案带一句推导与回指小节，答错的按回指重读对应章「本章小结」的要点，隔 1 天重做错题。

---

## 题目

**T1**：读一个大文件（比如 2GB 的日志），为什么不能用 `fs.readFile`？该用什么？

<details>
<summary>答案</summary>

`readFile` 会把整个文件一次性读进内存，2GB 文件会撑爆堆内存。应该用 Stream 分块读取，边读边处理。

推导：文件的大小决定了内存策略——大文件流式处理。回指：7.6、8.1。
</details>

**T2**：`fs.watch` 与 `fs.watchFile` 的核心区别是什么？日常该选哪个？

<details>
<summary>答案</summary>

`fs.watch` 基于操作系统的文件事件通知（高效、跨平台有差异），`fs.watchFile` 是定时轮询（低效但有稳定间隔）。日常优先 `fs.watch`。

推导：事件通知比轮询省资源。回指：7.5。
</details>

**T3**：Stream 的背压（backpressure）机制解决什么问题？下游写入变慢时会发生什么？

<details>
<summary>答案</summary>

背压防止上游读数过快、下游处理不过来导致数据在内存堆积。下游写入变慢时通过返回值 `false` 或 drain 事件反向通知上游暂停读取。

推导：不加背压，快的生产者会把慢的消费者淹死。回指：8.3。
</details>

**T4**：连接多个 Stream 为什么推荐 `pipeline()` 而不是 `.pipe()`？

<details>
<summary>答案</summary>

`pipeline()` 内置错误传播与流清理，一处出错会销毁所有流并回调通知；`.pipe()` 不自动处理错误，容易泄漏。

推导：多流串联的难点是错误传播，pipeline 帮你做了。回指：8.4。
</details>

**T5**：`Buffer.alloc(10)` 与 `Buffer.allocUnsafe(10)` 的区别是什么？

<details>
<summary>答案</summary>

`alloc` 会把内存清零（安全，可能略慢），`allocUnsafe` 不清零（快，但可能残留旧内存数据，有泄漏风险）。安全场景用 alloc。

推导：「unsafe」unsafe 在可能读到上一次分配的旧数据。回指：9.2。
</details>

**T6**：把一个多字节字符（如中文）的 UTF-8 字节从中间切开，两段分别 `toString()` 会怎样？如何解决？

<details>
<summary>答案</summary>

会得到乱码，因为字符的字节被截断。用 `StringDecoder` 跨块解码，它会缓存不完整的字节序列等到下一块补齐。

推导：UTF-8 是多字节编码，切点可能在字符中间。回指：9.7。
</details>

**T7**：EventEmitter 的 `error` 事件没人监听会怎样？`maxListeners` 警告说明了什么？

<details>
<summary>答案</summary>

未监听的 `error` 事件会直接抛出异常、终止进程。`maxListeners` 警告（默认 10）通常意味着重复注册监听器导致的内存泄漏。

推导：error 是特殊事件，必须有监听；监听器数量异常增长是泄漏信号。回指：10.3、10.4。
</details>

**T8**：TCP 是字节流，为什么会出现「粘包」？最靠谱的解决方案是什么？

<details>
<summary>答案</summary>

TCP 只保证字节有序可靠，不保留消息边界，多次 send 的数据可能被合并或拆分——这就是粘包/拆包。最靠谱的是长度前缀（先发长度再发内容）。

推导：字节流没有消息边界，就要自己定义边界。回指：11.2。
</details>

**T9**：`exec` 和 `spawn` 各适合什么场景？把用户输入拼进 shell 命令有什么风险？

<details>
<summary>答案</summary>

`exec` 缓冲全部输出，适合短命令；`spawn` 流式输出，适合长命令/大输出。拼接用户输入有命令注入风险，应尽量用参数数组形式（或 execFile）。

推导：缓存 vs 流式决定选型，拼接字符串执行等于给注入开后门。回指：12.1、12.2、12.8。
</details>

**T10**：cluster 和 worker_threads 分别解决什么问题？

<details>
<summary>答案</summary>

cluster 用多进程分发 HTTP 请求、榨干多核，适合 I/O 型服务横向扩展；worker_threads 用线程处理 CPU 密集任务、共享内存更轻。

推导：进程管隔离与多核分发，线程管计算并行。回指：12.4、12.7、21.1。
</details>

**T11**：同步代码和异步代码的错误捕获有什么不同？全局兜底用什么？

<details>
<summary>答案</summary>

同步错误用 try/catch，异步错误用 `.catch()` 或 `await` + try/catch，不能混用。全局兜底用 `process.on('uncaughtException')` 和 `unhandledRejection`，但兜底后应记录并重启。

推导：错误发生在哪个执行上下文，就得在那个上下文捕获。回指：13.2、13.3。
</details>

**T12**：用 `node --inspect` 调试比 `console.log` 高效在哪？

<details>
<summary>答案</summary>

`--inspect` 配合 Chrome DevTools 可以打断点、单步执行、查看调用栈和变量，无需改代码反复加日志；console.log 需要改代码、重启、靠猜。

推导：断点调试能观察运行时状态，日志只能看到你预先打印的点。回指：13.5。
</details>

---

核心 API 的能力已经验收完毕。下一卷进入 Part 3——Web 开发篇，检验 HTTP、三大框架、认证与 API 设计这些「把能力组装成服务」的知识。

---
