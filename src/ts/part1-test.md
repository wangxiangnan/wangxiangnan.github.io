# Part 1 自测

本卷覆盖 Part 1 的三章：TypeScript 到底在解决什么问题（第一章）、环境搭建与第一个 TypeScript 程序（第二章）、基础类型系统（第三章）。这三章管的是同一件事的前半截——先把「编译期检查、运行期擦除」这个心智模型立起来，再把它变成你机器上真能跑起来的东西，最后认识类型的第一批基本形状。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题展开折叠区对答案；每题答案带一句推导与回指小节，答错的按回指重读对应小节，隔 1 天重做错题。

---

## 题目

**T1**：账本里写 `const account = { id: "acc-1", balance: 12800 };`，它的类型到底是什么？为什么 `const` 声明的对象还能写 `account.balance = 9999`？如果想让 `id` 保持 `"acc-1"` 这个字面量、不被拓宽，该怎么写？

<details>
<summary>答案</summary>

`account` 被推断成 `{ id: string; balance: number }`，**不是** `{ id: "acc-1"; balance: 12800 }`。`const` 冻结的是「变量绑定指向哪个对象」，不是「对象的属性能不能改」——属性照样走宽化规则，所以 `account.balance = 9999` 合法。字面量之所以能收成 `"CNY"`，靠的是「绑定永远不会变」这个事实；对象的属性仍可能被改，编译器不能替它收紧。

想保住字面量要用常量断言：

```ts
const account = { id: "acc-1", balance: 12800 } as const;
// { readonly id: "acc-1"; readonly balance: 12800 }
```

限制是 `as const` 只能写在字面量上，写在变量上是 TS1355。

推导：推断的宽窄取决于「这个东西会不会变」——绑定不会变才敢收窄，属性会变就只好放宽。回指：3.2（常量断言的完整规则见 4.3）。

</details>

**T2**：`const balance: number = 12800;` 编译出来的 `dist/index.js` 长什么样？运行时能不能知道这个值是「分」而不是「元」？`interface` 和 `enum` 在这一点上有区别吗？

<details>
<summary>答案</summary>

产物是：

```text
const balance = 12800;
```

`: number` 被**整段删除**。运行时没有任何类型痕迹——`console.log` 一个账户对象看到的是 `{ id: "acc-1", balance: 12800 }`，想知道「单位是分」只能靠约定，或者到第十三章给类型打品牌。`interface` 与 `type` 是纯类型层的东西，产物里一点痕迹不留；但 `enum`、`namespace`、构造函数参数属性是**例外**，编译器要为它们生成真实的运行时代码，所以它们比 `interface`「重」。

推导：TypeScript 的设计目标是「产物与手写 JavaScript 等价」，凡是只存在于类型层的东西都能整段删掉；需要运行时代码的语法则删不掉。回指：1.5、2.4。

</details>

**T3**：日常开发用 `tsx` 跑脚本，提交前用 `tsc --noEmit` 查类型——为什么不能只靠 `tsx`？Vite 能不能顺手把类型检查做了？

<details>
<summary>答案</summary>

`tsx` 基于 esbuild，**只转译、不做类型检查**：字段拼错、参数个数不对、少了分支，它照样放行，跑通了不代表类型没问题。Vite 开发期用 esbuild 转译、打包用 rollup，同样不做类型检查，类型检查必须拆成独立的一条 `tsc --noEmit`。所以正确的现代配置是「跑」和「查」分开两条命令：日常用 `dev`（tsx，快），提交前和 CI 里跑 `typecheck`（tsc --noEmit，准）。

推导：转译与类型检查是两件独立的事，拆开之后每条命令只管一件事，比指望一条命令又跑又查更可靠。回指：2.5。

</details>

**T4**：账本的金额为什么一律存「分」的整数，而不是直接存 `128.00` 元？真用 `number` 存元并累加几千笔会发生什么？流水号超过 `Number.MAX_SAFE_INTEGER` 又该怎么办？

<details>
<summary>答案</summary>

TypeScript 没有 `int`、`float`、`decimal`，只有 `number` 一个，对应 IEEE 754 双精度浮点，所以 `0.1 + 0.2 === 0.3` 在 TypeScript 里是 `false`。存元的时候整数金额本身没问题，一旦掺进小数运算（比例分摊、汇率折算），几千笔之后小数部分就开始漂；存「分」则中间一律不做小数运算，只有最后显示时才除以 100。整数安全上限是 `Number.MAX_SAFE_INTEGER`（2 的 53 次方减 1，也就是 9007199254740991），超过它 `number` 会丢精度，这时要么改用 `bigint`，要么存字符串另外配一个计算库。

推导：把「分」当整数存，是把浮点误差挡在业务逻辑之外——只在最外层做一次除法，误差就没有累积的机会。回指：3.1。

</details>

**T5**：`ledger/src/core/account.ts` 里写 `import { Account } from "./core";`，`npx tsc` 报 `error TS2307: Cannot find module './core' or its corresponding type declarations.`。原因是什么、怎么改？另外，接口返回的金额是字符串 `"12800"`，直接赋给 `balance: number` 会报什么错？

<details>
<summary>答案</summary>

TS2307 在 `module: "NodeNext"` 下的原因是：**相对导入必须带文件扩展名**。改成 `import { Account } from "./core.js";`，让编译期的 `.js` 指向源码里的 `core.ts`——这是 Node ESM 的规则，不是 TypeScript 特有的怪癖。金额那个报 `error TS2322: Type 'string' is not assignable to type 'number'`：期望 `number`、实际 `string`，差在类型上，只能显式转换（`Number(...)`），不能靠类型注解「转一下」糊弄过去。

推导：类型报错的排查顺序永远是先看「它期望什么」，再看「实际是什么」——两个都摆出来，根因通常就在两者的差里。回指：2.6。

</details>

**T6**：打开 `strictNullChecks` 之后，下面三段各会怎样？①`let name: string = null;` ②`account.note.length`，其中 `note` 是可选属性 ③`let nickname: string | null = null;`。为什么说「`string` 和 `string | null` 是两种不同的契约」？

<details>
<summary>答案</summary>

①报 TS2322，`string` 不再接受 `null`；要表达「允许为空」得显式写成 `string | null`。②报「Object is possibly 'undefined'」——可选属性的真实类型是 `T | undefined`，读之前必须先处理 undefined。③合法。

两种契约的区别在于承诺的内容不同：`string` 承诺「一定有个字符串」，`string | null` 承诺「可能没有」，对调用方的要求天差地别。老项目关掉 `strictNullChecks` 时，相当于在每个类型后面偷偷接上了 `| null | undefined`，于是 `name.length` 在编译期看着绝对安全、运行时照样崩——JavaScript 里那些 `Cannot read properties of null` 的崩溃，很大一部分是被这种默认行为放行的。

推导：凡「可能没有」的地方，读出来的类型都带上 `| undefined`；打开 strict 之后，这份承诺必须被写进类型里。回指：3.4。

</details>

**T7**：TypeScript 到底能不能拦住「接口把 `currency` 字段改名了」这种线上问题？如果不能，账本该拿接口返回的流水 JSON 怎么办？类型系统保证的到底是什么？

<details>
<summary>答案</summary>

**不能**。TypeScript 管的是「代码内部的约定」，管不了「外部世界的事实」：接口把 `currency` 改名、把 `amount` 从数字改成字符串，编译器一无所知，它只知道你声明的 `Transaction` 长什么样。正确做法是把接口返回的值先当 `unknown` 收着，然后自己做运行时校验（zod 一类工具，或者手写类型守卫，见第八章），校验通过再当成业务类型用。所以「TypeScript 不需要 zod」是个误解——两者管的不是同一件事。

推导：编译器只检查你写出来的代码，不检查别人发过来的字节；外部数据必须先过一道运行时校验这道门。回指：1.4。

</details>

**T8**：`type TxKind = "income" | "expense";` 的 `signOf` 函数在 `default` 分支里做穷尽检查。现在往 `TxKind` 里加了第三个成员 `"transfer"`，但忘了在 `switch` 里加 `case`。编译期会发生什么？为什么这样就能防住漏改？

<details>
<summary>答案</summary>

`default` 分支里那行 `const exhaustive: never = kind;` 立刻报 TS2322：`Type '"transfer"' is not assignable to type 'never'`。因为 `switch` 走完所有 `case` 之后，如果联合类型被覆盖完了，`kind` 在 `default` 分支里就被收窄成了 `never`，赋给 `never` 当然合法；一旦多出第三个成员没被覆盖，`default` 里的 `kind` 就是 `"transfer"`，赋值立刻失败。

价值在这里：它把「以后往联合类型里加成员时容易漏改的代码」变成了一条编译错误，而不是等到线上才发现少算了一类流水。

推导：穷尽检查的支点是「剩下的那个类型应该正好是 `never`」——只要还剩任何一个成员没被处理，赋值就会失败。回指：3.6.2。

</details>

**T9**：`npx tsc --init` 生成的那份 `tsconfig.json` 要不要逐条填？最小的一份该写哪几个选项？`"strict": true` 一个字具体开了哪几项？另外 `moduleResolution: "bundler"` 这个取值在什么版本的 TS 上才有？

<details>
<summary>答案</summary>

不用逐条填。`--init` 生成的是一份**带注释的默认模板**，绝大多数选项前面都带 `//`，作用是把编译器认识的所有选项列一遍给你看，而不是让你做填空题。最小的一份是这样：

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true,
    "outDir": "./dist"
  },
  "include": ["src"]
}
```

`strict` 是七个严格子开关的总开关：`noImplicitAny`、`strictNullChecks`、`strictFunctionTypes`、`strictBindCallApply`、`strictPropertyInitialization`、`noImplicitThis`、`useUnknownInCatchVariables`。`moduleResolution: "bundler"` 是 **TS 5.0** 才提供的取值，5.0 之前的编译器不认，会直接报选项参数无效。

推导：模板里的默认值不是「待填的作业」而是一份选项清单；先认少数几个、其余随用随查，比一上来背几十个选项高效得多。回指：2.2、2.2.2。

</details>

**T10**：`void`、`undefined`、`never` 这三个「没有返回值」的说法怎么区分？`function logMessage(m: string): void { return 42; }` 为什么报错？`const handler: () => void = () => 42;` 为什么合法？抛异常的函数该标什么返回类型？

<details>
<summary>答案</summary>

`void` 说「别关心返回值」，`undefined` 说「这个值就是 undefined」，`never` 说「压根不返回」。`void` 函数可以写裸 `return;`，但 `return 42` 报 TS2322（`number` 不能赋给 `void`）。反过来却成立：返回 `number` 的函数可以赋给 `void` 位置，因为调用方本来就不打算用那个值——这是 TypeScript 的一条特殊规则，写事件回调、传给第三方库当回调时经常救场。

抛异常的函数标 `never`：`function fail(message: string): never { throw new Error(message); }`。因为它永远不会正常返回，调用它的那一行类型就是 `never`，而 `never` 能赋给任何类型。

推导：`void` 与 `never` 的差别在「调用方能不能等到一个值」——`void` 等到了但不看，`never` 等不到。回指：3.5、3.6.1。

</details>

**T11**：`tsc`、`tsc --noEmit`、`tsc --watch` 三条命令分别做什么？类型检查和代码生成之间是什么关系？前端项目为什么普遍用 `tsc --noEmit`？

<details>
<summary>答案</summary>

`tsc` 两件都做——检查并产出 `dist/*.js`；`tsc --noEmit` 只做类型检查、不产出任何文件；`tsc --watch` 检查加增量产出，文件一保存就重新编译。两件事的关系是单向的：**先检查，通过了才生成**，类型不过就没有产物。前端项目几乎都用 `tsc --noEmit` 当类型门禁，是因为转译交给了 esbuild / swc（更快）、打包交给了 Vite，类型检查必须单独拎出来做——否则就会遇到「本地跑得好好的、CI 挂了」。

推导：把「检查」与「生成」拆成两条独立命令，是类型检查能进 CI 的前提——一条命令的成败永远说不清是哪一步失败的。回指：1.3。

</details>

**T12**：`const rows = [];` 之后往里 push 一条流水，TS 会推成什么类型、为什么？账本里 `const transactions = [{ id: "t-01", amount: 5200 }, { id: "t-02", amount: 3000 }]` 推出来是什么？函数参数与返回值是不是都要显式标注？

<details>
<summary>答案</summary>

`const rows = []` 没有任何元素可供推断，推成 `never[]`（`strict` 下还可能报隐式 `any`），正确写法是显式写出元素类型：`const rows: Transaction[] = [];`。数组元素的类型取「公共类型」，上面那两笔推成 `{ id: string; amount: number }[]`——对象的属性会宽化，`"t-01"` 变成 `string`，所以想保住字面量要么加 `as const`，要么显式标注 `Transaction[]`。

标注的规矩是：**能被外部看到的（导出的、参数、返回值）一定写，能在局部推断的别写**。`let count: number = 0` 是纯噪音，编译器一秒就推出来；`export function formatAmount(cents: number, unit: string): string` 是契约，注解就是契约的正文。

推导：推断的默认策略是「能宽就宽」，因为宽类型不会因为你以后赋了别的值而出错；把意图写窄是你自己的责任。回指：3.7、3.8。

</details>

**T13**：为什么 Ledger 要用 `npm i -D typescript` 局部安装，而不是全局装？如果同时维护一个锁在 TypeScript 4.9 的老服务，全局装会带来什么麻烦？另外，编辑器里的红线和 CI 结果对不上，常见原因是什么？

<details>
<summary>答案</summary>

局部安装让版本跟着项目走：版本写进 `package.json`，配合 `package-lock.json` 完全可复现，装卸都只是当前目录的普通读写。全局装只有「一个」版本——老服务锁在 4.9、新项目要用 5.9，你就只能反复全局重装；而且 CI 复现不了：同事的机器、CI 容器、生产构建机各自的全局版本可能不同，同一份代码三个环境编出三种结果；装起来还经常要提权（macOS 上要写系统目录，Linux 上可能要 `sudo`）。

编辑器与 CI 对不上，常见原因是 VS Code 默认调用的是**编辑器自带的 TypeScript**，而不是项目里的版本。打开命令面板执行 `TypeScript: Select TypeScript Version`，选 `Use Workspace Version`，编辑器才会用 `node_modules` 里的编译器报错。

推导：把编译器的版本变成项目文件的一部分，「谁装了什么」就不再是一个变量。回指：2.1.2、2.7。

</details>

---

## 下一站

Part 1 走完，你手里有了地基：知道 TypeScript 在编译期拦什么、运行期什么都不留；手上有能跑起来的 `ledger/` 骨架和一份最小 `tsconfig.json`；脑子里装着七种原始类型、`any` / `unknown` / `never` 三兄弟，以及「有注解听你的、没注解听编译器」的推断规矩。但这些还都是单块砖——你还没有一列流水、一对「金额加币种」、也没有能约束调用方的函数。接下来进 Part 2，把数据定型、把行为定型：从[第四章 数组、元组与对象类型](./ch04.md)开始，一路读到[Part 2 自测](./part2-test.md)。

---
