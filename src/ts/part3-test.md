# Part 3 自测

本卷覆盖 Part 3 的四章：类与面向对象（第九章）、模块系统与声明文件（第十章）、tsconfig.json 完全指南（第十一章）、项目引用与 Monorepo 工程实践（第十二章）。这四章管的是同一件事——把前面写好的类型变成一个能编译、能构建、能被别的包引用的工程：类给数据配上行为，模块给文件配上出口，tsconfig 给编译器配上开关，项目引用给多个包配上依赖方向。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题展开折叠区对答案；每题答案带一句推导与回指小节，答错的按回指重读对应小节，隔 1 天重做错题。

---

## 题目

**T1**：`tsconfig.json` 里配了 `"paths": { "@core/*": ["./packages/core/src/*"] }`，`import { formatDate } from "@core/utils/date"` 类型检查一路绿灯。用 Vite 打包后运行却报 `Cannot find module`。`paths` 管的是哪一半？该怎么修？

<details>
<summary>答案</summary>

`paths` 只管**类型解析**这一半：它让 TypeScript 在检查阶段能找到 `@core/utils/date` 对应的源文件，却完全不改变运行时的模块查找。运行时 Node 与 Vite 找的是真实路径，`@core/utils/date` 不是磁盘上真实存在的目录，于是打包后必然找不到模块。

修法是**在打包器那边再配一遍同样的映射**：Vite 用 `resolve.alias`，webpack 用 `resolve.alias`，或直接挂一个读 `tsconfig` 的插件（如 `vite-tsconfig-paths`）。两边的映射必须完全一致，否则就是「类型检查全绿、运行时崩溃」这一类最难查的问题。顺带两条：`baseUrl` 已弃用、后续版本会移除，新项目不要写；TS 4.1 起 `paths` 不再必须搭配 `baseUrl`。

推导：凡是只在编译期生效的选项，打包器都得自己再实现一遍——配置没有「一份就够」的魔法。

回指：11.4。

</details>

**T2**：`class Account { private balance = 12800 }`，写 `acc.balance = 1` 时 TypeScript 报错，编译出来的 JavaScript 里却改得动。要在运行时也拦住外部篡改，该怎么写？它比 `private` 多出来的那项能力是什么？代价是什么？

<details>
<summary>答案</summary>

要用 `#private`（TypeScript 3.8 起支持，ES2022 标准语法）：`class Account { #balance = 12800; }`。`private`、`protected`、`readonly` 全是**纯编译期约束**，产物里就是普通属性，运行时随便改；`#balance` 会原样留在编译产物里，外部访问直接抛 `TypeError`。

它多出来的能力是**品牌检查**：`static isAccount(value: unknown): value is Account { return typeof value === "object" && value !== null && #balance in value; }`——私有槽位存不存在，本身就是「这个对象确实是我造的」的证据，比 `instanceof` 更严格，跨版本、跨 realm 的对象也认得出来。注意 `#balance in value` 只能写在能看见 `#balance` 的作用域里（类内部，静态方法中可以）。

代价是它不能被外部反射到，序列化时会被直接跳过；所以 `private` 表达「这是内部实现，别碰」已经够用，只有真要防住运行时篡改时才值得付这个代价。

推导：`private` 管的是「写代码的人手滑」，`#private` 管的是「运行时真的改不坏」，两者防的是不同的敌人。

回指：9.2。

</details>

**T3**：给 `packages/cli` 配好 `references: [{ "path": "../core" }]` 之后，跑 `npx tsc -p packages/cli` 会先编译 `packages/core` 吗？普通 `tsc` 与 `tsc -b` 在「跨包类型从哪来」这件事上分别怎么处理？

<details>
<summary>答案</summary>

**不会**。普通 `tsc` 完全忽略 `references`——它不构建任何被引用项目，也不按依赖顺序走，跨包类型仍旧沿 `import` 链去解析：经 workspace 软链解析到 core 的包清单时，拿到的是 core 声明的 `dist/index.d.ts` 入口，而这个入口必须已经构建过，否则撞上 TS6305（`Output file '...' has not been built from source file '...'`）。

只有 `tsc -b`（`--build`）才认 `references`：先按拓扑序构建 core，产出 `dist/*.js` 与 `dist/*.d.ts`，再让 cli 从这些产物里读类型；core 没变就整个跳过，靠 `.tsbuildinfo` 判断。另外 `tsc -b` 不能和 `--noEmit` 一起用（TS6310），因为 `--noEmit` 会连带作用到被引用项目，而它们必须产出 `.d.ts`。

推导：配置写得对、执行的命令不对，引用等于没配——`references` 是给 `--build` 看的开关。

回指：12.1、12.3。

</details>

**T4**：`package.json` 的 `exports` 里把 `"types"` 写在了 `"import"` 后面，Node 跑得好好的，TypeScript 却说找不到类型。`exports` 的条件是怎么匹配的？正确顺序是什么？为什么 `types` 放错位置会断掉类型？

<details>
<summary>答案</summary>

`exports` 里的每个键是一个**条件**，解析器按**书写顺序**逐个比对，**第一个命中的生效**。所以铁律是：`types` 永远放最前，`default` 永远放最后。

`types` 放错位置会断，是因为 TypeScript 也是按这个顺序匹配条件的：`types` 不在前面，它可能先命中 `import` 条件、拿到一份 `.mjs`——那是个运行时代码文件，里面没有类型信息，类型于是断了。而 Node 认的是 `import` 条件，所以运行时反而一切正常，这正是这类 bug 难查的原因。

还要记住 `exports` 同时是一份**封装清单**：没列出的子路径一律禁止访问，`import "ledger-core/src/internal"` 会直接报 `ERR_PACKAGE_PATH_NOT_EXPORTED`，哪怕那个文件真实存在。

推导：条件匹配是「顺序敏感」的，位置本身就是语义——这跟「谁认哪个字段」是同一件事的两面。

回指：10.7。

</details>

**T5**：`"module": "ESNext"` 配 `"moduleResolution": "NodeNext"`，编译会怎么样？报的是什么错？它的根因属于配置问题还是代码问题？

<details>
<summary>答案</summary>

编译直接被拦下，报 **TS5110**。`NodeNext` 的解析规则按「这个文件是 ESM 还是 CJS」分成两套，它必须配一个「判断文件类型的方式和 Node 完全一致」的 `module`——只有 `"NodeNext"` 满足，`"ESNext"` 不满足。

根因在配置，而且是**语义层面的冲突**，不是代码写错：`"ESNext"` 时 TypeScript 不看 `package.json`，直接假设所有文件都是 ESM；可 Node 不听 TypeScript 的，它看 `package.json` 的 `type` 字段。一个文件被两边判成不同格式，于是「检查全绿，一跑就崩」，崩溃点就在解析语法的那一瞬间。

结论一句话：TypeScript 检查代码的方式，必须和 Node 运行代码的方式完全一致。常见搭配是产物跑在 Node 上配 `NodeNext` + `NodeNext`，走打包器配 `ESNext` + `bundler`（需 TS 5.0+）。

推导：编译器的判断口径必须和运行时的判断口径同源，否则两套世界观的缝隙里全是「检查通过、线上崩」。

回指：11.8。

</details>

**T6**：`class Transaction { constructor(public readonly id: string, public readonly amount: number) {} }` 编译产物里留下了什么？和 `interface` 比，差别在哪？参数属性有哪两条硬规矩？

<details>
<summary>答案</summary>

产物里留下两句真实的赋值语句：`this.id = id;` 与 `this.amount = amount;`——它们是货真价实的 JavaScript 语句，会出现在 `packages/core/dist/transaction.js` 里。

这与「类型信息全部被擦除」的常识正好相反：`interface`、`type`、类型注解、泛型参数编译后一点痕迹都不留，**参数属性却会生成真实的赋值语句**（枚举与命名空间同理）。所以它们比 `interface`「重」——运行时体积和语义都会变。

两条硬规矩：**参数上必须带修饰符**（只写 `id: string` 只是普通参数，不会生成字段）；**不能用 `declare`、不能用 `abstract`**。此外它只在构造函数的参数列表上有效。

推导：参数属性是「类型层的简写」却「运行时的工作量」，写它之前先确认你确实想要一个真实属性。

回指：9.3.1、9.3.2。

</details>

**T7**：`packages/cli` 配了 `references`，`packages/core` 忘了开 `composite`，构建报 TS6306。`composite` 打开之后有哪三条硬性后果？还有哪条「容易漏」的要求，漏了报什么错？

<details>
<summary>答案</summary>

TS6306 是 `Referenced project '...' must have setting "composite": true`——引用方配了 `references`，被引用方没开 `composite`（或者 `composite` 写在了错误层级，它属于 `compilerOptions`，不是顶层）。

打开 `composite` 之后等于接受三条硬性后果：**① `declaration` 被强制为 `true` 且不可关闭**（关掉报 TS6304 `Composite projects may not disable declaration emit`）；**② `rootDir` 与 `outDir` 必须显式设置**；**③ 必定生成 `.tsbuildinfo`**，默认放在 tsconfig 旁边。

容易漏的那条：composite 项目里的**每个文件都必须被 `include` 或 `files` 列出来**，漏一个报 TS6307（`File is not listed within the file list of project`）。这就是 core 必须写 `"include": ["src"]`、不能靠默认值的原因。

推导：`composite` 不是「打开就完事」的开关，它是「我可以被别人引用」这份承诺的全部代价清单。

回指：12.2。

</details>

**T8**：入口文件里写 `export * from "./account.js"; export * from "./transaction.js";`，而这两个模块都导出了一个 `describe`。会发生什么？`export *` 会把默认导出也带出去吗？barrel 文件该怎么用？

<details>
<summary>答案</summary>

同名成员会变成**歧义**：TypeScript 报 TS2308（`Module ... has already exported a member named 'describe'`），运行时这个名字会直接从命名空间里消失。解法是显式重导出定夺：`export { describe } from "./account.js";`。

`export *` **不导出 `default`**。想把某个模块的默认导出放进 barrel，必须显式写 `export { default as AccountService } from "./service.js";`。

barrel 的实践建议很直接：**只在包的公开入口放一层，包内部互相引用一律走深路径**。barrel 还有三个附带成本——把整个目录拖进依赖分析（拖累 tree-shaking，某个模块「import 就有副作用」就会被打进产物）、更容易撞上循环依赖、报错堆栈多出两层 barrel 帧。

推导：barrel 是给外部人看的橱窗，不是给内部用的捷径；内部走深路径，外部走橱窗。

回指：10.3。

</details>

**T9**：`strict: true` 是不是把所有严格项都开满了？`noUncheckedIndexedAccess` 在不在其中？打开它之后，账本第二页的 `page.items[0]` 类型变成什么？账本一共 12 条流水、每页 10 条，第二页里有几条？

<details>
<summary>答案</summary>

不是。`strict` 是**八个开关的总开关**：`strictNullChecks`、`noImplicitAny`、`strictFunctionTypes`、`strictBindCallApply`、`alwaysStrict`、`noImplicitThis`、`useUnknownInCatchVariables`、`strictPropertyInitialization`。这八个都可以在 `strict: true` 的前提下单独覆盖。

`noUncheckedIndexedAccess` **不在其中**，必须单独开。打开之后，`page.items[0]` 的类型从 `Transaction` 变成 `Transaction | undefined`——因为类型系统不知道这个数组有多长。第二页里有 2 条（12 − 10 = 2），所以 `items[9]` 在运行时确实不存在，这正是 `noUncheckedIndexedAccess` 要替你挡住的真实 bug。

处理方式就是老老实实判空：`if (!first) throw new Error("第二页没有流水");`，或者用返回类型本来就带 `undefined` 的 `items.at(0)`。

推导：strict 家族管的是「空值、隐式 any、参数协变」这类语言级风险，数组越界不在它的视野里，得单独开口子。

回指：11.5。

</details>

**T10**：产品线上的账户要「都能算余额，但算法各不相同」。该用 `implements` 还是抽象类？两者分别约束了什么？`implements` 检查的到底是实例还是类？

<details>
<summary>答案</summary>

一句话分工：**`implements` 是「我把这份清单全做齐了」的承诺；`abstract` 是「这几件事我先不做，谁继承我谁做」的邀请。**

`implements` 只做编译期结构检查，**产物里一行都没有**；少实现一个成员报 TS2420，编译器会逐条列出缺了哪个。它检查的是**实例的形状**——拿一个类去 `implements`，你拿到的只是一份结构检查，不会得到它的实现，也不会有 `super()` 可用。想继承实现就得用 `extends`。

抽象类则是「留了洞的基类」：一部分成员有实现，一部分声明成 `abstract`，逼着子类补上。抽象类**不能被 `new`**（TS2511），抽象成员在抽象类里只有签名，子类必须全部补齐，否则它自己也得声明成 `abstract`（TS2515）。

账本这个场景——共同字段与方法、余额算法各不相同——**用抽象类更合适**，因为要的是「继承同一份实现，只替换算法」。

推导：`implements` 约束的是「形状对不对」，`abstract` 约束的是「谁来接手」；要复用实现就得继承，要只校验形状就实现接口。

回指：9.5、9.6。

</details>

**T11**：`core` 和 `cli` 互相 `import`，编辑器不报错，单包类型检查也不报错，构建时却直接停下。为什么写代码时看不出来？依赖方向有哪几条规矩？

<details>
<summary>答案</summary>

因为写代码时每一侧的 `import` 单独看都合法：编辑器与单包类型检查只看得到当前文件这一侧的引用，跨包的循环要等两边的 `.d.ts` 互相依赖时才暴露，那时改架构的成本已经很高了。

`references` 构成一张**有向无环图**（DAG），规矩有四条：**引用是有向的**（A 引用 B，B 就不能引用 A）；**不许成环**（core → cli → dashboard → core 这种环，构建图里检测到就会停下报错）；**共享的东西下沉**（cli 与 dashboard 都要用的类型放 core，别让它们互相引用）；**层次越深越通用**（core 不该 import cli）。

成环为什么不行？因为 core 的 `.d.ts` 必须先于 cli 生成，而 cli 的 `.d.ts` 又必须先于 core——先有鸡还是先有蛋，tsc 排不出自洽的顺序。

推导：依赖方向要在画目录树的时候定下来，而不是等构建报错——编译器的报错永远晚于架构的错误。

回指：12.4。

</details>

**T12**：开了 `isolatedModules` 之后，入口文件里 `export { Account } from "./account.js"` 报 TS1205。为什么？`isolatedModules` 下类型重导出该怎么写？`verbatimModuleSyntax` 又多要求了什么？

<details>
<summary>答案</summary>

`isolatedModules`（TS 3.8 引入）下编译器**逐文件转译**，看不到跨文件的类型信息，于是无法判断 `Account` 到底是类型还是值，只能保守处理——类型重导出必须显式标注，写成 `export type { Account } from "./account.js";`，否则报 TS1205。

`verbatimModuleSyntax`（TS 5.0 引入）把要求又推进一步：导入导出语句**原样保留**在编译产物里。这时 `import { Account }` 会被原样输出成运行时的导入，而 `Account` 是个类型，运行时就会报「导出不存在」——所以凡是只在类型位置用到的导入，都必须写成 `import type`。

判据一句话：**一个导入只在类型位置用到，就写 `import type`；值和类型都要用（比如 `class` 既是值也是类型），就用普通 import 或内联修饰符 `import { describe, type Account } from "./account.js";`。**

推导：这两个开关都是在替「单文件转译器」兜底——它们不敢跨文件判断类型是值还是类型，就逼你把判断结果写在代码里。

回指：10.4。

</details>

**T13**：`let account: Account` 和 `let AccountClass: typeof Account` 分别指什么？同一个类名怎么在类型位置区分「实例」和「构造函数」？抽象类的构造函数类型怎么写？手上只有构造函数类型时，怎么拿回实例类型？

<details>
<summary>答案</summary>

同一个类名在 TypeScript 里指两样东西：`Account` 是**实例类型**（`new` 出来的那一个对象），`typeof Account` 是**构造函数类型**（类本身）。前者能读字段、调实例方法；后者能 `new` 出实例、访问静态成员（如 `typeof Account.version` 是 `"1.0.0"`）。

构造函数类型可以手写出来，这在工厂函数与依赖注入里很常见：

```ts
type AccountConstructor = new (id: string, ownerId: string, currency: "CNY" | "USD", balance: number) => Account;
```

抽象类没法 `new`，所以它的构造函数类型要写成 `abstract new`：`type AbstractFactory = abstract new (id: string) => Account;`。如果手上只有构造函数类型、想拿实例类型，用 `InstanceType`：`type AccountInstance = InstanceType<typeof Account>;`（等价于 `Account`）。

推导：写类型时先想清楚指的是哪一个——同一个名字在值位置和类型位置各自有默认含义，混淆时最省事的做法是显式写 `typeof`。

回指：9.8。

</details>

**T14**：monorepo 里三个包都 `extends` 同一份 `tsconfig.base.json`，其中一个包在自己的 tsconfig 里写了 `compilerOptions` 与 `include`。`extends` 的合并规则是什么？`compilerOptions` 与 `include` 的合并方式有什么不同？

<details>
<summary>答案</summary>

`extends` 的合并规则要记牢：**`compilerOptions` 是浅合并**——子配置里写了的字段覆盖父配置的同名字段，没写的保留；**`files`、`include`、`exclude` 是整体替换，不合并**。

也就是说，基线里写好的 `strict: true`、`verbatimModuleSyntax: true` 不会被子配置弄丢，但基线里那份 `include` 会被子配置整个顶掉。这正是「一份基线 + 各包只写自己特有部分」这套结构能成立的原因：改一次严格度，三个包同时生效；改编译范围，则必须每个包自己写清楚。

另外，继承的是**基线文件**而不是某个包的配置——继承某个包会形成循环依赖，这是「单一来源」最常见的翻车方式。

推导：`extends` 合并「选项」用覆盖，合并「清单」用替换——因为清单是集合语义，两份清单合起来会变成一个说不清的中间态。

回指：11.7。

</details>

---

## 下一站

Part 3 走完，你的账本不再是一堆文件，而是一个工程：`Account` 与 `Transaction` 有了类、有了可见性、有了可继承的实现；模块给出了明确的出口与类型入口，`exports` 把封装清单和条件分发管在了一起；`tsconfig.json` 从「哪些文件参与编译」一路管到「产物长什么样」；`packages/core`、`packages/cli`、`apps/dashboard` 三块靠 `composite` 与 `references` 按单向依赖排好队，`tsc -b` 一次就能把整张引用图建好。工程的地基打完了，接下来进 Part 4，把注意力从「代码怎么组织」转回「类型系统本身有多强、边界在哪里」：从[第十三章 类型兼容性与结构类型系统](./ch13.md)开始，一路读到[Part 4 自测](./part4-test.md)。

---
