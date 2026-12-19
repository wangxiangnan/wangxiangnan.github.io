# Part 3 自测

本卷覆盖 Part 3 的六章：HTTP 模块、Express.js、Koa.js、Fastify、认证与鉴权、RESTful API 设计。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题打开 `<details>` 对答案；每题答案带一句推导与回指小节，答错的按回指重读对应章「本章小结」的要点，隔 1 天重做错题。

---

## 题目

**T1**：`http.createServer` 的本质是什么？Request 的 body 为什么不能同步读取？

<details>
<summary>答案</summary>

本质是 TCP 服务器 + 应用层 HTTP 解析（llhttp）。body 是流，数据可能分多次到达，必须用 `data`/`end` 事件或 `for await` 异步读取。

推导：网络数据分批到达，没法在请求到达时一次性拿到完整 body。回指：14.1、14.2。
</details>

**T2**：静态文件服务为什么要用 Stream 而不是 `readFile`？路径校验防的是什么攻击？

<details>
<summary>答案</summary>

Stream 边读边传，不把文件整块读进内存。路径校验防目录遍历攻击（如 `/../../../etc/passwd` 泄露系统文件）。

推导：大文件要流式；用户输入拼进路径必须校验边界。回指：14.5。
</details>

**T3**：Express 中间件里调用 `next()` 和 `next(err)` 分别会怎样？错误处理中间件为什么必须放最后？

<details>
<summary>答案</summary>

`next()` 把控制权交给下一层普通中间件；`next(err)` 跳到错误处理中间件。错误处理中间件是四参数 `(err, req, res, next)`，只有错误流会命中它，放最后才能兜住前面所有层的错误。

推导：错误处理是「错误出口」，必须在正常流程之后兜底。回指：15.2、15.5。
</details>

**T4**：Koa 的洋葱模型里，`await next()` 之前和之后的代码执行时机有何不同？忘了 `await` 会怎样？

<details>
<summary>答案</summary>

`await next()` 之前是「请求进入」时执行，之后是「响应离开」时执行（内层完成后才轮到）。忘了 `await`，后续代码会在内层完成前就执行，破坏洋葱顺序。

推导：await 把中间件劈成进出两个时机，没 await 就退化成单向传递。回指：16.2。
</details>

**T5**：Fastify 为什么快？给路由定义 Schema 有哪三重收益？

<details>
<summary>答案</summary>

快在 Schema 序列化（比 JSON.stringify 快）、Radix Tree 路由、插件封装。Schema 一举三得：验证请求、优化序列化、生成 OpenAPI 文档。

推导：Schema 一次投入，验证与输出两端都受益。回指：17.1、17.3。
</details>

**T6**：Fastify 插件里 `fastify.decorate` 和 `fp()`（fastify-plugin）有什么区别？

<details>
<summary>答案</summary>

`decorate` 添加的装饰器只在当前插件作用域可见；`fp()` 包装插件后解除封装，让装饰器暴露到全局作用域。

推导：Fastify 默认封装上下文防止污染，fp() 是显式的「我要全局」。回指：17.2。
</details>

**T7**：认证（Authentication）和鉴权（Authorization）分别回答什么问题？

<details>
<summary>答案</summary>

认证回答「你是谁」——验证身份；鉴权回答「你能干什么」——验证权限。两者是安全的基石，不可混为一谈。

推导：先验明身份，再决定权限，顺序不能颠倒。回指：18.1。
</details>

**T8**：Session 和 JWT 各适合什么场景？JWT 无法主动失效，怎么处理？

<details>
<summary>答案</summary>

Session 有状态、可主动失效，适合传统 Web；JWT 无状态、跨域友好，适合 SPA 与微服务。JWT 失效常用 Redis 黑名单或短过期 + refresh token。

推导：无状态换来扩展性，也丢了「立刻撤回」的能力，得用外部状态补。回指：18.1、18.2。
</details>

**T9**：OAuth 2.0 是认证协议还是授权协议？为什么不直接把密码交给第三方？

<details>
<summary>答案</summary>

OAuth 2.0 是授权框架，不是认证协议。它用授权码/令牌让第三方获得受限访问权，全程不暴露用户密码。

推导：授权是「给你一把只能用某些门的钥匙」，而非交出身份本身。回指：18.3。
</details>

**T10**：删除资源该用 `POST /deleteUser` 还是 `DELETE /users/:id`？为什么？

<details>
<summary>答案</summary>

用 `DELETE /users/:id`。URI 用名词定位资源，HTTP 方法表达动作——DELETE 语义就是删除。

推导：REST 主张「统一接口」，方法与资源各司其职，别把动作塞进 URL。回指：19.2、19.3。
</details>

**T11**：参数校验失败返回 400 还是 422？未认证和未授权分别返回什么状态码？

<details>
<summary>答案</summary>

参数格式错通常返回 400（请求本身有问题），语义校验失败可用 422；未认证返回 401，已认证但无权限返回 403。

推导：状态码要精确表达「错在哪一层」——请求格式、身份、权限是三种不同错误。回指：19.4。
</details>

**T12**：API 版本管理该放进 URL（如 `/v1/users`）还是请求头？各有什么取舍？

<details>
<summary>答案</summary>

URL 版本直观、易调试、易缓存，但污染路径；请求头版本保持 URI 干净，但不直观、缓存需额外配置。工程上 URL 版本更常见。

推导：版本放哪是「可见性 vs 纯净度」的取舍。回指：19.9。
</details>

---

Web 开发的组装能力已经验收完毕。下一卷进入 Part 4——进阶与实战篇，检验性能、多线程、数据库、微服务与部署这些「上生产」的硬功夫。

---
