# Part 2 自测

本卷覆盖 Part 2 的四章：useState（第六章）、useEffect（第七章）、表单处理与受控组件（第八章）、useRef 与 DOM（第九章）。这四章是同一个主题的两半——状态管的是「界面该长什么样」，副作用管的是「界面之外的系统该同步成什么样」，表单把用户输入搬进状态，useRef 则管那些状态管不了的 DOM 节点与不上屏的值。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题展开折叠区对答案；每题答案带一句推导与回指小节，答错的按回指重读该章「本章小结」的要点，隔 1 天重做错题。

---

## 题目

**T1**：同一次点击里连写三次 `setCount(count + 1)`，最后数字是几？为什么？该怎么改？

<details>
<summary>答案</summary>

是 **1**，不是 3。三次调用读到的 `count` 是**同一份快照**，提交给 React 的都是「加 1」，而 React 把同一次事件里的多次更新合并成一批，组件只重新渲染一次。改成函数式更新 `setCount((c) => c + 1)`，每次拿到的都是上一轮更新后的值，三次就是 3。

推导：setter 不是「修改变量」，而是「提交一份更新请求」——新值依赖旧值时，必须把「怎么算」交给 React，而不是自己先算好再交出去。回指：6.4。
</details>

**T2**：`useRef` 和 `useState` 都能「存东西」，分别在什么时候该用？另外，`ref.current.offsetWidth` 读到了 320，为什么屏幕上不会自动出现「320」？

<details>
<summary>答案</summary>

要显示在界面上的用 `useState`——它每次渲染给你一份快照，改它触发重渲染；只是想记住、不想打扰界面的用 `useRef`——整个生命周期里是同一个盒子，改 `current` 不触发任何渲染。
读到 320 不上屏，是因为「读 DOM 是 ref 的活，上屏是 state 的活」：还得 `setSize({ width, height })` 让 React 重渲染一次，界面才知道要显示它。

推导：ref 改了多少遍界面都不知道，它什么时候被显示完全看下一次「别的原因」引起的渲染——这正是「把界面数据塞进 ref」最典型的症状。回指：9.2、9.3。
</details>

**T3**：给 `<input>` 写了 `value={title}` 却忘了写 `onChange`，会发生什么？受控组件真正的核心价值是什么？

<details>
<summary>答案</summary>

React 会警告「You provided a `value` prop to a form field without an `onChange` handler」，并把输入框**降级成只读**——用户打不进字。
核心价值不是「更规范」，是**值随时可读**：实时校验、按值禁用按钮、把标题显示在别处、输入格式化，全都依赖「此刻输入框里是什么」这个答案；非受控组件给不出这个答案，除非你伸手进 DOM 去捞。

推导：React 接管表单是为了让 state 成为值的唯一来源——DOM 只是这份状态的投影，投影断了（没有 onChange）就卡住不动。回指：8.2。
</details>

**T4**：`useEffect` 的依赖数组是怎么比较的？为什么把一个对象放进依赖数组，effect 会每次渲染都跑？

<details>
<summary>答案</summary>

React 用 `Object.is` 把依赖数组里的每一项**逐项**比较，**只有每一项都相等**才跳过重新执行（`Object.is(NaN, NaN)` 为 true、`Object.is(0, -0)` 为 false，这两处与 `===` 不同）。对象和函数**每次渲染都是新引用**，比较结果永远不相等，于是放进依赖就等于每次都跑。
推论：依赖数组是「触发条件」不是「作用域」——effect 里用到的变量都该进依赖，漏了不是「多跑几次」，而是**拿到过期的值**。

推导：比较的是引用不是内容，把只在 effect 里用的对象挪进去、或用 `useMemo` 稳住引用，才是解法。回指：7.3。
</details>

**T5**：`const [user, setUser] = useState({ name: '李四', age: 25 })`，执行 `setUser({ name: '张三' })` 之后 `user` 是什么？为什么不能直接 `push`？

<details>
<summary>答案</summary>

`user` 变成 `{ name: '张三' }`，**age 被冲掉了**——`useState` 不做合并，它整个替换。正确写法是 `setUser((prev) => ({ ...prev, name: '张三' }))`。数组同理，`push` 是错的：React 用 `Object.is` 比较引用，原地改完再交回去，引用没变，React 认为什么都没发生，界面不会更新，要写成 `setTasks((prev) => [...prev, newTask])`。

推导：React 判断「状态变没变」靠引用比较，所以更新必须是「造一份新值交回去」，而不是「改旧值再交回去」。回指：6.5。
</details>

**T6**：React 19 里想把一个 `ref` 传给自定义子组件，还必须写 `forwardRef` 吗？ref 回调又多了什么能力？

<details>
<summary>答案</summary>

不必了。React 19 起 `ref` 就是**普通 prop**，函数组件直接从 props 里解构就能拿到并转发给真实元素；官方已把 `forwardRef` 标记为待移除，老代码仍然能跑，新代码不必再包一层。ref 回调还多了「可以返回清理函数」的能力：以前组件卸载时 React 会拿 `null` 再调一次回调，现在你的回调返回的函数会在卸载时被调用。

推导：代价是老写法 `ref={node => (instance = node)}` 这种隐式返回要改成花括号包起来、末尾明确 `return` 清理函数——TypeScript 里 `RefCallback` 类型已变成 `(instance) => void | (() => void)`，隐式返回直接编译报错。回指：9.5。
</details>

**T7**：`useEffect(async () => { ... }, [])` 这样写行不行？清理函数什么时候执行、「做了就要还」指的是什么？

<details>
<summary>答案</summary>

不行。`useEffect` 的返回值要么是 `undefined`、要么是一个函数，而 `async` 函数返回的是 Promise，React 会警告「useEffect must not return anything besides a function」。正确写法是在 effect 内部定义一个 async 函数再调用它。
清理函数在**下一次 effect 重新执行之前**（先清后建）和**组件卸载时**执行。「做了就要还」是条硬规则：`addEventListener` 配 `removeEventListener`、`setInterval` 配 `clearInterval`、`subscribe` 配 `unsubscribe`、`new AbortController()` 配 `controller.abort()`。

推导：副作用常常是「借」来的资源，而组件随时可能被卸载，不还回去监听器就越积越多、定时器一直空转。回指：7.4。
</details>

**T8**：`<input type="number">` 的 `e.target.value` 读出来是数字还是字符串？用户把输入框清空时会得到什么？该怎么处理？

<details>
<summary>答案</summary>

读出来**永远是字符串**。用户清空时拿到的是空字符串 `''`；如果直接写 `setPoints(Number(e.target.value))`，用户一清空就变成了 `0`，还多渲染一次。正确做法是先判空再转：`onChange={(e) => setPoints(e.target.value === '' ? '' : Number(e.target.value))}`。
顺带：复选框要读 `e.target.checked`（读 `value` 只会拿到 `"on"`），多选下拉读 `e.target.selectedOptions`，而 `<input type="file">` 的值由浏览器规定只能由用户选，程序只能读不能写。

推导：受控组件的一切值都以「字符串」形态从 DOM 出来，类型转换是应用自己的责任，在边界上判一次空最省事。回指：8.3。
</details>

**T9**：「已完成 4 条」这个数字，该存成 state 还是直接算出来？用 `useEffect` 去同步两份状态为什么是反模式？

<details>
<summary>答案</summary>

直接算出来：`const doneCount = tasks.filter((t) => t.status === 'done').length`。存两份就多了一份真相，还得手动同步，迟早不同步。用 `useEffect` 同步更糟——effect 是给**外部系统**（网络、浏览器 API、第三方库、真实 DOM）用的，不是给内部状态对账用的；用它去对齐两份状态，等于既背了同步的活，又多一次渲染。
判据一句话：这个值能不能从现有的 state 和 props 里纯算出来？能，就别存。真算起来太贵（比如一百万条数据的复杂聚合）才用 `useMemo` 缓存，而不是退回「存两份再同步」。

推导：第一章那句「能算出来的值不要存」，是 React 少写很多 bug 的根源。回指：6.7、7.6。
</details>

**T10**：表单提交的处理函数第一行应该写什么？校验放在哪一档时机？`required` 还能不能用？

<details>
<summary>答案</summary>

第一行写 `e.preventDefault()`——忘了它，提交后整页刷新、状态归零，这是新手最常踩的坑，没有例外。校验分三档：每次输入（`onChange`，适合密码强度、实时搜索）、失焦（`onBlur`，适合邮箱、日期格式）、提交前（`onSubmit`，适合必填与跨字段规则）；实用组合是「失焦验格式，提交验必填」，再加一份 `touched` 记录，只给用户碰过的字段标红。
`required` 用不上——原生约束校验发生在 submit 事件之前，浏览器直接拦下提交、弹出自己的气泡，React 的 `onSubmit` 根本不触发。要统一的中文文案和错误样式，就在 `<form>` 上写 `noValidate` 关掉它，然后自己校验。

推导：提交是**事件**不是渲染，不要写个 effect 去「监听提交」；字段级错误放 `errors` 对象，表单级错误（网络 500）单独放一个 state，别混在一起。回指：8.5。
</details>

**T11**：开发环境下 `useEffect` 的日志打了两遍，状态更新函数也被调用了两次。这是 bug 吗？分别说明 React 在查什么，以及各自要守的纪律。

<details>
<summary>答案</summary>

**不是 bug，是特性**，生产构建里不会有。组件渲染两遍查的是「渲染是不是纯的」；effect 走 setup → cleanup → setup 查的是「副作用清没清干净、幂不幂等」；状态更新函数被调用两次查的是「它是不是纯函数」。
对应纪律：effect 必须幂等、cleanup 必须彻底；状态更新函数里不能有副作用——别在里面发请求、改别的状态。

推导：双调用是一台自动的「纯度检查仪」，它查的正是第一章那条纪律——渲染必须是纯函数。回指：7.7、6.4。
</details>

**T12**：用户快速切换筛选条件时，先发出去的请求后回来，把新结果覆盖成了旧结果。这是竞态条件，两处章节各给了一种解法，分别是什么？

<details>
<summary>答案</summary>

第七章给的解法是**取消标记**：在 effect 内部定义 async 函数，外面放一个 `cancelled` 标志，清理函数里把它置为 `true`，请求回来时先判断「本次是否已作废」，作废就丢弃结果。
第九章给的解法是**记住 `AbortController`**：用 ref 存住上一次请求的 controller，发新请求前先 `abort()` 掉上一个，把网络层直接掐断。

推导：竞态的根源是「旧结果什么时候回来不确定」，所以要么作废它、要么中止它——两条路都要有一份跨渲染保持的「当前作废状态」，而这正是 ref 的用途。回指：7.4、9.4。
</details>

**T13**：一个表单有标题、优先级、标签、负责人、截止日期五个字段。拆成五个 `useState` 还是打包成一个 `form` 对象？两种写法各有什么代价？

<details>
<summary>答案</summary>

**总是一起变、又要一起提交**的字段打包成一个对象（一次更新搞定，不容易漏字段）；**各自独立变化**的拆成多个 `useState`（改一个不会让整个对象换引用，受影响的子组件更少）。
代价：对象形式下改任何一个字段都要 `setForm((prev) => ({ ...prev, ... }))`，整个对象的引用都会变，于是所有依赖这个对象的子组件都会重渲染；拆成五个之后改标题只有依赖标题的组件受影响。代价是 setter 也多，组件顶部能列十几行 `useState`——那通常意味着该考虑 reducer 了。
配套手法是「给每个控件起 `name` + 一个状态对象 + 一个 `handleChange`」，更新写作 `setForm((prev) => ({ ...prev, [name]: value }))`，动态键名与展开缺一不可。

推导：取舍的判据是「是不是总在一起变」，不是「字段多不多」；字段超过十几个、或者字段之间有联动，再考虑 `useReducer` 或专门的表单库。回指：6.6、8.4。
</details>

---

## 下一站

Part 2 四章走完，你的看板终于**活**起来了：任务能被推进、筛选能改计数、表单能收能校、搜索框能自动聚焦、倒计时能每秒钟自己走。可这些能力现在都散在单个组件里——路由、跨层级传数据、逻辑复用、样式方案、与后端接口对话，还没有接上。接下来进 Part 3，把「能跑的单页」变成「一个应用」：从[第十章 React Router——多页面应用](./ch10.md)开始，做完记得用[Part 3 自测](./part3-test.md)检验一遍。

---
