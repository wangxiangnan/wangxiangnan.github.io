# Part 4 自测

本卷覆盖 Part 4 的六章：性能调优、Worker Threads、数据库集成、微服务架构、Docker 容器化与 CI/CD、全栈实战。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题打开 `<details>` 对答案；每题答案带一句推导与回指小节，答错的按回指重读对应章「本章小结」的要点，隔 1 天重做错题。

---

## 题目

**T1**：V8 堆分哪两代？64 位系统下老生代默认内存上限约多少？如何调大？

<details>
<summary>答案</summary>

分新生代（Scavenge 回收）与老生代（Mark-Sweep 回收）。64 位下老生代默认约 1.4GB，用 `--max-old-space-size` 调整。

推导：代际假设是「大部分对象朝生暮死」，分代回收才高效。回指：20.1、20.2。
</details>

**T2**：火焰图里越宽的横条代表什么？性能调优为什么要「先测量再优化」？

<details>
<summary>答案</summary>

横条越宽代表该函数占用 CPU 时间越多（或调用栈越深），是热点。先测量才能定位真正的瓶颈，凭直觉优化常常优化错地方。

推导：火焰图把「哪慢」变成可见的宽度，测量把猜测变成数据。回指：20.4。
</details>

**T3**：I/O 密集任务需要开 Worker Threads 吗？CPU 计算 5ms 的任务值得开吗？

<details>
<summary>答案</summary>

都不值得。I/O 密集用异步 API 即可；计算 < 10ms 的任务开 Worker 的线程调度开销反而更大。

推导：Worker 的价值在「长时间 CPU 计算」，短任务用它得不偿失。回指：21.1、21.7。
</details>

**T4**：SharedArrayBuffer 和 postMessage 传数据有什么本质区别？共享后如何保证同步？

<details>
<summary>答案</summary>

postMessage 是结构化克隆（传副本），SharedArrayBuffer 让线程真正共享同一块内存（零拷贝）。共享后用 Atomics 的原子操作与等待/唤醒保证同步，避免竞态。

推导：共享内存省了拷贝但引入竞态，Atomics 是配套的纪律。回指：21.3、21.4。
</details>

**T5**：ORM 和原生驱动各适合什么场景？数据库连接为什么要池化？

<details>
<summary>答案</summary>

ORM（Prisma/Drizzle）提升开发效率、类型安全，适合常规 CRUD；原生驱动（mysql2）掌控力更强，适合复杂 SQL 与极致性能。连接池复用连接，避免每请求握手开销与连接耗尽。

推导：ORM 换效率、原生换控制；连接是稀缺资源，必须复用。回指：22.1、22.5。
</details>

**T6**：把 1GB 数据塞进一个 Redis key 有什么问题？该怎么改？

<details>
<summary>答案</summary>

形成「大 Key」，读写会阻塞、迁移困难、易造成内存倾斜。应拆成多个小 key，或用 Hash / Sorted Set 分字段存储。

推导：Redis 单线程处理命令，大 Key 会长时间占用它。回指：22.6。
</details>

**T7**：判断「该不该拆微服务」的关键标准是什么？

<details>
<summary>答案</summary>

看两个服务是否总要一起部署——总是就别拆。微服务的判据是独立部署与独立演进，不是拆得越细越好。

推导：拆分的成本是分布式复杂度，没有独立变更需求就白付成本。回指：23.1。
</details>

**T8**：断路器（Circuit Breaker）模式解决什么问题？Saga 又解决什么？

<details>
<summary>答案</summary>

断路器防止单个服务故障级联拖垮全系统（失败时快速熔断降级）；Saga 把分布式事务拆成一串本地事务 + 补偿操作，解决跨服务数据一致性。

推导：断路器管「故障隔离」，Saga 管「跨服务事务」。回指：23.3、23.4。
</details>

**T9**：Dockerfile 里把 `COPY . .` 放在最前面有什么问题？如何改进？

<details>
<summary>答案</summary>

会让源码变更使「装依赖」这层的缓存失效，每次都要重装依赖。应先 COPY package 文件装依赖，再 COPY 源码，利用层缓存。

推导：Docker 按层缓存，把不常变的依赖层放前面。回指：24.1。
</details>

**T10**：容器里的密钥/密码应该怎么处理？为什么不该写进镜像？

<details>
<summary>答案</summary>

用运行时环境变量或 secrets（docker secrets / k8s secrets）注入。写进镜像会随镜像分发泄露，且难以轮换。

推导：镜像是会被推送和复制的制品，秘密不能固化其中。回指：24.5。
</details>

**T11**：多租户 SaaS 为什么要单列「数据隔离」一层？JWT 双 Token 机制是什么？

<details>
<summary>答案</summary>

数据隔离要在数据层强制加租户条件，防止越权访问其他租户数据——这是安全底线。JWT 双 Token 是 access token（短过期，访问用）+ refresh token（长过期，续期用），兼顾安全与体验。

推导：租户边界必须系统级强制，不能靠开发者记得写条件；双 Token 平衡了「过期要快」与「别频繁登录」。回指：25.3、25.4。
</details>

**T12**：WebSocket 和 SSE 分别适合什么通知场景？

<details>
<summary>答案</summary>

WebSocket 全双工，适合需要双向实时通信的场景（聊天、协同）；SSE 是服务端单向推送，适合只需服务器推给客户端的通知、进度更新，实现更轻。

推导：方向需求决定选型——双向用 WebSocket，单向推送用 SSE 更省。回指：25.6。
</details>

---

Part 4 的硬功夫已经验收完毕。最后一份是全书毕业测试——跨篇综合题，检验把四篇知识串成一条线的能力。

---
