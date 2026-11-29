# Part 2 自测

本卷覆盖 Part 2 的五章：数组、元组与对象类型（第四章）、函数类型（第五章）、联合类型、交叉类型与索引类型（第六章）、泛型——类型的函数（第七章）、类型守卫与类型收窄（第八章）。这五章管的是同一件事的后半截——把数据定型、把行为定型、把类型组合起来、把类型做成可复用的模板，再让编译器在运行时替你认出「这个值到底是哪一支」。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题展开折叠区对答案；每题答案带一句推导与回指小节，答错的按回指重读对应小节，隔 1 天重做错题。

---

## 题目

**T1**：`as const` 常量断言和 `const` 类型参数是一回事吗？写 `function asArray<T>(...items: T[]): T[]`，调用 `asArray(1, 2, 3)` 拿到什么类型？换成 `function asTuple<const T extends readonly unknown[]>(...items: T): T` 呢？账本里哪种场景真的用得上它？

<details>
<summary>答案</summary>

不是一回事。`as const` 是 **TS 3.4** 的特性，作用在**一个值**上，写法是 `const c = { ... } as const`；`const` 类型参数是 **TS 5.0** 的特性，作用在**一次调用的所有推断**上，写法是 `function f<const T>(...)`。

泛型推断默认会在可变位置放宽字面量，所以 `asArray(1, 2, 3)` 得到的是 `number[]`，`1 | 2 | 3` 的信息全丢；加了 `const` 类型参数后，`asTuple(1, 2, 3)` 得到 `readonly [1, 2, 3]`，字面量类型与元组结构都保住了。账本里最实用的场景是**配置对象**：`defineConfig({ pageSize: 10, currency: "CNY" })` 之后，`config.pageSize` 是 `10` 而不是 `number`，`config.currency` 是 `"CNY"` 而不是 `string`，而且类型带 `readonly`，配置不许被随手改掉。注意 `const` 类型参数只影响类型，不改变运行时行为。

推导：放宽是泛型的默认行为（容器是可变的），`const` 类型参数是把这条规则在这一次调用里拧回来。回指：7.8。

</details>

**T2**：`const point: [number, number] = [10, 20];` 之后再写 `point.push(30)` 会报错吗？写 `point.push("x")` 呢？元组怎样才能真正定死长度？

<details>
<summary>答案</summary>

`push(30)` **编译通过**，运行时长度变成 3——元组在初始化时严格检查长度，但 `push` 只检查元素类型、不检查长度。`push("x")` 报 TS2345（`string` 不能赋给 `number`）。这是元组最容易踩的坑：类型看着定死，实际能被 `push` 撑长。

真正定死要配 `readonly`：`const locked: readonly [number, number] = [10, 20];` 之后连 `push` 方法在类型上都不存在（TS2339）。另外，具名元组 `[accountId: string, amount: number]`（TS 4.0 引入）只是让位置自解释，编译产物里不会留下这两个名字。

推导：元组的长度承诺只在初始化那一刻被检查，之后就交给了普通数组的方法——要长期待住这个承诺，就得把「不许改内容」也写进类型。回指：4.2。

</details>

**T3**：`type Result = { kind: "ok"; value: Transaction } | { kind: "error"; reason: string }` 为什么比 `type Result = { value?: Transaction; reason?: string }` 好用？「可辨识标签」要满足哪三条要求？现在给 `Result` 加一个 `{ kind: "pending"; since: string }`，怎样让编译器在编译期提醒你漏了分支？

<details>
<summary>答案</summary>

`kind` 标签让「这个值是哪一支」变成一个可以用 `switch` 完整覆盖的问题：判 `result.kind === "ok"` 就知道 `result` 只能是 ok 那个成员、能访问 `value`；判 `"error"` 就知道能访问 `reason`。而可选属性的写法里两个字段都可能不存在，值同时带上 `value` 和 `reason` 也合法——身份是模糊的，编译器没法帮你判断。

标签三条要求：**必须在所有成员上都存在**；**取值必须是字面量**（字符串、数字、布尔都行，不能是 `string`）；**同一标签在所有成员上取值不同**。少一条，`switch` 就无法穷尽。

加成员之后的做法是在 `switch` 的 `default` 里把剩下的值赋给一个 `never` 变量：

```ts
default: {
  const unreachable: never = result;
  return unreachable;
}
```

一旦联合类型没被覆盖完，`result` 在 `default` 里就不再是 `never`，赋值立刻报 TS2322。这段代码到处复制很烦，通常抽成 `assertNever(value: never): never`。

推导：可辨识联合把「一个值有多种身份」变成「一个值有唯一身份」，而只有唯一身份才能被完整枚举。回指：8.6、8.7。

</details>

**T4**：参数有四种形态：必需、可选 `?`、默认 `= 0`、剩余 `...rest`。位置规则有哪两条？另外，`makeAccount("acc-1", undefined).balance` 是 `undefined` 还是 `0`？可选参数的类型里含不含 `undefined`，默认参数呢？

<details>
<summary>答案</summary>

位置规则两条：**可选参数和默认参数必须排在必需参数之后**（默认参数本身也算「可以不传」，所以它后面同样不能出现必需参数）；**剩余参数必须排在最后**，且只能是数组类型。

可选参数的类型是 `number | undefined`（和对象可选属性一个道理）；默认参数的类型由默认值推断出来，**不含** `undefined`——因为不传的时候一定有值。`makeAccount("acc-1", undefined).balance` 是 **0**：显式传 `undefined` 会触发默认值，而不是得到 `undefined`。

推导：可选与默认的区别全在「不传时到底有没有值」——可选是「可能没有」，默认是「一定有，只是由参数自己补上」。回指：5.2。

</details>

**T5**：`keyof Account` 拿到的是一个数组还是一个类型？`Account["currency"]` 拿到什么？写 `Account["curency"]` 会怎样？把这两个工具用到泛型上能写出什么签名——它比 `getPropertyLoose(obj: Record<string, unknown>, key: string): unknown` 好在哪？

<details>
<summary>答案</summary>

`keyof Account` 拿到的是一个**联合类型**——`"id" | "ownerId" | "currency" | "balance"`，不是数组；一组键名天然就是这些字面量的联合。`Account["currency"]` 拿到 `"CNY" | "USD"`，这叫索引访问类型 `T[K]`；写 `Account["curency"]` 直接报错「Property 'curency' does not exist on type 'Account'」，而不是给你一个 `never`。两个方向正好互逆：`keyof` 回答「有哪些键」，`T[K]` 回答「某个键的值是什么类型」。

把两者用到泛型上就是 `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K]`：`K extends keyof T` 让 `K` 只能是 `T` 身上真实存在的键，`key: K` 把第二个参数的取值范围限制在这组键里，`T[K]` 让返回值跟着 `key` 走。取 `balance` 得到 `number`，取 `currency` 得到 `"CNY" | "USD"`；传一个不存在的 `"email"`，编译器**直接报错拦下**——没有让你写 `as`，也没有退回 `any`。相比之下，`getPropertyLoose(account, "email")` 编译通过、运行时给你一个 `undefined`，返回值也笼统是 `unknown`。

推导：泛型版本同时收紧了「键」和「值的类型」两件事，松散版本在两个方向上都放行了错误。回指：6.5、6.6、7.5。

</details>

**T6**：类型守卫（`value is Transaction`）与断言函数（`asserts value is Transaction`）差在哪？调用方要写的东西一样吗？断言函数有一个语言层面的限制是什么？

<details>
<summary>答案</summary>

类型守卫返回 `boolean`，失败时返回 `false`，调用方要写 `if (isTransaction(raw)) { ... } else { ... }`，收窄只在那两个分支里生效。断言函数返回 `void`、失败时直接抛异常，调用方写 `assertIsTransaction(raw);` 之后就能直接用，收窄从断言调用之后开始生效。选择标准很清晰：**调用方需要「两种情况分开处理」就用守卫，需要「不合格就直接失败」就用断言函数**——后者特别适合链式校验：校验账户、校验流水、层层往下走，中途失败直接抛错。

语言层面的限制是：**调用断言函数时，调用目标必须有显式的类型标注**，否则报 TS2775。`function` 声明自带标注没问题；箭头函数赋给 `const` 的话，编译器在调用处拿不到标注，得写成 `const assertIsString: (v: unknown) => asserts v is string = (v) => { ... };`。

还要记住：类型谓词是**承诺，不是证明**——编译器不检查函数体的逻辑是否真的成立，写错了就是自己骗自己。

推导：守卫把「判断」交还给调用方，断言函数把「失败处理」收进函数内部，两者服务的是两种不同的调用风格。回指：8.4、8.5。

</details>

**T7**：账本里有一张「按币种存余额」的表，键只有 `CNY` 和 `USD`；另一张是「按用户自定义标签存金额」的表，键事先不可预知。这两张表各该用什么类型？用索引签名写第一张表，写错键名会报错吗？三种「键集合」的选型规则是什么？

<details>
<summary>答案</summary>

键固定的表用 `Record<Currency, number>`：漏掉 `CNY` 报 TS2741（`Property 'CNY' is missing`），多写一个键报 TS2353（`Object literal may only specify known properties`）。键不可预知的表用索引签名 `[tag: string]: number`。

索引签名的键完全开放，**拼错键名拦不住**——`scores.Alcie` 编译通过、运行时是 `undefined`；它还有一个代价：所有属性（包括你显式声明的那些）都必须符合索引类型，`[name: string]: number` 的类型里再放一个 `owner: string` 会报 TS2411。

三种键集合按「键固不固定」选：**字面量联合**（键少、每个键的值类型不同）、**`Record<K, V>`**（键已知且值同型）、**索引签名**（键真的不可预知）。判断口诀是：如果有人把键名拼错了，我希望编译器拦下来吗？希望，就用前两种。

推导：索引签名放弃了对键的清单，也就放弃了对拼写的审查——开放是有代价的。回指：4.6、6.4、6.7。

</details>

**T8**：`type A = (x: number) => void;` 和 `type B = (y: number) => void;` 是同一个类型吗？`const run: () => void = () => 42;` 合法吗？反过来 `const run2: () => number = () => {};` 呢？这条方向性规则为什么重要？

<details>
<summary>答案</summary>

参数名只是文档，不参与类型比较，所以 A 和 B 是同一个类型。`() => number` 交给 `() => void` 的位置**合法**——目标类型是 `void` 时，源函数返回什么都行（返回值允许被丢弃）；反过来**不行**，`() => number` 接受不了一个什么都不返回的函数。

这条方向性规则是所有回调类型检查的基础：写事件回调、传给第三方库当回调时，「返回值可以被丢弃」这条豁免经常救场；反过来不豁免，因为调用方说了要用这个返回值。

推导：类型兼容在返回值方向上是单向豁免——「可以少给」能通，「可以多给」不能通。回指：5.3、5.6。

</details>

**T9**：收窄在什么情况下会失效？三个坑分别是什么、各自怎么绕？

<details>
<summary>答案</summary>

收窄是编译器在**当前代码位置**上做的判断，依据是「此刻变量的值」，前提被破坏时就失效。三个坑：

①**赋值会改写收窄**——在分支里写 `value = 42` 之后，收窄跟着新值走，`value.toUpperCase()` 立刻报错（赋值本身合法，赋值检查用的是变量的**声明类型**，不是当前位置的收窄结果）。

②**闭包里收窄可能被重置**——闭包创建之后变量还会被赋值时，编译器不敢替你假设执行顺序，收窄被重置回声明类型。TS 5.4 起规则细化为「最后一次赋值之后保留收窄」：闭包之后不再赋值，收窄就照旧。

③**布尔别名**——`let isString = typeof value === "string"` 这种 `let` 别名不参与收窄，因为编译器必须假设它在 `if` 之前被改过；换成 `const` 就行（TS 4.4 起支持穿过 `const` 别名收窄）。

统一的绕法：把值先存进一个 `const`，它是彻底不可变的。

推导：收窄活在「此刻」这个位置上，任何能让「此刻」失效的操作都会把宽类型放回来。回指：8.8。

</details>

**T10**：联合与交叉是一对镜像，各自的说法是什么？`type A = { v: string }` 与 `type B = { v: number }` 交叉之后 `v` 是什么类型、为什么？交叉类型最典型的三个用途是什么？

<details>
<summary>答案</summary>

联合 `A | B` 表示「二选一」，交叉 `A & B` 表示「两者兼备」。交叉之后 `v` 退化成 `never`——`string` 和 `number` 没有任何交集，同一个字段不可能既是字符串又是数字；交叉类型**不检查**这种矛盾，它只是老老实实把两边拼起来，让矛盾在赋值时才暴露（`const c: C = { v: "x" }` 报 TS2322）。

交叉类型最典型的三个用途：给已有类型加字段而不想改原来的定义；把几个 `interface` 组合成一个新形状；描述「既是这个又是那个」的角色，比如「既是流水、又是带标签的记录」。

顺带一条联合的限制：联合类型只能直接访问**所有成员共有**的属性，`Payment` 上的 `p.card` 会报错——那是收窄的事。

推导：联合靠「成员各有不同」区分身份，交叉靠「成员同时叠加」合并身份；两者撞车时，`never` 就是类型层给出的「无解」信号。回指：6.1、6.3。

</details>

**T11**：描述「一笔流水」该用 `interface` 还是 `type`？两者写出来的结构在类型上等价吗？`interface` 有哪两个 `type` 做不到的能力？账本里的「账户索引表」和两个用户的 `role` 字段又该用哪种？

<details>
<summary>答案</summary>

结构上**等价**——两个形状相同的 `interface` 与 `type` 可以互相赋值。区别在能力：`interface` 支持**声明合并**（同名写两遍自动合成一份，`type` 同名会报 TS2300 Duplicate identifier），`interface` 能被 `extends` 继承（`type` 只能用 `&` 交叉代替），而且 `interface` 在报错信息里以名字出现——报「缺少 Account 的属性」远好过报「缺少属性 owner」。反过来，`type` 能表达联合、交叉、元组，也能给原始类型起别名（`type UserId = string`），这些 `interface` 都做不到。

分工结论：**要复用、要被继承的实体形状用 `interface`；要组合、要取名字的类型表达式用 `type`**。账本里「一笔流水」「一个账户」是多处引用的实体形状，用 `interface`；两个用户 Alice（`owner`）与 Bob（`viewer`）的 `role` 字段是个联合，必须用 `type`；「按 id 存账户」的索引表是「键已知、值同型」，用 `Record<string, Account>`。

推导：选型不是看「哪个更万能」，而是看这份字段清单会不会被继承、会不会被合并——`type` 更能表达，`interface` 更好维护。回指：4.5、4.7。

</details>

**T12**：函数重载由哪两部分组成？匹配顺序是什么？为什么顺序不能反？重载用多了有什么坏处？

<details>
<summary>答案</summary>

由**若干重载签名**（只有类型、没有函数体，是对调用方公开的调用方式）和**一个实现签名**（真正的代码，紧跟其后，调用方看不到也不能直接调用）组成。实现签名的参数类型要覆盖所有重载签名、返回类型要兼容所有重载签名。

匹配顺序是**从上往下，第一个兼容的签名生效**，所以更具体的签名必须写在前面。把 `findAccounts(currency: "CNY" | "USD"): Account[]` 和 `findAccounts(id: string): Account | undefined` 对调就会出事：`"CNY"` 本身也是 `string`，会先命中 `id: string` 那一版，调用方拿到的类型从数组变成 `Account | undefined`——顺序写反，调用方看到的契约就变了。

坏处是重载一多，「这个函数到底返回什么」就变成查源码的事。如果两种形态差别很大——一个按 id 查、一个按币种查——不如分成 `findAccountById` / `findAccountsByCurrency` 两个名字，报错信息也更准。

推导：重载的本质是「一份实现、多份契约」，而契约的排列顺序就是查找顺序——顺序是语义的一部分。回指：5.5。

</details>

**T13**：`const currencies = ["CNY", "USD"];` 和加 `as const` 之后，推断出来的类型分别是什么？可选属性 `note?: string` 的真实类型是什么？对象字面量的多余属性检查能被绕过去吗？

<details>
<summary>答案</summary>

不加 `as const` 推成 `string[]`，两个字面量信息全丢；加上之后推成 `readonly ["CNY", "USD"]`——常量断言一次做三件事：变只读、保留字面量类型、推断出具体的 readonly 元组。（限制：只能写在字面量上，写在变量上是 TS1355。）它最常见的用途就是把一份「常量清单」变成一份「键集合」：`type Currency = (typeof currencies)[number];` 得到 `"CNY" | "USD"`。

可选属性 `note?: string` 的真实类型是 `string | undefined`，读它之前必须处理 undefined，`acc.note.length` 会报「Object is possibly 'undefined'」。多余属性检查**只对对象字面量生效**：先把对象存进变量再传进函数，检查就绕过去了——类型系统比的是结构，不是来源。

推导：字面量类型是「意图」，`as const` 是把意图钉进类型的开关；可选属性与多余属性检查都属于字面量层面的严格检查。回指：4.3、4.4。

</details>

**T14**：账本里有两个泛型接口：`ApiResponse<T>`（data / status / message）和 `Page<T>`（items / total / page / size）。`ApiResponse<Page<Transaction>>` 是什么意思？泛型接口和「专用接口」（把 `items` 写死成 `Transaction[]`）怎么选？什么情况下泛型反而不值得用？

<details>
<summary>答案</summary>

`ApiResponse<Page<Transaction>>` 是两层嵌套：外层 `ApiResponse` 管「一次请求」，内层 `Page` 管「一页数据」，两层各管各的字段、不互相污染。账本一共 12 条流水、每页 10 条正好 2 页，于是 `data` 里放的就是 `{ items: [...], total: 12, page: 1, size: 10 }` 这样一页。

选型的判断标准是：**结构一样、只是「装的东西」不同，就用泛型**——`Page<T>` 只写一个，喂给所有 `T`，通用分页逻辑直接复用；**结构本身不同，就老老实实写两个接口**。专用接口 `TransactionPage` 把 `items` 写死成 `Transaction[]`，每种元素类型一份，要复用通用分页逻辑还得用交叉类型再拼一次。

泛型不值得用的四种情况：只有一种可能的类型（只处理流水的求和函数，写死 `Transaction[]` 更清楚）；输入与输出之间没有类型关系（返回类型对 `T` 没有依赖，`T` 只出现在参数上，泛型没带来任何信息）；类型参数超过三个，可读性会崩，该把参数打包成一个对象；以及只是想少写几个字符（`Array<T>` 和 `T[]` 挑一个顺眼的，那是风格问题不是泛型问题）。判断标准只有一条：**这个函数或容器是不是真的对「多种类型」成立，并且输入类型与输出类型之间存在映射关系**。

推导：泛型不新增类型，只是把「用哪个类型」推迟到调用那一刻决定；推迟之后没换来输入与输出之间的映射关系，就等于白推迟。回指：7.3、7.9。

</details>

---

## 下一站

Part 2 走完，账本的数据和行为都有了确定的形状：`Transaction[]` 装下 12 条流水，元组锁住「金额加币种」，`interface` 描述账户、函数签名约束调用方，联合 / 交叉 / 索引类型把「可能的情况」与「键的映射」写死，泛型让 `Page<T>`、`ApiResponse<T>` 一份模板喂所有类型，可辨识联合加穷尽检查让漏掉的分支在编译期就报错。地基打完了，接下来进 Part 3，把这套类型放进真实的工程结构里：从[第九章 类与面向对象](./ch09.md)开始，一路读到[Part 3 自测](./part3-test.md)。

---
