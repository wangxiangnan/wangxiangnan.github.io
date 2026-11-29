# Part 4 自测

本卷覆盖 Part 4 的四章：类型兼容性与结构类型系统（第十三章）、类型体操入门（第十四章）、常见错误与调试技巧（第十五章）、最佳实践与总结（第十六章）。这四章管的是同一件事的收口——先弄清两个类型什么时候能互换（判题），再学会用类型造出新的类型（出题），然后练会怎么读报错、怎么定位问题（排错），最后把这一切固化成团队能执行的工程规范（落地）。玩法：闭卷——合上书从第 1 题做到最后，全部做完再逐题展开折叠区对答案；每题答案带一句推导与回指小节，答错的按回指重读对应小节，隔 1 天重做错题。

---

## 题目

**T1**：Java 里两个字段一模一样的类互不兼容，TypeScript 里同样的两个类却可以互相赋值。两种语言各自用的判断标准叫什么？TypeScript 这个选择的代价是什么，补法是什么？

<details>
<summary>答案</summary>

Java 用**名义类型系统**（Nominal Typing）：判断标准是类型叫什么名字，结构一样、名字不同就是两个类型。TypeScript 用**结构类型系统**（Structural Typing）：判断标准是字段与方法长什么样，「TypeScript 认形状，不认牌子」。

代价是「张冠李戴」拦不住：`UserId`、`AccountId`、`TransactionId` 底层都是 `string`，`findAccount` 的参数写成 `string` 时把用户 ID 传进去，编译期一声不吭。补法是**品牌类型**（Branded Type）——用交叉类型给原始类型加一个只存在于类型层的标签（见 T5）。

推导：结构类型换来了灵活性（改字段不用同步改声明），代价是语义边界要自己补。

回指：13.1。

</details>

**T2**：同一个多余字段，`const good: AccountSummary = acc;` 能过，`const bad: AccountSummary = { id: "acc-1", ownerId: "u-1", currency: "CNY" }` 却报 TS2353。为什么两处待遇不同？这条例外拦的是什么？「多出来无妨」本身又有什么不适用的情况？

<details>
<summary>答案</summary>

规则本身是**宽进严出**：源类型可以比目标多出字段（目标是一份需求清单，清单外的货多给无妨），但目标要求的必需属性一个都不能缺——所以 `Account` 能给 `AccountSummary` 用，反过来不行。

例外是**多余属性检查，只对对象字面量生效**（TS2353）。变量赋值不做这道检查，因为变量里的额外字段可能是有意为之，编译器无权替你删；而字面量是当场敲的，字段名笔误（`ownerId` 敲成 `ownerld`）最常发生在这儿，这道额外体检专门拦它。

「多出来无妨」还有两条边界：**可选属性与必需属性不兼容**（`balance?: number` 可能压根没有这个字段）；**`readonly` 属性不影响兼容性，但 `readonly` 数组不能赋给可变数组**——否则对方一个 `push` 就改到了你的原数组。

推导：宽进严出是类型规则，多余属性检查是字面量的额外体检，两者不冲突。

回指：13.2、13.2.1、13.2.2。

</details>

**T3**：`strict` 下 `let toAccount: (a: Account) => string = formatOwner;`（`formatOwner` 的参数是 `OwnedAccount`）报错，可接口里 `handle(a: OwnedAccount): void` 的方法却能赋给 `handle(a: Account): void` 的位置。两处分别按什么方向比较？`strictFunctionTypes` 管到哪、管不到哪？

<details>
<summary>答案</summary>

参数类型的比较方向与返回值相反：返回值是**协变**（源返回值须可赋给目标返回值），参数是**逆变**——目标参数必须能赋给源参数。`formatOwner` 只会处理 `OwnedAccount`，把它放进「承诺处理任何 `Account`」的位置，Bob 那种不带 `ownerName` 的账户丢进去，运行时 `a.ownerName` 就是 `undefined`，所以严格模式必须拦。

`strictFunctionTypes` 只作用于**函数类型位置**：被比较的两个签名都用**方法语法**声明时保持**双变**（宽窄都能赋值），这是历史兼容区——`Array<T>` 的 `push`、`concat` 这类方法天然要接受任意 `T`，若一律逆变会弄坏大量老代码。函数类型属性与独立函数类型是严格区，按逆变检查。

还有一个容易漏的细节：`om.handle` 一旦从接口上**提取成独立函数类型**，就不再享受双变豁免——豁免挂在「方法声明」这个身份上，不挂在「签名长得像方法」上。一句话记法：**方法签名是历史兼容区，函数类型属性与独立函数类型是严格区。**

推导：新写的业务代码基本都在函数类型属性和回调里，享受严格检查；方法签名保持宽松只为了兼容老代码。

回指：13.4、13.4.1、13.4.2。

</details>

**T4**：目标类型要两个参数，源函数只有一个，赋值能过；反过来目标只要一个、源要两个，就报错。为什么参数个数「源可少不可多」？返回值的方向和参数一样吗？

<details>
<summary>答案</summary>

理由一句话：**函数可以忽略多余的参数，但没法凭空造出一个缺的参数**。目标要两个参数，说明调用方会传两个进来，源函数只用第一个、忽略第二个，安全；反过来，目标只传一个，源函数却要两个，第二个参数就是 `undefined`，运行时才炸。

返回值走的是另一条方向（协变）：源函数的返回值必须能赋给目标要求的返回值——`() => number` 可以赋给 `() => number | string`，反过来不行。

推导：参数看「谁接得住传进来的值」，返回值看「谁给得出去」——两个方向正好相反。

回指：13.3。

</details>

**T5**：账本把金额从 `number` 升级为 `type Cents = number & { readonly __brand: "Cents" }` 之后，`balance: 12800` 直接报错。品牌值从哪来？`as` 断言允许出现在哪？`Cents` 在运行时是什么？这个机制为什么不能滥用？

<details>
<summary>答案</summary>

品牌值从**收口函数**来：`function cents(value: number): Cents { return value as Cents; }`。收口原则三条：一类品牌一个收口函数，收口集中在专门的地方方便审计；`as` 断言**只允许出现在收口函数内部**，业务代码里出现 `as Cents` 就说明有人在绕过类型系统；所有品牌值都从收口来，校验逻辑（金额不能为负）也写在这里。

`Cents` 是**纯编译期**的东西：`__brand` 字段运行时并不存在，`cents(12800)` 的返回值就是一个普通数字，`typeof` 它还是 `"number"`——所以品牌不能用来做运行时判断，类型信息编译之后全部擦除。同时品牌是单向的：普通值不能变品牌（不经过收口），品牌值能当普通值用（`__brand` 只是多出来的字段，符合宽进严出）。

不要滥用：只给「底层类型相同、语义不同」的值加品牌（ID 之间、金额单位之间），每个类型都加品牌会让代码没法看。

推导：品牌是在结构类型的自由之上按回来的一颗刹车，刹车踩在哪由收口函数说了算。

回指：13.6、13.6.1、13.6.2。

</details>

**T6**：`type AccountPatch = Partial<Account>` 之后，`patch.currency` 的类型是什么？映射类型 `[K in keyof T]` 是怎么工作的？`Readonly<Required<T>>` 和 `Required<Readonly<T>>` 有什么区别？想去掉修饰符怎么写？

<details>
<summary>答案</summary>

`patch.currency` 仍然是 `"CNY" | "USD"`。映射类型的三个零件：`keyof T` 取出键名集合，`in` 表示「集合里的每个键都拿来用一遍」，`T[K]` 取该键对应的值类型——`Partial` 的全部内容就是 `{ [K in keyof T]?: T[K] }`，值类型原样保留，只是加了个可选标记。

映射会**继承原类型的 `readonly` 和 `?`**：`Required<Readonly<T>>` 仍然只读，因为 `Required` 只摘 `?` 不碰 `readonly`；`Readonly<Required<T>>` 则是只读且必填。想去掉要写减号：`-?` 去 `?`（`Required`），`-readonly` 去 `readonly`（`Mutable`）。改键用 `Pick`（键集合换成指定的键），改值用 `T[K]`。

推导：映射是「逐键改写」，修饰符的加减是这台机器的旋钮，`+`/-` 控制的是继承来的那部分。

回指：14.1。

</details>

**T7**：`Omit` 为什么不长成「删键循环」？它的内部实现是一条什么公式？选工具类型时按什么分三路？

<details>
<summary>答案</summary>

公式是 `type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>`——「先剔掉再挑」：先用 `Exclude` 从全部键里剔掉不要的，再用 `Pick` 把剩下的键挑出来。`K extends keyof T` 这层泛型约束保证你传的键真实存在，把 `"amout"` 拼错一个字母当场报错，不会等到运行时。

选型按「你想改什么」分三路：**改对象的字段**——`Partial`、`Required`、`Readonly`、`Pick`、`Omit`，全是映射类型；**改联合的成员**——`Exclude`、`Extract`、`NonNullable`，作用在联合上不是对象上；**看函数的签名**——`ReturnType`、`Parameters`，把函数类型拆成返回值和参数元组。用之前先问一句「我要的是哪一种变换」，选错的代价是写出比 `Omit` 长三倍的类型。

推导：内置工具类型不是语言特性，就是映射类型与条件类型那两条模板的封装，认得模板就认得全部。

回指：14.2。

</details>

**T8**：`type ToArray<T> = T extends any ? T[] : never`，`ToArray<"CNY" | "USD">` 和套上元组的 `[T] extends [any]` 版本结果分别是什么？`ToArray<never>` 呢？`Exclude` 靠什么机制实现？

<details>
<summary>答案</summary>

裸类型参数会**分发**：联合的每个成员被分别代入、各判一次，结果是 `("CNY"[]) | ("USD"[])`。套上元组就不分发——元组里的 `T` 不是裸类型参数，联合整体判定一次，结果是 `("CNY" | "USD"[])`——即一个 `(CNY | USD)[]` 数组。

`ToArray<never>` 是 `never` 而不是 `never[]`：`never` 是「没有成员」的联合，让它分发等于没有任何成员可代入。附带规律：一个联合里只要有一项算出 `never`，整个联合就塌成 `never`。

`Exclude<T, U> = T extends U ? never : T` 正是靠分发实现的：联合逐个成员过条件，匹配上的变 `never` 塌掉，剩下的就是答案；`Extract` 反过来，匹配上的留、匹配不上的变 `never`。判断标准：**逐个处理联合的成员用裸参数，整体判断联合就套元组**。

推导：分发不是 bug 是特性——它在 `Exclude` 里是优点，在自己写业务类型时可能是陷阱。

回指：14.3、14.3.1、14.3.2、14.3.3。

</details>

**T9**：`type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never` 这行里 `infer` 在干什么？它允许写在哪些位置？`Parameters` 的原理是什么？`MyParameters<typeof sumByCurrency>[1]` 拿到什么？

<details>
<summary>答案</summary>

`infer` 的作用是：当左边的模式匹配成功时，把某个位置上的**实际类型**捕获到一个新的类型变量里。左边 `(...args: any[]) => infer R` 描述「一个接受任意参数的函数」的形状，返回值位置留了个坑，`infer R` 在坑上声明「这里捕获一个类型，叫 R」；`T` 不是函数就给 `never`。

它**只能出现在条件类型的 `extends` 左边**，不能在普通函数外面自己声明类型变量。捕获到的东西可以继续参与分发和递归——内置的 `ReturnType`、`Parameters`、`Awaited`（TS 4.5 引入，把 `Promise<Transaction>` 拆成 `Transaction`）、元组头尾拆分都是它的产物。

`Parameters` 的原理一样，只是捕获位置从返回值换成参数列表：`T extends (...args: infer P) => any ? P : never`，`MyParameters<typeof sumByCurrency>` 得到 `[Account[], Currency]`，取 `[1]` 就是 `Currency`。价值在最后一行：函数签名改了，调用点的参数类型自动跟着变，不用手抄。

推导：`infer` 把「从类型里问出信息」变成了类型层的公式，签名是唯一的真相来源。

回指：14.4。

</details>

**T10**：`type Getters<T> = { [K in keyof T as `get${Capitalize<K & string>}`]: () => T[K] }` 把 `Account` 变成了四个 getter。这里的 `as` 和 `K & string` 各干什么？模板字面量类型还能配合 `infer` 做什么？

<details>
<summary>答案</summary>

`as` 子句（TS 4.1 与模板字面量类型同期引入）在映射类型里**重命名键**：键名 `K` 过一遍 `` `get${Capitalize<...>}` `` 拼出新名字，所以 `id` 变成 `getId`、`balance` 变成 `getBalance`，值类型 `T[K]` 原样接上。`K & string` 这一步别省：`keyof T` 的结果可能含 `number` 与 `symbol`，而 `Capitalize` 只认字符串，不收窄就会报错。

模板字面量类型把字符串拼接搬到类型层，模板里的联合会被展开（`` `amount-${"CNY" | "USD"}` `` 得到两个字面量）；配合 `infer` 还能**从字符串里反解类型**：`S extends `amount-${infer C}` ? C : never` 能从 `"amount-CNY"` 反解出 `"CNY"`。适合约束「字符串有固定套路」的场景——事件名、路由路径、查询串键，调用方拼错前缀就是编译错误。

推导：键名也是数据，`as` 改它、`infer` 读它——模板字面量让字符串在类型层变成了可计算的东西。

回指：14.5、14.5.1、14.5.2。

</details>

**T11**：递归 `DeepReadonly` 最常见的写法是 `T[K] extends object ? NaiveDeepReadonly<T[K]> : T[K]`。这个写法踩了哪两个坑？正确版本先分开处理哪几类？`readonly` 能挡住运行时修改吗？品牌化的 `Cents` 会被递归改坏吗？

<details>
<summary>答案</summary>

两个坑都源于「数组、函数也是 `object`」：坑一，数组被映射成普通对象 `{ [n: number]: ... }`，`push`、`map` 凭空消失，类型反而不对；坑二，函数被当成普通对象映射，函数类型被抹平。正确版本先分四层：**原始类型**直接返回；**函数**原样返回；**数组**递归处理元素后保持 `readonly U[]`；剩下的**对象**才递归加 `readonly`。

`readonly` 只在编译期存在，运行时那份数组照样能被 `push`，真不可变还要 `Object.freeze`——类型系统保证的是代码内部的约定，不是运行时的物理封印。

品牌化的 `Cents` 不会被改坏：`number & { __brand }` 会命中 `Primitive` 分支（它是 `number` 的交叉类型），原样穿过递归。

推导：递归类型的难点不在递归，在「把不该递归的东西先挡住」。

回指：14.6。

</details>

**T12**：报错 `TS2339: Property 'value' does not exist on type 'Result'`，第二行还有 `Property 'value' does not exist on type '{ kind: "ok"; ... }'`。排查一条报错的固定顺序是哪五步？为什么「标题给结论、下面几行给证据」？

<details>
<summary>答案</summary>

固定五步：**① 先看编号**——TS2322、TS2339、TS2345 指向的问题完全不同，编号决定看哪一列；**② 再看主语**——标题里有两三个类型，先确定左边那个期望的类型是什么；**③ 再看差异**——标题下面的 `Property 'x' is missing` / `does not exist` 才是真正的线索；**④ 再定落点**——行号加列号，确认那一行主语的类型；**⑤ 改一处就重跑**——一次只改一个类型，错误列表的长度就是进度条。

这条报错的第二行是关键证据：它告诉你 `value` 只存在于联合的一个成员上，真实原因是**联合没收窄**，修法是用可辨识联合的标签先 `if (result.kind === "ok")` 收窄，而不是加断言。绝大多数人只盯着标题「不兼容」，得出「报错看不明白」的结论，其实只是少读了三行。另外报错指向的列号是「哪里用了」，真正要改的常常是类型定义或调用方。

推导：报错文本是编译器给出的证据，顺序不对就会在几百行里兜圈子。

回指：15.1、15.4、15.5.2。

</details>

**T13**：`@ts-ignore` 和 `@ts-expect-error` 的语义差在哪？错误修好之后各自会发生什么？`const config = {...} satisfies LedgerConfig` 和 `const config: LedgerConfig = {...` 的区别是什么？

<details>
<summary>答案</summary>

`@ts-expect-error` 的语义是「**下一行必须有一个错误**」：哪天代码改对了、下一行不再报错，这条注释自己就会变成错误（TS2578 `Unused '@ts-expect-error' directive`），提醒你删掉它。`@ts-ignore` 的语义是「下一行别管」，永远沉默——错误被修好后注释永远留在代码里，还会把那一行后来新出现的问题一起盖住。结论：**默认用 `@ts-expect-error`，别用 `@ts-ignore`**；且每条屏蔽都要写清原因和删除计划。

`satisfies`（TS 4.9 引入）解决「既要做检查，又不想丢掉字面量类型」：用 `:` 注解时 `config.currency` 被拓宽成 `"CNY" | "USD"`；用 `satisfies` 时它保留字面量 `"CNY"`，同时整个对象确实按 `LedgerConfig` 检查过。一句话记忆：**`:` 是「我保证它是这个类型」，`satisfies` 是「它必须满足这个类型，但具体值我要留着」**。配置对象、路由表、常量表用它。

推导：一个管「错误消失时记得收尾」，一个管「检查通过但别动我的字面量」——工具的语义就是它的用法。

回指：15.2、15.3.3。

</details>

**T14**：老项目几千个文件的账本要开 `strict: true`，一次性打开会拿到上千条错误。正确的迁移顺序是什么？类型检查应该放在 CI 里的什么位置？`tsconfig` 基线的组织原则是什么？

<details>
<summary>答案</summary>

迁移按六步走，每一步单独提交一次：**① 先开 `strict` 但关掉 `strictNullChecks`**（抓隐式 `any`、参数不兼容、成员未初始化，代价最小）；**② 再单独开 `strictNullChecks`**（成本最高的一步，按「叶子模块 → 核心模块」顺序改）；**③ 补齐 strict 家族剩下的开关**；**④ 全部改完后把 `strictNullChecks` 交回 `strict` 管**；**⑤ 追加 `noUncheckedIndexedAccess` 与 `exactOptionalPropertyTypes`**（不属于 strict 家族，最后单独推进）；**⑥ 每步配一个 CI 门禁**。配套度量：动手前先跑一次 `tsc --noEmit` 记下错误总数当基线，错误总数就是进度条。

CI 的位置：`tsc --noEmit` 单独成一步、**跑在合并之前**，不要塞进 `build`（构建慢、类型错误和打包错误混在一起）；本地与 CI 跑同一条命令，报错信息才一致；TypeScript 版本锁在小版本（`~5.9.0`），配置也锁在仓库里。基线组织原则：**全项目只有一份基线，各包用 `extends` 继承它**，继承的是基线文件而不是某个包的配置（避免循环）。

推导：一个人写 TypeScript 靠自觉，十个人写 TypeScript 靠默认配置、CI 门禁和写进文档的约定——类型检查只有一条命令，但它必须同时出现在编辑器、CI、构建三个地方。

回指：16.2、16.3、16.4.1。

</details>

---

## 下一站

Part 4 走完，全书收束：结构类型系统的判题规则（宽进严出、逆变、双变豁免）让你知道什么能互换，品牌类型在自由之上按回语义边界；映射类型与条件类型让你能把「想要的类型」算出来，`infer` 把签名变成唯一的真相来源；排错的五步顺序让报错从「看不明白」变成「三分钟定位」；最后一份 tsconfig 基线、一条 CI 门禁和一条迁移路线，把十六章的结论固定成团队能执行的规范。正文到此结束，最后一卷不再考「某个语法你记不记得」，而是考「你能不能把类型、模块、配置这三样东西拼起来用对」——去完成[全书毕业测试](./final-test.md)。

---
