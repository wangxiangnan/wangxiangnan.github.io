# Part 3 自测

本卷覆盖 Part 3 的五章：React Router（第十章）、Context（第十一章）、自定义 Hooks（第十二章）、样式方案（第十三章）、与后端 API 对话（第十四章）。这五章是同一个问题的五个切面——第十章把应用按 URL 切成几块，第十一章让一份数据越过中间层直接送到，第十二章把重复的逻辑收成可复用的单元，第十三章给界面挑一套样式办法，第十四章把写死在代码里的 12 条任务换成真实的 `GET /api/tasks`。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题展开折叠区对答案；每题答案带一句推导与回指小节，答错的按回指重读该章「本章小结」的要点，隔 1 天重做错题。

---

## 题目

**T1**：`GET /api/tasks/999` 返回 404，代码写成 `const data = await response.json()`。`await fetch(...)` 会抛异常吗？两处该改什么？

<details>
<summary>答案</summary>

不会抛。`fetch` **只在网络层失败时 reject**，404 照样 resolve，你拿到的是一个 `ok` 为假的 Response；于是 `await response.json()` 会去解析后端的错误响应体——空体会直接 reject 抛 `Unexpected end of JSON input`，HTML 错误页则解析出一堆垃圾数据。两处改动：先 `if (!response.ok) throw new Error(...)` 判状态码再解析；并记住 **204 的响应体是空的**，这类响应别急着 `json()`。

推导：HTTP 错误状态属于「成功收到了回应」，Promise 只在请求压根没送达时才 reject，所以状态码必须自己判一遍。

回指：14.1、14.4
</details>

**T2**：看板 12 张卡片全都套了 `React.memo`，主题 Context 的 `value` 是一个含 `theme` 与 `setTheme` 的对象。用户点一次「切到暗色」，12 张卡片有几张重渲染？`memo` 为什么挡不住？两条出路是什么？

<details>
<summary>答案</summary>

**12 张全部重渲染**。Context 的变化会**穿透 `memo`**——`memo` 只挡 props 的浅比较，挡不住 Context 广播；而且 `value` 是每次渲染新建的对象，引用一变 React 就通知所有消费者重渲染，哪怕某个消费者只用 `setTheme`。两条出路：①把「状态」与「动作」拆成两个 Context，只调动作的组件订阅动作频道、动作引用用 `useCallback` 稳住；②把不关心主题的子树挪出 Provider 的广播范围（或给它套 `memo` 且**不读**这个 Context）。

推导：Context 没有订阅粒度，粒度就是「整个 value」——想让粒度变细，只有拆分与缩小范围两条路。

回指：11.5
</details>

**T3**：你按老教程执行 `npm i react-router-dom`，然后从它导入 `createBrowserRouter`。会怎样？v7 里正确的一条安装命令与导入写法是什么？老项目里的 `<BrowserRouter>` 写法要不要重写？

<details>
<summary>答案</summary>

**能跑，但装错了地方**。v7 把核心实现合并进了 `react-router`，`react-router-dom` 保留下来只是为了兼容老代码——它把 `react-router` 的东西原样重新导出，从它导入 `createBrowserRouter` 不会报错，只是已经不是「实现所在之处」。正确写法是 `npm i react-router`，然后 `import { createBrowserRouter, RouterProvider } from 'react-router'`。老项目的 `<BrowserRouter>` / `<Routes>` / `<Route>` **不必重写**，v7 保留了它们。

推导：v7 的变化是「实现搬家 + 兼容层保留」，不是「API 改名」——所以老代码不炸，新代码统一入口。

回指：10.2
</details>

**T4**：给看板装 Tailwind CSS v4。网上 v3 教程里的哪三步在 v4 上会直接失败？正确的三步是什么？另外，主题改成「手动切换」而不是跟随系统之后，`dark:` 类不生效，还要动哪两处？

<details>
<summary>答案</summary>

v3 的三步全废：`npx tailwindcss init -p`（v4 **没有这个命令**）、`tailwind.config.js`（v4 **不读它**，改主题要搬进 CSS 的 `@theme`）、`content: ['./src/**/*.{js,jsx}']`（v4 **自动扫描源码**，也不需要 postcss / autoprefixer）。正确三步：`npm i -D tailwindcss @tailwindcss/vite` → `vite.config.js` 里 `plugins: [react(), tailwindcss()]` → 入口 CSS 写 `@import "tailwindcss";`；主题色在 CSS 里用 `@theme { --color-brand: #2563eb; }` 声明。手动切换主题还要动两处：CSS 侧加 `@custom-variant dark` 把 `dark:` 指向 `[data-theme="dark"]`，JS 侧让 `theme` 真的落到 DOM 上（`document.documentElement.dataset.theme`）。

推导：暗色模式是两段拼起来的开关——CSS 侧的变体选择器加 JS 侧的属性标记，缺一段都不生效。

回指：13.3、13.7、11.4
</details>

**T5**：`createContext('light')` 里的 `'light'` 到底是什么？想把主题的初始值设成 `'light'`，正确写法是什么？`createContext` 能写在组件函数体里吗？

<details>
<summary>答案</summary>

`'light'` 是**默认值**——「组件不在任何 Provider 内时读到的值」，不是状态的初始值。初始值得自己 `useState('light')` 存起来，再通过 Provider 发布出去；反过来，默认值只会在「忘了包 Provider」时冒出来，正好当信号用（所以本书用 `createContext(null)`）。`createContext` **必须写在模块顶层**：写在组件函数体里等于每次渲染换一个频道，消费者的值永远对不上。

推导：造频道是「模块级的一次性动作」，跟「组件里正在播的值」是两回事。

回指：11.2、11.8
</details>

**T6**：TanStack Query v5 里 `cacheTime` 改名成了什么？判断「首次加载、还没数据」该看哪个字段？`isLoading` 现在等于什么？另外 `keepPreviousData` 与 `useQuery` 上的 `onSuccess` 各改了什么？

<details>
<summary>答案</summary>

`cacheTime` 改名 **`gcTime`**（默认 5 分钟）；判断「还没数据」永远看 **`isPending`**。v5 的 `isLoading` 等于 `isPending && isFetching`，比 v4 窄——后台刷新时 `isFetching` 为真、`isPending` 为假，所以 `isLoading` 是假的，界面不会闪回加载态。`keepPreviousData: true` 改成 `placeholderData: keepPreviousData`；`onSuccess` / `onError` 这类回调从 `useQuery` 上**删了**，只能写在 `useMutation` 上（或用全局 `QueryCache`）。

推导：v5 的方向是「把『有没有数据』和『正在不在飞』拆成两个字段」——一个字段扛两种含义就必然歧义。

回指：14.6
</details>

**T7**：设置页 `/settings` 需要登录。把守卫写成 `<RequireAuth>` 包一层路由，运行时会有哪三个代价？挪进 `loader` 里怎么写？

<details>
<summary>答案</summary>

三个代价：**闪屏**——路由已匹配、受保护组件已渲染，第一帧把内容画出来、第二帧才跳走；**多发一次请求**——组件渲染后自己的 `useEffect` 已经把请求发出去了，随后守卫才返回重定向，这次请求白发；**顺序不可控**——重定向是异步的，受保护页面可能已经发起了不该发的写操作。挪进 loader：判断登录态，不满足就 `throw redirect('/login?from=...')`——`redirect` 是**拦截**不是错误，页面根本不渲染，请求也不会发。

推导：组件守卫是「渲染之后补救」，loader 守卫是「渲染之前拦下」——顺序差一位，代价差三样。

回指：10.6
</details>

**T8**：两个组件都调用 `useLocalStorage('board:filter', 'all')`，其中一个改了值，另一个会跟着变吗？两个组件都调用 `useDebounce(term, 400)`，两个防抖计时器会互相干扰吗？把三个 Hook 拼成一个 `usePersistentSearch`，好处是什么？

<details>
<summary>答案</summary>

**都不会**——自定义 Hook 复用的是**写法，不是数据**：Hook 里的 `useState` 属于调用它的那个组件实例，两个组件各有一份、互不相通（真要共享数据得用 Context 或状态库）。防抖计时器也各是各的。拼成 `usePersistentSearch` 的好处是**接口收窄**：调用方只面对 `{ term, setTerm, debouncedTerm }`，不用自己拼三层；以后改「搜索词什么时候落盘」只改这一个文件。

推导：组件复用产出界面、Hook 复用产出逻辑、Context 复用产出数据——三者复用的东西根本不是一回事。

回指：12.1、12.6
</details>

**T9**：自定义 Hook 有两条铁律，违反哪一条会「不报错但运行时才炸」？另外，`useLocalStorage` 里为什么必须写 `typeof window === 'undefined'` 这道判断？为什么读取要写成 `useState(() => readStored(...))`？

<details>
<summary>答案</summary>

两条铁律：①**名字必须以 `use` 开头**——React 靠前缀决定要不要对它做 Hook 规则检查，不带前缀时 ESLint 不检查、内部把 `useState` 写进条件分支也不会报错，运行时才炸；②**只能在组件或 Hook 的顶层调用**——不能写在条件分支、循环体、嵌套函数、`try...catch` / `finally` 里。`typeof window` 那道判断是给 SSR 与 Node 单测兜底：那里根本没有 `window`，不判就是 `ReferenceError`；惰性初始化只在首次渲染读一次存储，写成 `useState(readStored(...))` 每次渲染都白读一次。

推导：Hook 是 React 内部的账本——位置必须固定、判断可以随便放；`use` 前缀则是这本账的开关。

回指：12.2、12.3、12.8
</details>

**T10**：搜索框里用户快速改词，旧的结果盖掉了新的结果。第十二章与第十四章各写了一份 `useFetch`，两版的竞态处理差在哪、为什么必须做？TanStack Query 又从哪一层根治了这件事？

<details>
<summary>答案</summary>

两版做法不同、目标一样：第十二章那版用 `abortRef` 存住上一次的 controller，**新请求发起前** `abort()` 掉它、**组件卸载时**再 `abort()` 一次，捕获到 `AbortError` 直接 `return` 不算失败；第十四章那版把 controller 放在 effect 内部，依赖一变就由 cleanup 里的 `controller.abort()` 掐断在途请求。竞态必须处理，因为「旧结果什么时候回来」根本不确定。TanStack Query 从**缓存与去重**这一层根治：同一个 `queryKey` 的请求只发一份，新的一份会顶掉旧的那份。

推导：竞态的根源是「旧结果什么时候回来不确定」，所以要么中止它、要么作废它；AbortController 是网络层掐断，queryKey 去重是根本不去产生两份。

回指：12.5、14.3、14.6
</details>

**T11**：CSS Modules 编译之后，DOM 上的 `card` 这个类名还在吗？`styles.card--done` 为什么会报错？另外，如果这个看板改用 CSS-in-JS，`memo` 化的卡片能省掉样式重算吗？自定义 prop 该怎么命名？

<details>
<summary>答案</summary>

不在了——CSS Modules 编译时给每个类名加一段哈希，`.card` 变成 `.card_a1b2c3`，三个组件各写一个 `.card` 互不相干；`import` 进来的是**类名对象**而不是字符串。`styles.card--done` 报错是因为带连字符的类名要用方括号取：`styles['card--done']`。改用 CSS-in-JS 的话，**`memo` 省不掉**——样式是运行时生成的，组件重渲染时模板字符串要重算、样式跟着重算；自定义 prop 必须加 `$` 前缀（如 `$done`），写成 `done` 会透传到 DOM 上，React 报 Unknown DOM attribute。

推导：三种方案换的是「谁决定这段 CSS 能影响到谁」——CSS Modules 靠编译期哈希、原子类没有自定义命名空间、CSS-in-JS 把样式从构建期挪到了运行期。

回指：13.2、13.4、13.5
</details>

**T12**：`useAdvanceTask` 的乐观更新三段式分别是什么？`onSuccess` 能不能写在 `useQuery` 上？分页时 `queryKey` 该写成 `['tasks']` 还是 `['tasks', page]`？

<details>
<summary>答案</summary>

三段式：`onMutate` 先改界面（掐掉在途请求、拍下快照 `previous`、把新状态写进缓存）→ `onError` 真出错时把快照还回去 → `onSettled` 不管成没成都以服务端为准 `invalidateQueries` 重拉一次。`onSuccess` **不能**写在 `useQuery` 上——v5 把 `useQuery` 上的成功/失败回调删了，只能写在 `useMutation` 上。`queryKey` 要**包含所有影响结果的变量**：分页就是 `['tasks', page]`，漏掉 `page` 时翻到第 2 页拿到的还是第 1 页的数据。

推导：乐观更新的赌注是「先按会成功改界面」，所以必须同时备好「怎么回滚」（快照）与「怎么对账」（重拉）；queryKey 是缓存的身份证，字段少了就是两个人共用一张证。

回指：14.6、14.7
</details>

**T13**：看板部署到 Nginx 后，直接打开 `/tasks/3` 白屏，但首页正常。根因是什么、要配哪条规则？另外路由表里的兜底路由 `path: "*"` 放在什么位置？有人给 `<RouterProvider pendingElement={<Spinner />} />` 写了加载条，为什么不显示？

<details>
<summary>答案</summary>

根因是**服务端没有 history fallback**——SPA 的所有地址在磁盘上都不存在，磁盘上只有一份 `index.html`；Nginx 要配 `try_files $uri $uri/ /index.html`，否则刷新 `/tasks/3` 直接 404。Vite 开发服务器默认开了 fallback，所以问题往往在部署那一刻才暴露。兜底路由 `path: "*"` 必须**放在路由表最后**，放前面会把后面的正常路由全吃掉。`pendingElement` 在 React Router 里**根本不存在**（传进去被忽略），加载条要自己按 `useNavigation().state` 渲染，三态是 `idle` / `loading` / `submitting`。

推导：SPA 上线要过两关——路由表内部兜住「没匹配到的路径」，服务端兜住「磁盘上没有的文件」。

回指：10.7、10.8
</details>

**T14**：看板的 12 张卡片和 3 个列容器全都订阅同一个 `BoardContext`。有人给 `Column` 套了 `React.memo`，却发现切换筛选时 12 张卡片还是全部重渲染。给出三种不同层级的解法，并指出各自出自哪一章。

<details>
<summary>答案</summary>

①**缩小广播范围**（11.5）：Context 没有订阅粒度、`memo` 挡不住广播——拆成「状态 Context + 动作 Context」两条频道，或把不关心这份数据的子树挪出 Provider 的覆盖范围。②**别让这份数据进 Context**（11.7）：每帧都变的高频值（拖拽坐标、滚动位置）根本不该进 Context，留组件内 state 或 `useRef`；「多份状态互相影响、一起更新」该交给 `useReducer` 或状态库。③**换一条数据通道**（14.6）：服务端数据交给 TanStack Query，按 `queryKey` 精确订阅、缓存与失效有统一出口；再往前一步，页面级取数还能直接放进路由 `loader`（10.3），渲染前取好，连广播都省了。

推导：同一个症状有三层病因——广播粒度太粗、数据频率太高、通道选错了，解法得逐层往上换。

回指：11.5、11.7、14.6、10.3
</details>

---

## 下一站

Part 3 的五章走完，看板已经从「一个页面里的一个数组」长成了「一个应用」：URL 能分享与后退，跨层级的数据有了管道，重复的逻辑收成了 Hook，界面有了样式，12 条任务住进了服务端。代价也开始显形——12 张卡片一改就全页重渲染、状态散在几个组件里、线上出问题没有抓手。接下来进 Part 4，把这个应用打磨成能交付的东西：从[第十五章 性能优化](./ch15.md)开始，做完记得用[Part 4 自测](./part4-test.md)检验一遍。

---
