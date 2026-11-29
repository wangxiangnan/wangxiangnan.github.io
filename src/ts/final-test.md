# 全书毕业测试

这是全书的最后一卷。前四卷各自结业，这一卷不再考「某个语法你记不记得」，而是考「你能不能把类型、模块、配置这三样东西拼起来用对」。十八道题分五组，最后一组是跨篇综合操作题。玩法：闭卷——合上书从 T1 做到 T18，全部做完再逐题展开折叠区对答案；每题的答案都带一句推导与回指小节，答错的按回指回到对应章重读，重读后隔 1 天重做。

---

## 题目

### 一、类型基础（覆盖第一、三、四章）

**T1**：账本从接口取回一段 JSON，`const raw = JSON.parse(body)` 之后要读 `raw.accounts[0].balance`。`raw` 应该标成 `any`、`unknown` 还是 `never`？三兄弟各自的行为差别是什么？为什么 `any[]` 会退化成 `any`？

<details>
<summary>答案</summary>

标 `unknown`。JSON 属于外部数据，编译器无法保证它的形状，`unknown` 是「暂时不知道、必须先收窄才能用」的入口类型；`any` 能装下任何值也能做任何事，还会沿赋值方向传染（`any[]` 的元素类型退化成 `any`），等于把检查从入口就废掉；`never` 装不下任何值，它是穷尽检查的兜底分支，不是给数据用的。

有了 `unknown`，读 `raw.accounts[0].balance` 前要连过三关：先判 `raw` 不是 null、不是 undefined，再判 `raw.accounts` 是数组，最后判元素存在。少一关就还是「运行时才知道」。

推导：三个角色是三档安全边界——`any` 是逃兵、`unknown` 是安全入口、`never` 是空集。回指：3.3、3.6。

</details>

**T2**：下面四行各自被推断成什么类型？`as const` 额外做了哪几件事，它和 `const` 声明为什么不是一回事？

```ts
const a = 12800;
let b = 12800;
const c = { balance: 12800 };
const d = { balance: 12800 } as const;
```

<details>
<summary>答案</summary>

`a` 推成字面量类型 `12800`（`const` 绑定保留字面量）；`b` 宽化成 `number`（`let` 的绑定可变）；`c` 推成 `{ balance: number }`（对象属性即使在 `const` 下也会宽化）；`d` 推成 `{ readonly balance: 12800 }`。

`as const` 一次做三件事：把内容标成只读、保留字面量类型、推断出具体的 readonly 元组。它和 `const` 声明不是一回事：`const` 是 JavaScript 的变量绑定，冻结的是「这个变量不能重新赋值」；`as const` 是 TypeScript 的常量断言，冻结的是「这个值的类型形状」，而且只能写在字面量上（写在变量上报 TS1355）。

推导：`const` 只管住绑定，管不住内容的类型；对象属性默认会宽化，要留住字面量得再补一层。回指：3.2、3.7、4.3。

</details>

**T3**：`strict: true` 下，`interface Account { balance?: number }` 里 `balance` 的真实类型是什么？读它之前必须做什么？把 `strictNullChecks` 关掉再读会发生什么，为什么新项目不建议关？

<details>
<summary>答案</summary>

真实类型是 `number | undefined`——可选属性 `?` 的代价就是给类型加一个 `undefined`。读它之前必须处理 undefined：判空、给默认值（`?? 0`），或者用 `noUncheckedIndexedAccess` 之外的手段确认它一定存在。

关掉 `strictNullChecks` 后，`string` 与 `undefined` 互相兼容，检查直接消失，`undefined` 会一路流进运行时变成 `Cannot read properties of undefined`。老项目迁移时可以先关着它起步，新项目不要关。

推导：`strictNullChecks` 改的是语义本身——「可能是空」从此写在类型里，而不是等运行时才炸。回指：3.4、3.8、4.4。

</details>

### 二、泛型与收窄（覆盖第六、七、八章）

**T4**：`ApiResponse<Page<Transaction>>` 是几层嵌套？账本 12 条流水、每页 10 条，这个类型的 `data` 里装的是什么？`Page<Transaction>` 和把 `items` 写死的 `TransactionPage` 怎么选？

<details>
<summary>答案</summary>

两层嵌套：外层 `ApiResponse` 管「一次请求」，内层 `Page` 管「一页数据」，两层的字段各管各的、不互相污染。`data` 里装的是 `{ items: Transaction[]; total: 12; page: 1; size: 10 }`，12 条流水按每页 10 条正好切成 2 页。

选型的判据是「结构一样、只是装的东西不同」：结构一样就用泛型，一份 `Page<T>` 喂给所有 `T`，通用分页逻辑直接复用；结构本身不同就老老实实写两个接口。写死的 `TransactionPage` 每种元素类型一份，想复用通用分页逻辑还得再拼一次交叉类型。

推导：泛型只解决「装的东西不同」这一件事；结构都变了，泛型就帮不上忙。回指：7.3、7.9。

</details>

**T5**：写一个 `pickField<T, K extends keyof T>(obj: T, key: K): T[K]`，并解释三处：`extends keyof T` 约束的是谁、`T[K]` 是什么、把 key 写成 `"amounts"` 会报什么。另外，`function f<T = string, U>` 合法吗？

<details>
<summary>答案</summary>

`extends keyof T` 是**约束**不是继承：它把 `key` 的取值范围限制在 `T` 真实存在的键上。`T[K]` 是索引访问类型，把键名映射成那个键的属性类型——`pickField(tx, "amount")` 的返回值精确到 `Cents`，不是 `unknown`。

把 key 写成 `"amounts"` 会报 TS2345：`"amounts"` 不能赋给 `keyof T`——键名拼错在编译期就被拦住，这正是 `keyof` 存在的原因。

`function f<T = string, U>` **不合法**（TS1098：必填的类型参数不能排在有默认值的之后），得写成 `function f<U, T = string>`；而且一旦显式指定了某个类型参数，后面的必填参数也要一起指定。

推导：泛型约束是把编译期的不可能掐掉，索引访问再把键名翻译成精确的值类型。回指：7.4、7.5、7.6、6.5。

</details>

**T6**：`isTransaction(v: unknown): v is Transaction` 和 `assertIsTransaction(v: unknown): asserts v is Transaction` 差别在哪？编译器会验证它们的函数体吗？另外，`instanceof` 为什么对 `JSON.parse` 出来的对象无效，`in` 对 `null` 又会怎样？

<details>
<summary>答案</summary>

前者是**类型守卫**：返回 `boolean`，调用点拿它的结果去收窄；后者是**断言函数**：返回 `void`，签名写成 `asserts v is T`，调用之后类型一定被收窄——它不成立时应该在函数体里直接抛错。

编译器**只认你的承诺、不验证函数体**。守卫和断言里写错了判断逻辑，等于骗编译器，运行时该错还是错——所以守卫里必须真的做校验。

`instanceof` 依赖运行时构造函数：`interface` 与 `type` 别名根本没有运行时身份，`JSON.parse` 出来的普通对象也没有原型上的标记，所以两者都无效，判断 JSON 数据只能用 `typeof`、`in` 或自己写的守卫。`in` 会查整条原型链，而且对 `null` / `undefined` 直接抛 TypeError，用之前必须先判空。

推导：守卫是「问一句」，断言是「判完就定型」，两者都是编译期对运行时逻辑的一次信任。回指：8.2、8.3、8.4、8.5。

</details>

**T7**：`type Result = { kind: "ok"; value: Transaction } | { kind: "error"; reason: string }` 的可辨识标签要满足哪三条要求？给 `Result` 加一个 `{ kind: "pending"; since: string }` 后，怎么让编译器在编译期提醒你漏了分支？另外，为什么在 `switch` 里判过 `result.kind === "ok"` 之后，一进异步回调 `result.value` 又报「不存在」？

<details>
<summary>答案</summary>

标签三条要求：**必须在所有成员上都存在**；**取值必须是字面量**（不能是 `string`）；**同一标签在所有成员上取值不同**。少一条，`switch` 就没法穷尽。

加成员之后，在 `default` 分支里写 `const unreachable: never = result;`——一旦分支没覆盖完，`result` 在 `default` 里就不再是 `never`，赋值立刻失败报错（TS2322）。通常再抽一个 `assertNever(value: never): never` 复用。

异步回调里的报错是收窄失效：收窄是「当前位置」的属性，闭包创建之后变量仍可能被赋值，编译器不敢替你假设执行顺序，于是把类型恢复成宽的。TS 5.4 起规则是「最后一次赋值之后保留收窄」——闭包之后不再赋值，收窄就保留；不放心就先 `const text = value` 存一份再用。

推导：可辨识联合加穷尽检查把「漏改代码」变成编译错误；收窄绑的是位置，不是值的属性。回指：8.6、8.7、8.8。

</details>

### 三、模块与配置工程（覆盖第十、十一、十二章）

**T8**：`packages/core/src/index.ts` 用 `export * from "./account"` 把所有成员转出，CLI 从 `@ledger/core` 导入时报 TS2308「同名成员歧义」。barrel 文件的三个坑是什么？`import { totalOf, type Account }` 这种写法在 `verbatimModuleSyntax: true` 下为什么是必须的？

<details>
<summary>答案</summary>

barrel 的三个坑：① 同名成员产生歧义（TS2308）；② 拖累 tree-shaking——打包器得把整棵导出图都分析一遍；③ 制造循环依赖。规矩是 barrel 只在包的公开入口放一层，内部的 `index.ts` 不要层层套。

`import type` / `export type` 必须写，是因为类型在运行时不存在。`isolatedModules`（TS 3.8）下逐文件转译、重导出类型必须显式标注（否则 TS1205）；`verbatimModuleSyntax`（TS 5.0）下导入导出原样保留，`import { Account }` 会被原样输出成运行时导入，而 `Account` 是个类型，运行时就会报「导出不存在」。内联修饰符 `type Account` 是日常最顺手的写法。

推导：一个导入只在类型位置用到就写 `type`，值和类型都要用才写普通 import。回指：10.3、10.4。

</details>

**T9**：`packages/core/package.json` 里 `main`、`module`、`types`、`exports` 四个字段各给谁用？`exports` 的条件顺序有哪两条铁律，`types` 不放最前会出什么事？

<details>
<summary>答案</summary>

`main` 给 Node 的 `require`，`module` **只给打包器**（Node 根本不认这个字段），`types` 给 TypeScript，`exports` 按条件分发，并且兼任一份封装清单——没列出的子路径一律禁止访问。

两条铁律：**`types` 永远放最前，`default` 永远放最后**，因为条件按书写顺序逐个比对、第一个命中即生效。`types` 不放最前，TypeScript 可能先命中 `import` 条件拿到一份 `.mjs`，类型就断了。

推导：入口字段各司其职，`exports` 用「顺序即优先级」表达分发。回指：10.6、10.7。

</details>

**T10**：一个 ESM 项目（`package.json` 写了 `"type": "module"`），产物直接跑在 Node 20 上。`module` 与 `moduleResolution` 该怎么配？配成 `"module": "ESNext"` + `"moduleResolution": "NodeNext"` 会报什么？另外，`paths` 配的别名为什么运行时还得在打包器里再配一遍？

<details>
<summary>答案</summary>

配 `"NodeNext"` + `"NodeNext"`。`NodeNext` 下 TS 和 Node 用同一套办法判断一个文件是 ESM 还是 CJS（都看 `package.json`），两边永远一致；配成 `ESNext` + `NodeNext` 会报 **TS5110**——`module` 与 `moduleResolution` 必须配对。

走打包器（Vite / webpack / esbuild）时才配 `"ESNext"` + `"bundler"`（需 TS 5.0+），那时产物不由 Node 直接跑。

`paths` **只管类型解析**，运行时模块解析根本不认它，所以别名要在打包器里再配一遍（Vite 的 `resolve.alias` 之类）。忘了配就是「类型检查全绿、一跑就找不到模块」。

推导：TS 检查代码的方式必须和 Node 运行代码的方式一致，否则「检查全绿、一跑就崩」。回指：11.4、11.8。

</details>

**T11**：`packages/cli` 要引用 `packages/core` 的类型。写了 `references` 之后，类型是从哪来的？被引用方必须配哪三件套？普通 `tsc` 和 `tsc -b` 的区别是什么，`tsc -b` 能和 `--noEmit` 同时用吗？跨包引用该写包名，还是用 `paths` 指回源码？

<details>
<summary>答案</summary>

`references` 的作用是**换类型来源**：跨包时不再解析被引用项目的源码，改读它产出的 `.d.ts`，检查成本只跟本次改动相关。

被引用方的三件套是 `composite: true` + `rootDir: "./src"` + `outDir: "./dist"`。`composite` 有三条硬性后果：`declaration` 强制为真、`rootDir` 与 `outDir` 必须显式设置、必定生成 `.tsbuildinfo`；composite 项目还必须用 `include` 或 `files` 列全文件，否则报 TS6307。

普通 `tsc` **完全忽略** `references`，只有 `tsc -b` 才按拓扑序构建并读产物；`tsc -b` 与 `--noEmit` 不能同时用（TS6310）。

跨包引用写包名（靠 npm workspaces 软链），别用 `paths` 指回源码——一改回源码，references 带来的收益全部作废。

推导：项目引用是「用产物换类型来源」，一次换掉解析成本与构建顺序两个问题。回指：12.1、12.2、12.3、12.5。

</details>

### 四、兼容性与类型体操（覆盖第十三、十四、十五章）

**T12**：下面这段代码里，`const a` 编译得过吗？把方法抽成独立函数类型的 `const fn` 呢？为什么同一个 `handle` 写成方法语法和函数类型属性，结果不同？

```ts
interface Account { balance: number }
interface OwnedAccount { ownerName: string; balance: number }
declare const om: { handle(a: OwnedAccount): void };
declare const op: { handle: (a: OwnedAccount) => void };
const a: { handle(a: Account): void } = om;   // 方法 → 方法
const fn: (a: Account) => void = om.handle;  // 方法 → 独立函数类型
```

<details>
<summary>答案</summary>

`const a` **过**：`handle(a: Account): void` → `handle(a: OwnedAccount): void` 是方法对方法，比较时保持**双变**（历史兼容区），宽窄都能赋值。`const fn` **不过**：方法一旦被提取成独立函数类型，就不再享受双变豁免（豁免挂在「这是一个方法声明」这个身份上），改成按**逆变**检查——目标参数 `Account` 必须能赋给源参数 `OwnedAccount`，不能，所以报错。

方法与函数类型属性的区别在 strict 下才有：方法语法是历史兼容区，函数类型属性与回调才是严格区。你新写的业务代码基本都在后者里，享受严格检查。

逆变的实际后果：把 Bob 的账户（没有 `ownerName`）丢给只肯处理 `OwnedAccount` 的函数，运行时 `ownerName` 就是 `undefined`。

推导：返回值协变、参数逆变——参数位置反过来比，因为函数没法凭空造出缺的参数。回指：13.3、13.4。

</details>

**T13**：从第十三章起，账本的金额从 `number` 升级为 `Cents = number & { readonly __brand: "Cents" }`。为什么 `balance: 12800` 会直接报错？品牌值从哪来，`as` 断言允许出现在哪，「金额不能为负」这条校验该写在哪？品牌在运行时还在吗？

<details>
<summary>答案</summary>

报错是因为 `Cents` 是 `number` 与「带 `__brand` 字段」两个类型的交叉，普通 `number` 缺少 `__brand` 属性，不兼容（TS2322）。这正是品牌的意义：让「分」和「元」、让 `AccountId` 和 `UserId` 互相乱传这件事在编译期就过不去。

品牌值必须由**收口函数**造：`function cents(value: number): Cents { return value as Cents; }`。`as` 断言只允许出现在收口函数内部，业务代码里出现 `as Cents` 就说明有人绕过了类型系统。校验逻辑（非负、上限）写在收口函数里——它是唯一入口。

品牌**纯编译期**：`__brand` 字段在运行时并不存在，`cents(12800)` 的运行时值就是个普通数字，`typeof` 还是 `"number"`，所以品牌不能用来做运行时判断。

推导：品牌给原始类型加回名义色彩，代价是必须配一个唯一收口函数。回指：13.6。

</details>

**T14**：`type ToArray<T> = T extends any ? T[] : never;` 代入 `ToArray<string | number>` 得到什么，为什么不是 `(string | number)[]`？把 `T` 改成 `[T] extends [any]` 呢？另外 `type CurrencyOf<S extends string> = S extends \`amount-${infer C}\` ? C : never;` 对 `"amount-CNY"` 给出什么？

<details>
<summary>答案</summary>

`ToArray<string | number>` 得到 `string[] | number[]`。原因：条件类型作用在**裸类型参数**上会**分发**——联合的每个成员被单独代入判断，`string` 出一条 `string[]`、`number` 出一条 `number[]`，再合成一个联合。改成 `[T] extends [any]` 就套上了元组外壳，条件类型看到的是整个联合而非单个成员，于是整体判断，得到 `(string | number)[]`。

`CurrencyOf<"amount-CNY">` 得到 `"CNY"`——`infer` 在模板字面量里把固定套路中变化的部分抓了出来。

顺带一条容易忘的规则：`never` 在分发中会消失，所以 `ToArray<never>` 是 `never` 而不是 `never[]`；`Exclude` 与 `Extract` 正是靠分发实现的。

推导：分发是特性不是 bug——它让「按成员分别处理」这类工具类型成立。回指：14.3、14.4、14.5。

</details>

**T15**：`@ts-expect-error` 和 `@ts-ignore` 的行为差别是什么（各自在什么情况下会自己报错）？`catch (e)` 里的 `e` 是什么类型，怎么安全取字段？「校验配置但保留字面量类型」该用哪个操作符？读到 TS2339 `Property 'x' does not exist on type 'Y'` 时的第一步查什么？

<details>
<summary>答案</summary>

`@ts-expect-error` 的语义是「下一行**必须**有一个错误」：哪天你把代码改对了、下一行不再报错，它自己会报 TS2578（未使用的指令），提醒你删掉。`@ts-ignore` 永远沉默，错误被修好后注释会永远留在那里，顺便把那一行后来新出现的问题也一起盖住。默认用 `@ts-expect-error`。

`catch (e)` 在 strict 下是 `unknown`（`useUnknownInCatchVariables` 随 `strict` 开启），必须先收窄再用：`instanceof Error`、判 `typeof`，或写一个自定义守卫。

「校验配置但保留字面量类型」用 `satisfies`（TS 4.9 引入）：它只做校验、不改变推断出来的类型，方向与 `as const` 正好相反。

TS2339 的第一步是**悬停看 `Y` 到底是什么**：是联合没收窄，还是字段名拼错了。标题只说「没这个属性」，得看被指控的那个类型长什么样。

推导：屏蔽指令是把错误变成债务，`@ts-expect-error` 至少能让「债务还清」这件事自己冒出来。回指：15.1、15.2、15.3。

</details>

### 五、综合操作题（跨篇综合）

**T16**：`packages/cli` 要用第三方库 `legacy-ledger`（只有 JS，没有任何类型声明）。请给出完整方案：类型声明写在哪、用哪种 `declare` 写法、CLI 包的 tsconfig 要改哪几处、包清单里类型入口怎么写、`tsc -b` 的构建顺序是什么。

<details>
<summary>答案</summary>

- **声明写在哪**：一份 `.d.ts`（可以放 `packages/cli/src/legacy-ledger.d.ts`，也可以放仓库级的 `types/` 目录），跟着 CLI 包走。
- **哪种写法**：用 `declare module "legacy-ledger" { ... }` 这种**环境模块声明**，一条就能覆盖整包所有导出，不用逐个 `declare`。老系统金额是字符串就照实声明成 `string`，别偷偷改成 `number`——类型要描述边界的事实，不是美化它。
- **CLI 包要改哪几处**：`composite: true` + `rootDir`/`outDir`，`include` 必须把这份 `.d.ts` 列进去（composite 项目要用 `include` 或 `files` 列全文件，否则 TS6307），再加 `"references": [{ "path": "../core" }]`。
- **包清单的类型入口**：`@ledger/core` 的 `package.json` 里 `"types": "./dist/index.d.ts"`，`exports` 里把 `types` 条件放最前、`default` 放最后。
- **构建顺序**：根目录跑一次 `tsc -b`，按拓扑序先 `core`、再 `cli`、最后 `dashboard`；普通 `tsc` 忽略 `references`。跨包引用写包名，别用 `paths` 指回源码。

推导：第三方库没类型时的正确姿势是「在边界上补一份声明」，把不确定的部分集中到一个文件里，而不是在业务代码里到处 `as`。回指：10.5、10.8、12.2、12.3、12.5。

</details>

**T17**：设计账本的核心模型：① 流水用可辨识联合表达「收入 / 支出 / 待入账」三种状态；② 分页用泛型；③ 金额与 ID 用品牌类型。请写出核心类型，并说明三个取舍：可辨识联合还是可选属性、泛型还是写死、品牌还是直接用 `number`。

<details>
<summary>答案</summary>

```ts
type Cents = number & { readonly __brand: "Cents" };
type AccountId = string & { readonly __brand: "AccountId" };
type TransactionId = string & { readonly __brand: "TransactionId" };

type Transaction =
  | { kind: "income"; id: TransactionId; accountId: AccountId; amount: Cents; at: string }
  | { kind: "expense"; id: TransactionId; accountId: AccountId; amount: Cents; at: string }
  | { kind: "pending"; id: TransactionId; accountId: AccountId; amount: Cents; at: string; since: string };

interface Page<T> { items: T[]; total: number; page: number; size: number }
interface ApiResponse<T> { data: T; status: number; message: string }
```

三个取舍：**可辨识联合 vs 可选属性**——标签让「这个值是哪一支」变成一个能用 `switch` 完整覆盖的问题；可选属性版本里两个字段都可能不存在，身份是模糊的，编译器没法帮你判断，漏分支也不会报错。**泛型 vs 写死**——结构一样只是装的东西不同才用泛型，`Page<T>` 一份喂所有 `T`；写死每种元素一份，通用分页逻辑无法复用。**品牌 vs `number`**——`number` 让「分」和「元」、「账户 ID」和「用户 ID」互相乱传；品牌把它们隔开，代价是必须配唯一收口函数 `cents()` / `createAccountId()`，业务代码不许出现 `as`。

推导：三样工具解决三件事——身份（可辨识联合）、容器（泛型）、名义（品牌）；每加一份复杂度，都要能说出它换来了什么。回指：8.6、7.3、13.6。

</details>

**T18**：账本要从 `number` 迁到 `Cents`、要全面打开 `strict`，还得在三人团队里落地。请给出：① tsconfig 基线放哪、各包怎么继承；② CI 里的类型检查怎么配、放在哪一步；③ 老项目开 `strict` 的顺序；④ 迁到 `Cents` 会撞上哪几类报错、怎么排。

<details>
<summary>答案</summary>

- **基线只有一份**：根目录 `tsconfig.base.json`，每个包 `extends` 它，只写自己特有的部分（`composite`/`rootDir`/`outDir`/`references`）。改一次严格度，三个包同时生效——这正是共享配置的价值。
- **CI**：类型检查**单独成一步**（`"typecheck": "tsc --noEmit"`），跑在合并之前而不是发版之后；本地与 CI 必须跑同一条命令，报错信息才一致；`typescript` 版本锁在小版本（`~5.9.0`）。别把 typecheck 塞进 `build`，否则类型错误和打包错误混在一起。
- **开 strict 的顺序**：先开 `strict`（需要退路就先把 `strictNullChecks` 关掉）→ 再单独开 `strictNullChecks` → 补齐 strict 家族其余开关 → 最后追加 `noUncheckedIndexedAccess`、`exactOptionalPropertyTypes`。每一步配一次 CI 门禁。
- **迁到 `Cents` 会撞上的报错**：TS2322（`number` 不能赋给 `Cents`）——这是预期内的，全量替换成收口函数调用；TS2345（形参是 `Cents`、实参是 `number`）；开了 `noUncheckedIndexedAccess` 之后 TS18048 一类的下标越界；`catch` 里的 `unknown` 触发 TS2571。
- **排查顺序**：看编号 → 看主语 → 看差异 → 定落点 → 改一处就重跑，错误列表的长度就是进度条。

推导：迁移的本质是把「金额单位是分」这条约定从注释搬进类型，代价是一次性把散落各处的裸数字全部暴露出来。回指：11.5、15.1、16.2、16.3、16.4。

</details>

---

## 通过线

- **总分**：18 题答对 15 题。答对指结论对、理由对，说得出「为什么这条结论成立」；只写结论不给理由，按半题计。
- **第五组（T16–T18）三题必须全对**：这组每题都跨三个 Part，是全书能力的天花板。有一题讲不出方案骨架，说明知识还停在「知道有这个 API」，回到 [Part 2 自测](./part2-test.md)、[Part 3 自测](./part3-test.md)、[Part 4 自测](./part4-test.md) 重做。
- **第四组（T12–T15）至少对 3 题**：这组是 Part 4 的硬骨头，错得太多就把 [第十三章](./ch13.md) 与[第十四章](./ch14.md) 重读一遍。
- **没通过怎么办**：按每题答案里的「回指」小节回到对应章重读，重读后隔 1 天重做错题。同一题错两次以上，别往后硬刷——往前回退到[第三章](./ch03.md)的 `unknown` 和[第六章](./ch06.md)的联合，那是后面所有技巧的地基。

## 毕业后复习建议

[ch00](./ch00.md) 的心智模型只有一句话：**类型是编译期的约定，产物是运行时的普通 JavaScript**。三条复习路线按岗位选一条走，其余两条当参考。

**路线一 · 只做日常开发（业务代码为主）**：回看 [第三章](./ch03.md)（`unknown` 是外部数据的入口、字面量类型与推断规则）、[第四章](./ch04.md)（`interface` 与 `type` 的分工、索引签名 vs `Record`）、[第五章](./ch05.md)（返回值的显式与推断）、[第八章](./ch08.md)（可辨识联合与穷尽检查）、[第十五章](./ch15.md)（报错怎么读、怎么定位）。判断标准很简单：你写的类型，别人不翻文档就能看懂吗？

**路线二 · 要写库、写声明文件**：在路线一之上加 [第七章](./ch07.md)（泛型只在「输入输出之间有类型关系」时才值得用）、[第九章](./ch09.md)（类的两种类型、参数属性会留在产物里）、[第十章](./ch10.md)（`exports` 条件顺序、`declare` 的三种写法）、[第十三章](./ch13.md)（品牌类型与唯一收口）、[第十四章](./ch14.md)（体操只在「一处定义、多处复用」时才写）。这条路线的核心产物是别人不用读你的源码就能用对的 `.d.ts`。

**路线三 · 要带团队做工程规范**：在路线一、二之上加 [第十一章](./ch11.md)（五阶段流水线与 `strict` 家族开关）、[第十二章](./ch12.md)（`composite`、`references` 与 monorepo 骨架）、[第十六章](./ch16.md)（基线、CI 门禁、迁移顺序）。这条路线的额外功课是把每条工程约定写成「配置项 + 脚本 + CI 步骤」三件套，而不是写进组会纪要。

**三条路线共用的一条底线**：类型检查必须是 CI 的独立一步，跑在合并之前，本地与 CI 跑同一条命令。类型系统保证的是代码内部的约定，管不了外部世界的事实——类型不是枷锁，是护栏。

---
