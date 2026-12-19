# Part 1 自测

本卷覆盖 Part 1 的六章：Node.js 是什么与环境搭建、模块系统、异步编程（上）、事件循环、npm 与包管理、TypeScript + Node.js。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题打开 `<details>` 对答案；每题答案带一句推导与回指小节，答错的按回指重读对应章「本章小结」的要点，隔 1 天重做错题。

---

## 题目

**T1**：Node.js 的「运行时」由哪两大核心组成？各自负责什么？

<details>
<summary>答案</summary>

V8 引擎与 libuv。V8 负责把 JavaScript 编译成机器码并执行；libuv 负责异步 I/O、事件循环与跨平台抽象（线程池也在它手里）。

推导：「运行时」不是框架也不是语言，而是让 JS 脱离浏览器运行的生存环境——编译靠 V8，碰操作系统靠 libuv。回指：1.1、1.2。
</details>

**T2**：`require` 和 `import` 拿到的导出，在语义上有什么关键差别？

<details>
<summary>答案</summary>

CommonJS 的 `require` 拿到的是导出值的拷贝（值拷贝）；ESM 的 `import` 是活绑定（live binding），导出值后续变化会反映到导入方，且 import 在编译期静态分析。

推导：CJS 是运行时同步加载，ESM 是静态分析后异步加载——这决定了绑定语义的差异。回指：2.1、2.2。
</details>

**T3**：一个 `.js` 文件到底按 CommonJS 还是 ESM 解析，由什么决定？后缀名 `.mjs`、`.cjs` 又是什么行为？

<details>
<summary>答案</summary>

由最近的 `package.json` 的 `type` 字段决定（`type: "module"` 为 ESM，否则 CJS）。`.mjs` 永远是 ESM，`.cjs` 永远是 CJS，不受 `type` 影响。

推导：`type` 字段给 `.js` 定默认解析方式，后缀名则是强制覆盖。回指：2.4。
</details>

**T4**：`Promise.all` 与 `Promise.allSettled` 在「其中一个 Promise 失败」时行为有何不同？

<details>
<summary>答案</summary>

`Promise.all` 一旦有任一失败就立即 reject，丢掉其余结果；`allSettled` 永远 fulfill，返回每项的状态与值/原因数组。

推导：需要「全部成功才算成功」用 all，需要「无论成败都要看每一项结果」用 allSettled。回指：3.4。
</details>

**T5**：在 `new Promise(async (resolve) => { ... })` 里抛出的错误，为什么外面 catch 不到？

<details>
<summary>答案</summary>

因为 async 执行器里抛错只会让那个 async 函数返回的 Promise reject，而外层 `new Promise` 的 reject 从未被调用，导致错误被吞掉、外层 Promise 永远 pending。

推导：正确写法是直接返回 async 函数的结果，别把它塞进 Promise 构造器。回指：3.5。
</details>

**T6**：`process.nextTick` 与 `Promise.then`（微任务）谁先执行？事件循环六阶段的顺序是什么？

<details>
<summary>答案</summary>

`nextTick` 先于 Promise 微任务。六阶段顺序：timers → pending callbacks → idle/prepare → poll → check → close callbacks；微任务在每个阶段之间清空。

推导：nextTick 队列优先级最高，Promise 微任务次之，都在宏任务之间清空。回指：4.1、4.2、4.3。
</details>

**T7**：`setTimeout(fn, 0)` 真的会 0 毫秒执行吗？`setImmediate` 在哪个阶段执行？

<details>
<summary>答案</summary>

不是，`setTimeout(fn, 0)` 实际至少延迟约 1ms，在 timers 阶段执行；`setImmediate` 在 check 阶段执行，在 I/O 回调之后最可靠。

推导：定时器的「0ms」会被规范化到最小值，且受阶段调度影响。回指：4.3。
</details>

**T8**：为什么文件读写不阻塞主线程？线程池默认几个线程，如何调整？

<details>
<summary>答案</summary>

因为 fs 的异步 I/O 交给 libuv 线程池执行，完成后把结果投递到 poll 阶段回调主线程。线程池默认 4 个线程，用环境变量 `UV_THREADPOOL_SIZE` 调整。

推导：JS 执行是单线程，但 I/O 是多线程/异步的——这是 Node.js 高并发的关键。回指：4.5。
</details>

**T9**：`npm install` 和 `npm ci` 装出来的依赖一定一样吗？lock 文件要不要提交到 Git？

<details>
<summary>答案</summary>

不一定。`npm ci` 严格按 lock 文件安装且更快更可靠；`npm install` 可能改写 lock 文件。lock 文件必须提交到 Git，以保证团队与环境一致。

推导：lock 锁定的是精确版本树，CI 场景要可复现就必须用 ci + 提交 lock。回指：5.2。
</details>

**T10**：SemVer 里 `^1.2.3` 和 `~1.2.3` 分别锁住了什么范围？

<details>
<summary>答案</summary>

`^1.2.3` 允许 1.x.x（锁主版本），`~1.2.3` 允许 1.2.x（锁主+次版本），无符号的 `1.2.3` 精确匹配。

推导：插入号锁最左非零位，波浪号锁次版本。回指：5.3。
</details>

**T11**：装了 TypeScript 之后，为什么还需要 `@types/node`？

<details>
<summary>答案</summary>

TypeScript 本身不包含 Node.js 内置模块（fs、http 等）的类型声明，`@types/node` 提供这些声明；缺失时 `fs`、`http` 的 import 都会报红。

推导：TS 的类型来自声明文件，语言本身不认识 Node 的内置 API。回指：6.3。
</details>

**T12**：ESM + TypeScript 项目里，import 路径为什么要写 `.js` 后缀而不是 `.ts`？

<details>
<summary>答案</summary>

因为 TS 编译后产物是 `.js`，运行期 Node 解析的是编译后的文件；配合 `module: NodeNext` 需要写最终产物的后缀 `.js`。

推导：源码是 .ts，运行的是 .js——路径要对得上最终产物。回指：6.4。
</details>

---

Part 1 的地基已经验收完毕。下一卷进入 Part 2——核心 API 篇，检验文件系统、Stream、Buffer、事件、网络与进程这些「让代码碰到操作系统」的能力。

---
