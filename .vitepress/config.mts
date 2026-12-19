// import { defineConfig } from 'vitepress'
import { withMermaid } from "vitepress-plugin-mermaid";

// https://vitepress.dev/reference/site-config
export default withMermaid({
  title: "My website",
  description: "A VitePress Site",
  vite: {
    build: {
      chunkSizeWarningLimit: 800,
    },
    server: {
      port: 4000,
    },
  },
  markdown: {
    lineNumbers: true,
    image: {
      lazyLoading: true,
    },
  },
  lastUpdated: true,
  themeConfig: {
    editLink: {
      pattern:
        "https://github.com/wangxiangnan/wangxiangnan.github.io/edit/main/src/:path",
      text: "编辑页面",
    },
    // https://vitepress.dev/reference/default-theme-config
    search: {
      provider: "local",
    },
    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2019-present Wang Xiangnan",
    },
    nav: [
      {
        text: "编程基础",
        items: [
          { text: "TypeScript", link: "/ts/ch00" },
          { text: "网络协议完全教程", link: "/network-protocol/ch00" },
          { text: "VPN 配置完全教程", link: "/vpn/ch00" },
          { text: "Linux命令行完全教程", link: "/linux-command/ch00" },
          { text: "软件架构完全教程", link: "/architecture/ch00" },
          { text: "Git与SSH完全教程", link: "/git-ssh/ch00" },
          { text: "OpenSSL完全教程", link: "/openssl/ch00" },
          { text: "用游戏学编程完全教程", link: "/coding-games/ch00" },
        ],
      },
      {
        text: "前端",
        items: [
          { text: "Flutter常用 Widget", link: "/flutter/flutter" },
          { text: "深入理解Flutter主题", link: "/flutter/flutter-theme" },
          { text: "React 完全教程", link: "/react/ch00" },
          { text: "Remotion 完全教程", link: "/remotion/ch00" },
          { text: "UI 设计规范完全教程", link: "/design-system/ch00" },
          {
            text: "移动端像素与viewport完全解析",
            link: "/pixels-viewport/ch00",
          },
          { text: "网页性能优化实战教程", link: "/optimization/" },
        ],
      },
      {
        text: "后端",
        items: [
          { text: "Go语言", link: "/golang/ch01" },
          { text: "Node.js 完全教程", link: "/nodejs/ch00" },
          { text: "Redis 完全教程", link: "/redis/ch00" },
          { text: "Mysql 完全教程", link: "/mysql/ch00" },
          { text: "Sqlite 完全教程", link: "/sqlite/ch01" },
          { text: "Rust编程语言教程", link: "/rust/ch01" },
          { text: "Python从入门到精通", link: "/python/ch00" },
        ],
      },
      {
        text: "AI",
        items: [{ text: "AI Agent 核心实战", link: "/agent/ch00" }],
      },
      {
        text: "电学",
        items: [
          { text: "万用表教程", link: "/multimeter/ch01" },
          { text: "家庭电路维修教程", link: "/electrician/ch01" },
          {
            text: "电气规范与识图教程",
            link: "/electrical-specifications/ch01",
          },
          {
            text: "弱电系统入门教程",
            link: "/lowvoltage-systems/ch01",
          },
          {
            text: "三相电与电机控制教程",
            link: "/threephase-power/ch01",
          },
        ],
      },
      {
        text: "工程化与工具",
        items: [
          { text: "ESLint", link: "/eslint/ch01" },
          { text: "monorepo 教程", link: "/monorepo/ch00" },
          { text: "GitHub Actions 教程", link: "/github-actions/ch01" },
          { text: "Docker 完全教程", link: "/docker/ch00" },
          { text: "FFmpeg 完全教程", link: "/ffmpeg/ch00" },
          { text: "Excel教程", link: "/excel/ch01" },
          { text: "PowerPoint教程", link: "/ppt/ch01" },
          { text: "Word教程", link: "/word/ch01" },
          { text: "视频剪辑教程", link: "/davinci/ch01" },
          { text: "VSCode教程", link: "/vscode/ch01" },
          { text: "Windows 清理完全手册", link: "/windows/cleanup" },
        ],
      },
      {
        text: "其他",
        items: [
          { text: "建议&思考", link: "/suggestion/ch01" },
          { text: "理财", link: "/financial/ch01" },
          { text: "向量", link: "/vector/ch00" },
          { text: "微信公众号", link: "/wechat-official-account/ch00" },
        ],
      },
    ],

    sidebar: {
      "/coding-games/": [
        {
          text: "用游戏学编程完全教程",
          items: [
            { text: "第0章 用游戏学编程全景", link: "/coding-games/ch00" },
            { text: "第一章 终端闯关：Bandit（上）", link: "/coding-games/ch01" },
            { text: "第二章 终端闯关：Bandit（下）", link: "/coding-games/ch02" },
            { text: "第三章 地牢爬行与一行命令", link: "/coding-games/ch03" },
            { text: "第四章 CSS 三部曲", link: "/coding-games/ch04" },
            { text: "第五章 正则解谜", link: "/coding-games/ch05" },
            { text: "第六章 SQL 破案与电梯调度", link: "/coding-games/ch06" },
            { text: "第七章 Zachtronics 三件套", link: "/coding-games/ch07" },
            { text: "第八章 Git 沙盘与 ML 拼图", link: "/coding-games/ch08" },
            { text: "第九章 CodinGame 与 Advent of Code", link: "/coding-games/ch09" },
            { text: "第十章 picoCTF 与安全闯关", link: "/coding-games/ch10" },
          ],
        },
      ],

      "/git-ssh/": [
        {
          text: "Git 与 SSH 完全教程",
          items: [
            { text: "第0章 Git 与 SSH 全景", link: "/git-ssh/ch00" },
            { text: "第一章 为什么需要版本控制", link: "/git-ssh/ch01" },
            { text: "第二章 Git 安装与三层配置", link: "/git-ssh/ch02" },
            {
              text: "第三章 三个区域：工作区、暂存区与版本库",
              link: "/git-ssh/ch03",
            },
            { text: "第四章 SSH：一条加密的远程通道", link: "/git-ssh/ch04" },
            { text: "第五章 公钥与私钥：不传秘密的认证", link: "/git-ssh/ch05" },
            { text: "第六章 known_hosts 与双向认证", link: "/git-ssh/ch06" },
            { text: "第七章 时光机：log、diff 与 reflog", link: "/git-ssh/ch07" },
            {
              text: "第八章 悔棋三件套：restore、reset、revert",
              link: "/git-ssh/ch08",
            },
            { text: "第九章 分支的本质是指针", link: "/git-ssh/ch09" },
            {
              text: "第十章 merge 与 rebase：分叉的两种结局",
              link: "/git-ssh/ch10",
            },
            { text: "第十一章 stash、tag 与 cherry-pick", link: "/git-ssh/ch11" },
            { text: "第十二章 .gitignore 与仓库卫生", link: "/git-ssh/ch12" },
            {
              text: "第十三章 ~/.ssh/config：别名与多账户",
              link: "/git-ssh/ch13",
            },
            {
              text: "第十四章 密钥管理：agent 与 passphrase",
              link: "/git-ssh/ch14",
            },
            { text: "第十五章 端口转发：-L、-R、-D", link: "/git-ssh/ch15" },
            { text: "第十六章 跳板机：ProxyJump", link: "/git-ssh/ch16" },
            {
              text: "第十七章 sshd 服务端：开放与加固",
              link: "/git-ssh/ch17",
            },
            {
              text: "第十八章 排错手册：Permission denied 的真相",
              link: "/git-ssh/ch18",
            },
            {
              text: "第十九章 git pull 时究竟发生了什么",
              link: "/git-ssh/ch19",
            },
            {
              text: "第二十章 GitHub：登记公钥到多人协作",
              link: "/git-ssh/ch20",
            },
            {
              text: "第二十一章 自建迷你 GitHub：裸仓库",
              link: "/git-ssh/ch21",
            },
            {
              text: "第二十二章 团队工作流与服务端钩子",
              link: "/git-ssh/ch22",
            },
            {
              text: "第二十三章 部署衔接：从 push 到上线",
              link: "/git-ssh/ch23",
            },
            {
              text: "第二十四章 安全复盘与综合排错",
              link: "/git-ssh/ch24",
            },
          ],
        },
      ],

      "/openssl/": [
        {
          text: "OpenSSL 完全教程",
          items: [
            { text: "第0章 OpenSSL 全景与心智模型", link: "/openssl/ch00" },
            { text: "第一章 OpenSSL 全景：三副面孔", link: "/openssl/ch01" },
            { text: "第二章 哈希与完整性", link: "/openssl/ch02" },
            { text: "第三章 对称加密：enc 与 AES", link: "/openssl/ch03" },
            { text: "第四章 随机数与口令", link: "/openssl/ch04" },
            { text: "第五章 非对称密钥与算法选型", link: "/openssl/ch05" },
            { text: "第六章 格式迷宫：PEM、DER 与 PKCS", link: "/openssl/ch06" },
            { text: "第七章 数字签名", link: "/openssl/ch07" },
            { text: "第八章 证书解剖", link: "/openssl/ch08" },
            { text: "第九章 CSR 与自签名证书", link: "/openssl/ch09" },
            { text: "第十章 自建 CA", link: "/openssl/ch10" },
            { text: "第十一章 证书链与 verify", link: "/openssl/ch11" },
            { text: "第十二章 s_client：TLS 现场勘察", link: "/openssl/ch12" },
            { text: "第十三章 HTTPS 上线", link: "/openssl/ch13" },
            { text: "第十四章 排错手册与安全复盘", link: "/openssl/ch14" },
          ],
        },
      ],

      // 当用户位于 `flutter` 目录时，会显示此侧边栏
      "/flutter/": [
        {
          text: "Flutter 常用 Widget 完全手册",
          items: [
            { text: "第一章：布局类", link: "/flutter/flutter-01" },
            { text: "第二章：滚动类", link: "/flutter/flutter-02" },
            { text: "第三章：交互类", link: "/flutter/flutter-03" },
            { text: "第四章：Material", link: "/flutter/flutter-04" },
            { text: "第五章：文本与样式类", link: "/flutter/flutter-05" },
            { text: "第六章：图片与图标", link: "/flutter/flutter-06" },
            { text: "第七章：动画类", link: "/flutter/flutter-07" },
            { text: "第八章：导航与路由", link: "/flutter/flutter-08" },
            { text: "第九章：对话框与浮层", link: "/flutter/flutter-09" },
            { text: "第十章：Cupertino (iOS)", link: "/flutter/flutter-10" },
            { text: "第十一章：异步与数据", link: "/flutter/flutter-11" },
            { text: "第十二章：工具与辅助", link: "/flutter/flutter-12" },
            {
              text: "第十三章：状态管理与InheritedWidget原理",
              link: "/flutter/flutter-13",
            },
            {
              text: "专题一：深入理解Flutter主题",
              link: "/flutter/flutter-theme",
            },
          ],
        },
      ],

      "/excel/": [
        {
          text: "Excel教程",
          items: [
            { text: "第一章：认识Excel", link: "/excel/ch01" },
            { text: "第二章：数据输入与格式化", link: "/excel/ch02" },
            { text: "第三章：公式入门", link: "/excel/ch03" },
            { text: "第四章：单元格引用", link: "/excel/ch04" },
            { text: "第五章：常用函数", link: "/excel/ch05" },
            { text: "第六章：数据整理", link: "/excel/ch06" },
            { text: "第七章：条件格式", link: "/excel/ch07" },
            { text: "第八章：图表制作", link: "/excel/ch08" },
            { text: "第九章：数据透视表", link: "/excel/ch09" },
            { text: "第十章：数据处理进阶", link: "/excel/ch10" },
            { text: "第十一章：协作与保护", link: "/excel/ch11" },
            { text: "第十二章：实用技巧集锦", link: "/excel/ch12" },
          ],
        },
      ],

      "/wechat-official-account/": [
        {
          text: "微信公众号教程",
          items: [
            {
              text: "引言：这本手册怎么用",
              link: "/wechat-official-account/ch00",
            },
            {
              text: "第一章：定位——想清楚再动手",
              link: "/wechat-official-account/ch01",
            },
            {
              text: "第二章：竞品分析——站在前人肩膀上",
              link: "/wechat-official-account/ch02",
            },
            {
              text: "第三章：账号搭建——把基础设施做好",
              link: "/wechat-official-account/ch03",
            },
            {
              text: "第四章：视觉系统——让人一眼记住你",
              link: "/wechat-official-account/ch04",
            },
            {
              text: "第五章：内容选题——永远不缺灵感",
              link: "/wechat-official-account/ch05",
            },
            {
              text: "第六章：写作技巧——让读者读下去",
              link: "/wechat-official-account/ch06",
            },
            {
              text: "第七章：排版规范——专业感从细节来",
              link: "/wechat-official-account/ch07",
            },
            {
              text: "第八章：互动设计——让粉丝留下来",
              link: "/wechat-official-account/ch08",
            },
            {
              text: "第九章：冷启动——前 1000 个粉丝",
              link: "/wechat-official-account/ch09",
            },
            {
              text: "第十章：数据分析——用数据驱动决策",
              link: "/wechat-official-account/ch10",
            },
            {
              text: "第十一章：持续增长——突破瓶颈",
              link: "/wechat-official-account/ch11",
            },
            {
              text: "第十二章：变现路径——让热爱有回报",
              link: "/wechat-official-account/ch12",
            },
            {
              text: "第十三章：长期主义——做时间的朋友",
              link: "/wechat-official-account/ch13",
            },
          ],
        },
      ],

      "/pixels-viewport/": [
        {
          text: "移动端像素与 viewport 完全解析",
          items: [
            { text: "总览与目录", link: "/pixels-viewport/ch00" },
            {
              text: "第1章 物理世界：屏幕的基本事实",
              link: "/pixels-viewport/ch01",
            },
            {
              text: "第2章 CSS 像素：开发者工作在逻辑世界",
              link: "/pixels-viewport/ch02",
            },
            {
              text: "第3章 DPR：两个世界之间的汇率",
              link: "/pixels-viewport/ch03",
            },
            {
              text: "第4章 viewport：浏览器的呈现策略",
              link: "/pixels-viewport/ch04",
            },
            {
              text: "第5章 用 JS 实测：API 与真机数据",
              link: "/pixels-viewport/ch05",
            },
            {
              text: "第6章 桌面平行世界：Windows 分辨率与缩放",
              link: "/pixels-viewport/ch06",
            },
            { text: "第7章 实战应用", link: "/pixels-viewport/ch07" },
          ],
        },
      ],

      "/python/": [
        {
          text: "python教程",
          items: [
            { text: "Python引言", link: "/python/ch00" },
            { text: "第一章：Python 的安装与环境配置", link: "/python/ch01" },
            {
              text: "第二章：第一个 Python 程序与基本语法",
              link: "/python/ch02",
            },
            { text: "第三章：数据类型与变量", link: "/python/ch03" },
            { text: "第四章：运算符与表达式", link: "/python/ch04" },
            { text: "第五章：条件判断", link: "/python/ch05" },
            { text: "第六章：循环", link: "/python/ch06" },
            { text: "第七章：函数基础", link: "/python/ch07" },
            { text: "第八章：模块与包", link: "/python/ch08" },
            { text: "第九章：字符串深入", link: "/python/ch09" },
            {
              text: "第十章：列表、元组、字典、集合深入",
              link: "/python/ch10",
            },
            { text: "第十一章：文件操作与路径", link: "/python/ch11" },
            { text: "第十二章：异常处理", link: "/python/ch12" },
            { text: "第十三章：面向对象编程（上）", link: "/python/ch13" },
            { text: "第十四章：面向对象编程（下）", link: "/python/ch14" },
            { text: "第十五章：迭代器、生成器与装饰器", link: "/python/ch15" },
            { text: "第十六章：正则表达式进阶", link: "/python/ch16" },
            { text: "第十七章：类型提示与 MyPy", link: "/python/ch17" },
            { text: "第十八章：上下文管理器与元类初探", link: "/python/ch18" },
            { text: "第十九章：设计模式精选", link: "/python/ch19" },
            { text: "第二十章：单元测试与 pytest", link: "/python/ch20" },
            { text: "第二十一章：虚拟环境与依赖管理", link: "/python/ch21" },
            { text: "第二十二章：代码规范与工具", link: "/python/ch22" },
            { text: "第二十三章：日志与调试技巧", link: "/python/ch23" },
            { text: "第二十四章：Git 协作与项目结构", link: "/python/ch24" },
            { text: "第二十五章：网络编程与爬虫", link: "/python/ch25" },
            { text: "第二十六章：Web 开发入门", link: "/python/ch26" },
            { text: "第二十七章：数据处理与分析", link: "/python/ch27" },
            { text: "第二十八章：自动化脚本与办公", link: "/python/ch28" },
            { text: "第二十九章：AI 与机器学习入门导论", link: "/python/ch29" },
            { text: "第三十章：项目打包与发布", link: "/python/ch30" },
          ],
        },
      ],

      "/vector/": [
        {
          text: "向量教程",
          items: [
            { text: "目录", link: "/vector/ch00" },
            { text: "第一章：一个数不够用", link: "/vector/ch01" },
            { text: "第二章：向量的长相", link: "/vector/ch02" },
            { text: "第三章：向量的加减法", link: "/vector/ch03" },
            { text: "第四章：点积——两个向量的'默契度'", link: "/vector/ch04" },
            {
              text: "第五章：叉积——三维世界的'垂直工厂'",
              link: "/vector/ch05",
            },
            { text: "第六章：投影——向量的'影子'", link: "/vector/ch06" },
            { text: "第七章：基向量——空间的'积木'", link: "/vector/ch07" },
            { text: "第八章：矩阵——空间的'变形术'", link: "/vector/ch08" },
            { text: "第九章：行列式——变换的'放大率'", link: "/vector/ch09" },
            { text: "第十章：特征值与特征向量", link: "/vector/ch10" },
          ],
        },
      ],

      "/electrical-specifications/": [
        {
          text: "电气规范与识图教程",
          items: [
            {
              text: "第一章：电气规范",
              link: "/electrical-specifications/ch01",
            },
            {
              text: "第二章：GB/T 50054 低压配电设计规范",
              link: "/electrical-specifications/ch02",
            },
            {
              text: "第三章：GB 50303 建筑电气工程施工质量验收规范",
              link: "/electrical-specifications/ch03",
            },
            {
              text: "第四章：接地与等电位联结规范",
              link: "/electrical-specifications/ch04",
            },
            {
              text: "第五章：电气安全规范",
              link: "/electrical-specifications/ch05",
            },
            {
              text: "第六章：规范实战",
              link: "/electrical-specifications/ch06",
            },
            {
              text: "第七章：电气图纸的基本要素",
              link: "/electrical-specifications/ch07",
            },
            {
              text: "第八章：读系统图",
              link: "/electrical-specifications/ch08",
            },
            {
              text: "第九章：读平面图",
              link: "/electrical-specifications/ch09",
            },
            {
              text: "第十章：读原理图与控制电路图",
              link: "/electrical-specifications/ch10",
            },
            {
              text: "第十一章：电气计算入门",
              link: "/electrical-specifications/ch11",
            },
            {
              text: "第十二章：识图实战",
              link: "/electrical-specifications/ch12",
            },
          ],
        },
      ],

      "/lowvoltage-systems/": [
        {
          text: "弱电系统入门教程",
          items: [
            {
              text: "第一章：弱电系统概述",
              link: "/lowvoltage-systems/ch01",
            },
            {
              text: "第二章：网络布线基础",
              link: "/lowvoltage-systems/ch02",
            },
            {
              text: "第三章：综合布线系统",
              link: "/lowvoltage-systems/ch03",
            },
            {
              text: "第四章：光纤入门",
              link: "/lowvoltage-systems/ch04",
            },
            {
              text: "第五章：无线网络覆盖",
              link: "/lowvoltage-systems/ch05",
            },
            {
              text: "第六章：网络故障排查",
              link: "/lowvoltage-systems/ch06",
            },
            {
              text: "第七章：视频监控系统",
              link: "/lowvoltage-systems/ch07",
            },
            {
              text: "第八章：门禁与考勤系统",
              link: "/lowvoltage-systems/ch08",
            },
            {
              text: "第九章：入侵报警系统",
              link: "/lowvoltage-systems/ch09",
            },
            {
              text: "第十章：消防报警系统",
              link: "/lowvoltage-systems/ch10",
            },
            {
              text: "第十一章：楼宇对讲系统",
              link: "/lowvoltage-systems/ch11",
            },
            {
              text: "第十二章：弱电工程实战",
              link: "/lowvoltage-systems/ch12",
            },
          ],
        },
      ],

      "/financial/": [
        {
          text: "理财教程",
          items: [
            { text: "第一章：理财是什么？", link: "/financial/ch01" },
            { text: "第二章：记账", link: "/financial/ch02" },
            { text: "第三章：预算与储蓄", link: "/financial/ch03" },
            { text: "第四章：五险一金", link: "/financial/ch04" },
            { text: "第五章：投资的基本概念", link: "/financial/ch05" },
            { text: "第六章：基金入门", link: "/financial/ch06" },
            { text: "第七章：信用卡与个人信用", link: "/financial/ch07" },
            { text: "第八章：个人所得税", link: "/financial/ch08" },
            { text: "第九章：保险入门", link: "/financial/ch09" },
            { text: "第十章：理财避坑指南", link: "/financial/ch10" },
          ],
        },
      ],

      "/davinci/": [
        {
          text: "视频剪辑教程",
          items: [
            { text: "第一章：认识DaVinci Resolve", link: "/davinci/ch01" },
            { text: "第二章：快编页", link: "/davinci/ch02" },
            { text: "第三章：剪辑页", link: "/davinci/ch03" },
            { text: "第四章：转场与特效", link: "/davinci/ch04" },
            { text: "第五章：字幕与文字", link: "/davinci/ch05" },
            { text: "第六章：调色", link: "/davinci/ch06" },
            { text: "第七章：音频处理", link: "/davinci/ch07" },
            { text: "第八章：导出设置", link: "/davinci/ch08" },
            { text: "第九章：进阶技巧", link: "/davinci/ch09" },
            { text: "第十章：完整实战", link: "/davinci/ch10" },
          ],
        },
      ],

      "/word/": [
        {
          text: "Word教程",
          items: [
            { text: "第一章：认识Word", link: "/word/ch01" },
            { text: "第二章：文档基本操作", link: "/word/ch02" },
            { text: "第三章：文字与段落格式", link: "/word/ch03" },
            { text: "第四章：页面设置与打印", link: "/word/ch04" },
            { text: "第五章：样式与目录", link: "/word/ch05" },
            { text: "第六章：表格", link: "/word/ch06" },
            { text: "第七章：图片与图形", link: "/word/ch07" },
            { text: "第八章：多级列表与编号", link: "/word/ch08" },
            { text: "第九章：邮件合并", link: "/word/ch09" },
            { text: "第十章：修订与批注", link: "/word/ch10" },
            { text: "第十一章：长文档排版", link: "/word/ch11" },
            { text: "第十二章：实用技巧集锦", link: "/word/ch12" },
          ],
        },
      ],

      "/multimeter/": [
        {
          text: "万用表教程",
          items: [
            {
              text: "第一章：万用表到底“万用”在哪里",
              link: "/multimeter/ch01",
            },
            { text: "第二章：认识你的万用表", link: "/multimeter/ch02" },
            { text: "第三章：电的三个基本量", link: "/multimeter/ch03" },
            { text: "第四章：第一次开机", link: "/multimeter/ch04" },
            { text: "第五章：测电压", link: "/multimeter/ch05" },
            { text: "第六章：测电阻与通断", link: "/multimeter/ch06" },
            { text: "第七章：测电流", link: "/multimeter/ch07" },
            { text: "第八章：读数、量程与误差", link: "/multimeter/ch08" },
            { text: "第九章：测二极管与三极管", link: "/multimeter/ch09" },
            { text: "第十章：测电容", link: "/multimeter/ch10" },
            { text: "第十一章：实战", link: "/multimeter/ch11" },
            { text: "第十二章：万用表的家族", link: "/multimeter/ch12" },
          ],
        },
      ],

      "/ppt/": [
        {
          text: "PowerPoint教程",
          items: [
            { text: "第一章：认识PowerPoint", link: "/ppt/ch01" },
            { text: "第二章：幻灯片基础", link: "/ppt/ch02" },
            { text: "第三章：文字与段落", link: "/ppt/ch03" },
            { text: "第四章：图片与形状", link: "/ppt/ch04" },
            { text: "第五章：表格与图表", link: "/ppt/ch05" },
            { text: "第六章：配色与主题", link: "/ppt/ch06" },
            { text: "第七章：排版设计", link: "/ppt/ch07" },
            { text: "第八章：动画效果", link: "/ppt/ch08" },
            { text: "第九章：切换效果", link: "/ppt/ch09" },
            { text: "第十章：多媒体集成", link: "/ppt/ch10" },
            { text: "第十一章：幻灯片母版", link: "/ppt/ch11" },
            { text: "第十二章：演示技巧", link: "/ppt/ch12" },
            { text: "第十三章：导出与分享", link: "/ppt/ch13" },
            { text: "第十四章：高效技巧与插件", link: "/ppt/ch14" },
            { text: "第十五章：实战", link: "/ppt/ch15" },
          ],
        },
      ],

      "/threephase-power/": [
        {
          text: "三相电与电机控制教程",
          items: [
            { text: "第一章：从单相到三相", link: "/threephase-power/ch01" },
            {
              text: "第二章：三相电的产生与特性",
              link: "/threephase-power/ch02",
            },
            {
              text: "第三章：星形与三角形接法",
              link: "/threephase-power/ch03",
            },
            { text: "第四章：三相功率计算", link: "/threephase-power/ch04" },
            {
              text: "第五章：三相不平衡与相序",
              link: "/threephase-power/ch05",
            },
            { text: "第六章：三相异步电机", link: "/threephase-power/ch06" },
            { text: "第七章：电机铭牌与选型", link: "/threephase-power/ch07" },
            {
              text: "第八章：接触器与热继电器",
              link: "/threephase-power/ch08",
            },
            { text: "第九章：经典控制电路", link: "/threephase-power/ch09" },
            {
              text: "第十章：星三角启动与软启动",
              link: "/threephase-power/ch10",
            },
            {
              text: "第十一章：电机保护与故障诊断",
              link: "/threephase-power/ch11",
            },
            {
              text: "第十二章：变频器入门：从调速原理到实际应用",
              link: "/threephase-power/ch12",
            },
            {
              text: "第十三章：PLC入门：可编程控制器的基本概念",
              link: "/threephase-power/ch13",
            },
            {
              text: "第十四章：PLC梯形图编程",
              link: "/threephase-power/ch14",
            },
            { text: "第十五章：电机控制实战", link: "/threephase-power/ch15" },
          ],
        },
      ],

      "/vscode/": [
        {
          text: "VSCode教程",
          items: [
            { text: "第一章：VSCode架构与工作原理", link: "/vscode/ch01" },
            { text: "第二章：工作区与多项目管理", link: "/vscode/ch02" },
            { text: "第三章：设置系统深度解析", link: "/vscode/ch03" },
            { text: "第四章：高效编辑与导航技巧", link: "/vscode/ch04" },
            { text: "第五章：内置终端与命令行集成", link: "/vscode/ch05" },
            { text: "第六章：Git与版本控制深度集成", link: "/vscode/ch06" },
            { text: "第七章：任务系统与自动化", link: "/vscode/ch07" },
            { text: "第八章：搜索与替换高级技巧", link: "/vscode/ch08" },
            { text: "第九章：调试系统基础", link: "/vscode/ch09" },
            { text: "第十章：高级调试技巧", link: "/vscode/ch10" },
            { text: "第十一章：多语言开发环境配置", link: "/vscode/ch11" },
            {
              text: "第十二章：Dev Containers 容器化开发",
              link: "/vscode/ch12",
            },
            { text: "第十三章：精选扩展推荐与配置", link: "/vscode/ch13" },
            { text: "第十四章：自定义代码片段与模板", link: "/vscode/ch14" },
            { text: "第十五章：主题、图标与界面定制", link: "/vscode/ch15" },
            { text: "第十六章：AI辅助编程工具集成", link: "/vscode/ch16" },
            { text: "第十七章：远程开发完全指南", link: "/vscode/ch17" },
            { text: "第十八章：性能优化与高级技巧", link: "/vscode/ch18" },
          ],
        },
      ],

      "/electrician/": [
        {
          text: "家庭电路维修教程",
          items: [
            { text: "第一章：VSCode架构与工作原理", link: "/electrician/ch01" },
            { text: "第二章：认识配电箱", link: "/electrician/ch02" },
            { text: "第三章：电压、电流与功率", link: "/electrician/ch03" },
            { text: "第四章：安全须知", link: "/electrician/ch04" },
            { text: "第五章：空气开关", link: "/electrician/ch05" },
            {
              text: "第六章：漏电保护器",
              link: "/electrician/ch06",
            },
            { text: "第七章：空气开关与漏保的配合", link: "/electrician/ch07" },
            { text: "第八章：其他保护器件", link: "/electrician/ch08" },
            { text: "第九章：选型与参数解读", link: "/electrician/ch09" },
            { text: "第十章：常见故障分类", link: "/electrician/ch10" },
            { text: "第十一章：跳闸诊断", link: "/electrician/ch11" },
            {
              text: "第十二章：线路故障排查",
              link: "/electrician/ch12",
            },
            { text: "第十三章：开关插座故障", link: "/electrician/ch13" },
            {
              text: "第十四章：配电箱巡检",
              link: "/electrician/ch14",
            },
            {
              text: "第十五章：更换空气开关与漏保的完整步骤",
              link: "/electrician/ch15",
            },
            { text: "第十六章：接线实操", link: "/electrician/ch16" },
            { text: "第十七章：接地系统", link: "/electrician/ch17" },
            {
              text: "第十八章：进阶之路：三相电、智能家居、专业电工",
              link: "/electrician/ch18",
            },
          ],
        },
      ],

      "/golang/": [
        {
          text: "Go语言入门教程",
          items: [
            { text: "第一章 Go 语言初识", link: "/golang/ch01" },
            { text: "第二章 变量、类型与基础语法", link: "/golang/ch02" },
            { text: "第三章 函数", link: "/golang/ch03" },
            { text: "第四章 复合类型", link: "/golang/ch04" },
            { text: "第五章 接口与类型系统", link: "/golang/ch05" },
            { text: "第六章 并发编程", link: "/golang/ch06" },
            { text: "第七章 错误处理与工程实践", link: "/golang/ch07" },
            { text: "第八章 实战项目", link: "/golang/ch08" },
          ],
        },
      ],

      "/eslint/": [
        {
          text: "ESLint",
          items: [
            { text: "一、ESLint完全指南", link: "/eslint/ch01" },
            { text: "二、旧版的 .eslintrc存在的问题", link: "/eslint/ch02" },
          ],
        },
      ],

      "/react/": [
        {
          text: "React 完全教程：从心智模型到可交付应用",
          items: [
            { text: "第0章 React 完全教程概览", link: "/react/ch00" },
            { text: "第一章 React 是什么", link: "/react/ch01" },
            { text: "第二章 环境搭建与第一个应用", link: "/react/ch02" },
            { text: "第三章 JSX——语法糖与编译产物", link: "/react/ch03" },
            { text: "第四章 组件与 Props", link: "/react/ch04" },
            { text: "第五章 事件处理与条件渲染", link: "/react/ch05" },
            { text: "Part 1 自测", link: "/react/part1-test" },
            { text: "第六章 useState——让组件活起来", link: "/react/ch06" },
            { text: "第七章 useEffect——副作用的纪律", link: "/react/ch07" },
            { text: "第八章 表单处理——受控组件", link: "/react/ch08" },
            { text: "第九章 useRef——DOM 与不触发渲染的值", link: "/react/ch09" },
            { text: "Part 2 自测", link: "/react/part2-test" },
            { text: "第十章 React Router——让应用多起来", link: "/react/ch10" },
            { text: "第十一章 Context——跨层级传数据", link: "/react/ch11" },
            { text: "第十二章 自定义 Hooks——逻辑复用", link: "/react/ch12" },
            { text: "第十三章 样式方案大比拼", link: "/react/ch13" },
            { text: "第十四章 与后端 API 对话", link: "/react/ch14" },
            { text: "Part 3 自测", link: "/react/part3-test" },
            { text: "第十五章 性能优化", link: "/react/ch15" },
            { text: "第十六章 状态管理进阶", link: "/react/ch16" },
            { text: "第十七章 实战项目（一）——需求、数据模型与状态设计", link: "/react/ch17" },
            { text: "第十八章 实战项目（二）——组件实现与交互打磨", link: "/react/ch18" },
            { text: "第十九章 测试与部署——让世界看到你的作品", link: "/react/ch19" },
            { text: "Part 4 自测", link: "/react/part4-test" },
            { text: "全书毕业测试", link: "/react/final-test" },
          ],
        },
      ],

      "/remotion/": [
        {
          text: "Remotion 完全教程",
          items: [
            { text: "第0章 Remotion 完全教程概览", link: "/remotion/ch00" },
            { text: "第一章 帧时间轴——Remotion 的世界观", link: "/remotion/ch01" },
            { text: "第二章 动画工具箱——interpolate、spring、random 与 noise", link: "/remotion/ch02" },
            { text: "Part 1 自测", link: "/remotion/part1-test" },
            { text: "第三章 音画同步——用时间戳驱动一部视频", link: "/remotion/ch03" },
            { text: "第四章 三个出口——Studio、render 与 Player", link: "/remotion/ch04" },
            { text: "Part 2 自测", link: "/remotion/part2-test" },
            { text: "第五章 时序组件与异步纪律——Series、Loop、Freeze 与 delayRender", link: "/remotion/ch05" },
            { text: "第六章 媒体深水区——音量曲线、视频嵌入与波形可视化", link: "/remotion/ch06" },
            { text: "第七章 字幕与语音生态——Caption 结构与 Whisper 反推时间戳", link: "/remotion/ch07" },
            { text: "第八章 转场全谱——preset 画廊、两种 timing 与自定义转场", link: "/remotion/ch08" },
            { text: "Part 3 自测", link: "/remotion/part3-test" },
            { text: "第九章 图形扩展包——paths、shapes、lottie、rive、motion-blur 与 three", link: "/remotion/ch09" },
            { text: "第十章 规模化渲染——Node API、批量出片与云端渲染", link: "/remotion/ch10" },
            { text: "第十一章 交互与可视化编辑——playerRef、Interactive 与属性面板", link: "/remotion/ch11" },
            { text: "第十二章 工程化纵深——多组合、CI、测试与合规", link: "/remotion/ch12" },
            { text: "Part 4 自测", link: "/remotion/part4-test" },
            { text: "全书毕业测试", link: "/remotion/final-test" },
          ],
        },
      ],

      "/design-system/": [
        {
          text: "UI 设计规范完全教程",
          items: [
            { text: "第0章 UI 设计规范概览", link: "/design-system/ch00" },
            { text: "第一章 视觉四原则：对比、层级、对齐、留白", link: "/design-system/ch01" },
            { text: "第二章 色彩：从色相到语义", link: "/design-system/ch02" },
            { text: "第三章 token 命名与分层", link: "/design-system/ch03" },
            { text: "Part 1 自测", link: "/design-system/part1-test" },
            { text: "第四章 状态与反馈：界面怎么回答「刚才发生了什么」", link: "/design-system/ch04" },
            { text: "第五章 表单与录入：让人一次填对", link: "/design-system/ch05" },
            { text: "第六章 表格与数据展示：200 条订单怎么扫完", link: "/design-system/ch06" },
            { text: "第七章 导航与布局：把人带到该去的地方", link: "/design-system/ch07" },
            { text: "第八章 动效与无障碍：动得有意义，静得可用", link: "/design-system/ch08" },
            { text: "Part 2 自测", link: "/design-system/part2-test" },
            { text: "第九章 设计评审清单：把争论变成检查项", link: "/design-system/ch09" },
            { text: "第十章 变更流程与版本：规范怎么改才不崩", link: "/design-system/ch10" },
            { text: "第十一章 案例沉淀：从一次改动到一条规则", link: "/design-system/ch11" },
            { text: "全书毕业测试", link: "/design-system/final-test" },
            { text: "附录 品牌资产：logo、主题色与吉祥物", link: "/design-system/brand" },
          ],
        },
      ],

      "/vpn/": [
        {
          text: "VPN 配置完全教程",
          items: [
            { text: "第0章 VPN 配置完全教程概览", link: "/vpn/ch00" },
            { text: "第一章 WireGuard 世界观——密钥即身份的隧道网络", link: "/vpn/ch01" },
            { text: "第二章 隧道原理——Noise 握手、加密与内核态", link: "/vpn/ch02" },
            { text: "第三章 服务端搭建——把云服务器变成 VPN 网关", link: "/vpn/ch03" },
            { text: "第四章 客户端接入——笔记本与手机安全回内网", link: "/vpn/ch04" },
            { text: "第五章 配置脚本自动化——一键初始化与客户端发放", link: "/vpn/ch05" },
            { text: "第六章 进阶组网与选型——分流、站点互联与 OpenVPN", link: "/vpn/ch06" },
            { text: "第七章 mihomo 客户端入门——从界面到连上自建 VPN", link: "/vpn/ch07" },
            { text: "第八章 mihomo 高级设置——规则、脚本与订阅管理", link: "/vpn/ch08" },
          ],
        },
      ],

      "/monorepo/": [
        {
          text: "pnpm + Turborepo Monorepo 完全教程",
          items: [
            { text: "第0章 monorepo概览", link: "/monorepo/ch00" },
            { text: "第一章 什么是 Monorepo", link: "/monorepo/ch01" },
            { text: "第二章 环境准备与项目初始化", link: "/monorepo/ch02" },
            { text: "第三章 项目结构设计", link: "/monorepo/ch03" },
            { text: "第四章 依赖管理深入", link: "/monorepo/ch04" },
            { text: "第五章 共享包开发", link: "/monorepo/ch05" },
            { text: "第六章 TypeScript 配置策略", link: "/monorepo/ch06" },
            { text: "第七章 Vue 3 前端应用", link: "/monorepo/ch07" },
            { text: "第八章 Node.js 后端应用", link: "/monorepo/ch08" },
            { text: "第九章 代码规范统一", link: "/monorepo/ch09" },
            {
              text: "第十章 Turborepo 入门 — 任务编排",
              link: "/monorepo/ch10",
            },
            { text: "第十一章 构建缓存与远程缓存", link: "/monorepo/ch11" },
            { text: "第十二章 测试策略", link: "/monorepo/ch12" },
            { text: "第十三章 版本管理与发布", link: "/monorepo/ch13" },
            { text: "第十四章 CI/CD 与部署", link: "/monorepo/ch14" },
            {
              text: "第十五章 最佳实践、常见陷阱与总结",
              link: "/monorepo/ch15",
            },
          ],
        },
      ],

      "/ts/": [
        {
          text: "TypeScript 完全教程",
          items: [
            { text: "第0章 TS概览", link: "/ts/ch00" },
            { text: "第一章 TypeScript 到底在解决什么问题", link: "/ts/ch01" },
            {
              text: "第二章 环境搭建与第一个 TypeScript 程序",
              link: "/ts/ch02",
            },
            { text: "第三章 基础类型系统", link: "/ts/ch03" },
            { text: "Part 1 自测", link: "/ts/part1-test" },
            { text: "第四章 数组、元组与对象类型", link: "/ts/ch04" },
            { text: "第五章 函数类型", link: "/ts/ch05" },
            { text: "第六章 联合类型、交叉类型与索引类型", link: "/ts/ch06" },
            { text: "第七章 泛型——类型的函数", link: "/ts/ch07" },
            { text: "第八章 类型守卫与类型收窄", link: "/ts/ch08" },
            { text: "Part 2 自测", link: "/ts/part2-test" },
            { text: "第九章 类与面向对象", link: "/ts/ch09" },
            { text: "第十章 模块系统与声明文件", link: "/ts/ch10" },
            { text: "第十一章 tsconfig.json 完全指南", link: "/ts/ch11" },
            { text: "第十二章 项目引用与 Monorepo 工程实践", link: "/ts/ch12" },
            { text: "Part 3 自测", link: "/ts/part3-test" },
            { text: "第十三章 类型兼容性与结构类型系统", link: "/ts/ch13" },
            {
              text: "第十四章 类型体操入门——映射类型、条件类型与 infer",
              link: "/ts/ch14",
            },
            { text: "第十五章 常见错误与调试技巧", link: "/ts/ch15" },
            { text: "第十六章 最佳实践与总结", link: "/ts/ch16" },
            { text: "Part 4 自测", link: "/ts/part4-test" },
            { text: "全书毕业测试", link: "/ts/final-test" },
          ],
        },
      ],

      "/github-actions/": [
        {
          text: "GitHub Actions 教程",
          items: [
            {
              text: "第一章 什么是 GitHub Actions？",
              link: "/github-actions/ch01",
            },
            { text: "第二章 YAML 语法速查", link: "/github-actions/ch02" },
            { text: "第三章 Workflow 核心概念", link: "/github-actions/ch03" },
            {
              text: "第四章 你的第一个 Workflow",
              link: "/github-actions/ch04",
            },
            { text: "第五章 事件触发器深度解析", link: "/github-actions/ch05" },
            {
              text: "第六章 环境变量与 Secrets 管理",
              link: "/github-actions/ch06",
            },
            {
              text: "第七章 Actions Marketplace",
              link: "/github-actions/ch07",
            },
            { text: "第八章 构建矩阵", link: "/github-actions/ch08" },
            { text: "第九章 Artifacts与缓存", link: "/github-actions/ch09" },
            { text: "第十章 缓存依赖", link: "/github-actions/ch10" },
            {
              text: "第十一章 Reusable Workflows",
              link: "/github-actions/ch11",
            },
            { text: "第十二章 自定义 Action", link: "/github-actions/ch12" },
            {
              text: "第十三章 完整实战——Node.js 项目从测试到部署",
              link: "/github-actions/ch13",
            },
            {
              text: "第十四章 完整实战——Python 项目 CI/CD",
              link: "/github-actions/ch14",
            },
            { text: "第十五章 部署到云平台", link: "/github-actions/ch15" },
            {
              text: "第十六章 Workflow 调试与排错指南",
              link: "/github-actions/ch16",
            },
            { text: "第十七章 最佳实践与安全", link: "/github-actions/ch17" },
          ],
        },
      ],

      "/docker/": [
        {
          text: "Docker 完全教程：从容器化新手到Kubernetes老手",
          items: [
            { text: "第0章 Docker概览", link: "/docker/ch00" },
            { text: "第一章 Docker是什么？", link: "/docker/ch01" },
            { text: "第二章 安装Docker与运行第一个容器", link: "/docker/ch02" },
            { text: "第三章 镜像管理", link: "/docker/ch03" },
            { text: "第四章 容器生命周期管理", link: "/docker/ch04" },
            { text: "第五章 Dockerfile完全指南", link: "/docker/ch05" },
            {
              text: "第六章 多阶段构建与高级Dockerfile技巧",
              link: "/docker/ch06",
            },
            { text: "第七章 Docker数据持久化", link: "/docker/ch07" },
            { text: "第八章 Docker网络详解", link: "/docker/ch08" },
            { text: "第九章 Docker Compose 入门", link: "/docker/ch09" },
            { text: "第十章 Docker Compose 高级特性", link: "/docker/ch10" },
            { text: "第十一章 Docker 安全最佳实践", link: "/docker/ch11" },
            { text: "第十二章 Docker 性能优化", link: "/docker/ch12" },
            {
              text: "第十三章 Docker 日志管理与调试技巧",
              link: "/docker/ch13",
            },
            { text: "第十四章 Docker与CI/CD", link: "/docker/ch14" },
            { text: "第十五章 Docker Registry", link: "/docker/ch15" },
            { text: "第十六章 Docker Swarm", link: "/docker/ch16" },
            { text: "第十七章 Swarm 高级运维与故障排查", link: "/docker/ch17" },
            { text: "第十八章 Kubernetes核心概念", link: "/docker/ch18" },
            { text: "第十九章 K8s部署实战", link: "/docker/ch19" },
            { text: "第二十章 K8s进阶", link: "/docker/ch20" },
            { text: "第二十一章 生产环境最佳实践", link: "/docker/ch21" },
          ],
        },
      ],

      "/redis/": [
        {
          text: "Redis 完全教程",
          items: [
            { text: "第0章 Redis概览", link: "/redis/ch00" },
            { text: "第一章 Redis是什么？", link: "/redis/ch01" },
            {
              text: "第二章 安装Redis与Node.js开发环境搭建",
              link: "/redis/ch02",
            },
            { text: "第三章 五大数据类型", link: "/redis/ch03" },
            { text: "第四章 Key的命名艺术与过期策略", link: "/redis/ch04" },
            { text: "第五章 事务与管道", link: "/redis/ch05" },
            { text: "第六章 持久化", link: "/redis/ch06" },
            { text: "第七章 安全", link: "/redis/ch07" },
            { text: "第八章 Pub/Sub与Pipeline", link: "/redis/ch08" },
            { text: "第九章 Redis Stream", link: "/redis/ch09" },
            { text: "第十章 Lua脚本", link: "/redis/ch10" },
            { text: "第十一章 RediSearch", link: "/redis/ch11" },
            { text: "第十二章 RedisJSON", link: "/redis/ch12" },
            {
              text: "第十三章 RedisGraph与RedisTimeSeries",
              link: "/redis/ch13",
            },
            { text: "第十四章 主从复制", link: "/redis/ch14" },
            { text: "第十五章 哨兵模式", link: "/redis/ch15" },
            { text: "第十六章 Cluster集群", link: "/redis/ch16" },
            { text: "第十七章 Cluster高级", link: "/redis/ch17" },
            { text: "第十八章 高可用架构设计", link: "/redis/ch18" },
            { text: "第十九章 性能调优", link: "/redis/ch19" },
            { text: "第二十章 缓存模式", link: "/redis/ch20" },
            { text: "第二十一章 分布式锁", link: "/redis/ch21" },
            { text: "第二十二章 排行榜与计数器", link: "/redis/ch22" },
            { text: "第二十三章 会话管理与限流", link: "/redis/ch23" },
            { text: "第二十四章 生产环境最佳实践与总结", link: "/redis/ch24" },
          ],
        },
      ],

      "/architecture/": [
        {
          text: "软件架构完全教程",
          items: [
            { text: "第0章 软件架构概览", link: "/architecture/ch00" },
            { text: "第一章 软件架构是什么", link: "/architecture/ch01" },
            { text: "第二章 质量属性与权衡", link: "/architecture/ch02" },
            { text: "第三章 C4 架构视图", link: "/architecture/ch03" },
            { text: "第四章 架构设计基本原则", link: "/architecture/ch04" },
            { text: "第五章 架构风格总览", link: "/architecture/ch05" },
            { text: "第六章 架构师工具箱", link: "/architecture/ch06" },
            { text: "第七章 分层架构", link: "/architecture/ch07" },
            { text: "第八章 模块化单体", link: "/architecture/ch08" },
            {
              text: "第九章 六边形架构与整洁架构",
              link: "/architecture/ch09",
            },
            { text: "第十章 事件驱动架构", link: "/architecture/ch10" },
            { text: "第十一章 微服务架构", link: "/architecture/ch11" },
            { text: "第十二章 CQRS 与事件溯源", link: "/architecture/ch12" },
            { text: "第十三章 数据架构设计", link: "/architecture/ch13" },
            { text: "第十四章 API 设计", link: "/architecture/ch14" },
            { text: "第十五章 缓存架构", link: "/architecture/ch15" },
            { text: "第十六章 高可用设计", link: "/architecture/ch16" },
            { text: "第十七章 可扩展性设计", link: "/architecture/ch17" },
            { text: "第十八章 安全架构", link: "/architecture/ch18" },
            {
              text: "第十九章 从单体到微服务的演进",
              link: "/architecture/ch19",
            },
            { text: "第二十章 DDD 领域驱动设计", link: "/architecture/ch20" },
            { text: "第二十一章 架构评估与度量", link: "/architecture/ch21" },
            {
              text: "第二十二章 架构文档与 ADR 实战",
              link: "/architecture/ch22",
            },
            { text: "第二十三章 云原生架构", link: "/architecture/ch23" },
            {
              text: "第二十四章 架构师成长之路与速查表",
              link: "/architecture/ch24",
            },
          ],
        },
      ],

      "/ffmpeg/": [
        {
          text: "FFmpeg 完全教程",
          items: [
            { text: "第0章 FFmpeg概览", link: "/ffmpeg/ch00" },
            { text: "第一章 FFmpeg 是什么", link: "/ffmpeg/ch01" },
            {
              text: "第二章 安装与环境配置",
              link: "/ffmpeg/ch02",
            },
            { text: "第三章 命令行基础", link: "/ffmpeg/ch03" },
            { text: "第四章 多媒体基础", link: "/ffmpeg/ch04" },
            { text: "第五章 编解码器", link: "/ffmpeg/ch05" },
            { text: "第六章 容器格式", link: "/ffmpeg/ch06" },
            { text: "第七章 格式转码", link: "/ffmpeg/ch07" },
            { text: "第八章 提取与合并", link: "/ffmpeg/ch08" },
            { text: "第九章 视频时间剪辑", link: "/ffmpeg/ch09" },
            { text: "第十章 视频缩放与裁剪", link: "/ffmpeg/ch10" },
            { text: "第十一章 水印与字幕", link: "/ffmpeg/ch11" },
            { text: "第十二章 截图与GIF", link: "/ffmpeg/ch12" },
            {
              text: "第十三章 滤镜系统入门",
              link: "/ffmpeg/ch13",
            },
            { text: "第十四章 视频滤镜", link: "/ffmpeg/ch14" },
            { text: "第十五章 音频滤镜", link: "/ffmpeg/ch15" },
            { text: "第十六章 叠加与合成", link: "/ffmpeg/ch16" },
            { text: "第十七章 高级视频效果", link: "/ffmpeg/ch17" },
            { text: "第十八章 复杂滤镜链实战", link: "/ffmpeg/ch18" },
            { text: "第十九章 流媒体协议基础", link: "/ffmpeg/ch19" },
            { text: "第二十章 RTMP 推流实战", link: "/ffmpeg/ch20" },
            { text: "第二十一章 直播录制与回放", link: "/ffmpeg/ch21" },
            { text: "第二十二章 HLS 切片与点播服务", link: "/ffmpeg/ch22" },
            { text: "第二十三章 性能优化与硬件加速", link: "/ffmpeg/ch23" },
            { text: "第二十四章 脚本集成与命令速查表", link: "/ffmpeg/ch24" },
            { text: "第二十四章 FFmpeg 高频命令速查库", link: "/ffmpeg/ch25" },
          ],
        },
      ],

      "/mysql/": [
        {
          text: "mysql 完全教程",
          items: [
            { text: "第0章 Mysql概览", link: "/mysql/ch00" },
            { text: "第一章 MySQL 简介与安装", link: "/mysql/ch01" },
            { text: "第二章 数据库与表的设计", link: "/mysql/ch02" },
            { text: "第三章 CRUD 操作", link: "/mysql/ch03" },
            { text: "第四章 SELECT 查询进阶", link: "/mysql/ch04" },
            { text: "第五章 聚合函数与分组", link: "/mysql/ch05" },
            { text: "第六章 多表连接（JOIN）", link: "/mysql/ch06" },
            { text: "第七章 索引原理与优化", link: "/mysql/ch07" },
            { text: "第八章 视图、存储过程与触发器", link: "/mysql/ch08" },
            { text: "第九章 事务与锁机制", link: "/mysql/ch09" },
            { text: "第十章 用户管理与权限控制", link: "/mysql/ch10" },
            { text: "第十一章 备份与恢复", link: "/mysql/ch11" },
            { text: "第十二章 日志与监控", link: "/mysql/ch12" },
            { text: "第十三章 查询优化器深度解析", link: "/mysql/ch13" },
            { text: "第十四章 分库分表策略", link: "/mysql/ch14" },
            { text: "第十五章 主从复制与读写分离", link: "/mysql/ch15" },
            { text: "第十六章 高可用集群架构", link: "/mysql/ch16" },
            { text: "第十七章 性能调优实战", link: "/mysql/ch17" },
            { text: "第十八章 安全加固与审计", link: "/mysql/ch18" },
            { text: "第十九章 电商系统数据库设计", link: "/mysql/ch19" },
            { text: "第二十章 社交平台数据库设计", link: "/mysql/ch20" },
            { text: "第二十一章 数据迁移与版本升级", link: "/mysql/ch21" },
            { text: "第二十二章 云数据库服务对比与选型", link: "/mysql/ch22" },
            { text: "第二十三章 DBA日常工作与故障排查", link: "/mysql/ch23" },
          ],
        },
      ],

      "/network-protocol/": [
        {
          text: "网络协议 完全教程",
          items: [
            { text: "第0章 网络协议概览", link: "/network-protocol/ch00" },
            {
              text: "第一章 协议是什么——通信的本质问题",
              link: "/network-protocol/ch01",
            },
            {
              text: "第二章 为什么要分层——OSI 与 TCP/IP 模型",
              link: "/network-protocol/ch02",
            },
            {
              text: "第三章 比特如何上路——物理层与数据链路层",
              link: "/network-protocol/ch03",
            },
            {
              text: "第四章 IP——让数据包穿越互联网",
              link: "/network-protocol/ch04",
            },
            {
              text: "第五章 封装的艺术——数据从应用到网线的旅程",
              link: "/network-protocol/ch05",
            },
            { text: "第六章 网络诊断工具箱", link: "/network-protocol/ch06" },
            {
              text: "第七章 UDP——最小化的传输层",
              link: "/network-protocol/ch07",
            },
            {
              text: "第八章 TCP 基础——连接的一生",
              link: "/network-protocol/ch08",
            },
            {
              text: "第九章 TCP 的可靠性机制——序号、确认与重传",
              link: "/network-protocol/ch09",
            },
            {
              text: "第十章 TCP 拥塞控制——网络的自我保护",
              link: "/network-protocol/ch10",
            },
            {
              text: "第十一章 流量控制与 TCP 进阶特性",
              link: "/network-protocol/ch11",
            },
            {
              text: "第十二章 端口与多路复用——传输层的寻址",
              link: "/network-protocol/ch12",
            },
            {
              text: "第十三章 HTTP 基础——Web 的基石",
              link: "/network-protocol/ch13",
            },
            {
              text: "第十四章 HTTP 深入——缓存、内容协商与 Cookie",
              link: "/network-protocol/ch14",
            },
            {
              text: "第十五章 HTTPS 与 TLS——给 HTTP 穿上铠甲",
              link: "/network-protocol/ch15",
            },
            {
              text: "第十六章 DNS——互联网的通讯录",
              link: "/network-protocol/ch16",
            },
            {
              text: "第十七章 WebSocket——全双工实时通信",
              link: "/network-protocol/ch17",
            },
            {
              text: "第十八章 其他应用层协议——SMTP、FTP、SSH",
              link: "/network-protocol/ch18",
            },
            {
              text: "第十九章 HTTP/2——HTTP 的大修",
              link: "/network-protocol/ch19",
            },
            {
              text: "第二十章 QUIC 与 HTTP/3——从 TCP 到 UDP 的跨越",
              link: "/network-protocol/ch20",
            },
            {
              text: "第二十一章 gRPC 与 Protobuf——高效的 RPC 协议",
              link: "/network-protocol/ch21",
            },
            {
              text: "第二十二章 网络安全协议——防火墙、VPN 与零信任",
              link: "/network-protocol/ch22",
            },
            {
              text: "第二十三章 CDN、Anycast 与大规模网络协议",
              link: "/network-protocol/ch23",
            },
            {
              text: "第二十四章 IoT 协议——MQTT、CoAP 与低功耗网络",
              link: "/network-protocol/ch24",
            },
            {
              text: "第二十五章 网络编程实战与协议设计",
              link: "/network-protocol/ch25",
            },
          ],
        },
      ],

      "/rust/": [
        {
          text: "Rust编程语言教程",
          items: [
            {
              text: "第一章 Rust简介与环境搭建",
              link: "/rust/ch01",
            },
            {
              text: "第二章 变量、可变性与数据类型",
              link: "/rust/ch02",
            },
            {
              text: "第三章 函数与控制流",
              link: "/rust/ch03",
            },
            {
              text: "第四章 所有权（Ownership）——Rust的灵魂",
              link: "/rust/ch04",
            },
            {
              text: "第五章 引用与借用",
              link: "/rust/ch05",
            },
            { text: "第六章 结构体与方法", link: "/rust/ch06" },
            {
              text: "第七章 枚举与模式匹配",
              link: "/rust/ch07",
            },
            {
              text: "第八章 字符串深度解析",
              link: "/rust/ch08",
            },
            {
              text: "第九章 集合类型",
              link: "/rust/ch09",
            },
            {
              text: "第十章 错误处理",
              link: "/rust/ch10",
            },
            {
              text: "第十一章 泛型编程",
              link: "/rust/ch11",
            },
            {
              text: "第十二章 Trait——共享行为的抽象",
              link: "/rust/ch12",
            },
            {
              text: "第十三章 生命周期",
              link: "/rust/ch13",
            },
            {
              text: "第十四章 闭包与迭代器",
              link: "/rust/ch14",
            },
            {
              text: "第十五章 模块系统与Crate",
              link: "/rust/ch15",
            },
            {
              text: "第十六章 智能指针",
              link: "/rust/ch16",
            },
            {
              text: "第十七章 无畏并发",
              link: "/rust/ch17",
            },
            {
              text: "第十八章 面向对象编程的Rust风格",
              link: "/rust/ch18",
            },
            {
              text: "第十九章 模式匹配进阶",
              link: "/rust/ch19",
            },
            {
              text: "第二十章 异步编程基础",
              link: "/rust/ch20",
            },
            {
              text: "第二十一章 异步进阶",
              link: "/rust/ch21",
            },
            {
              text: "第二十二章 宏（Macro）",
              link: "/rust/ch22",
            },
            {
              text: "第二十三章 测试",
              link: "/rust/ch23",
            },
            {
              text: "第二十四章 Cargo与工具链生态",
              link: "/rust/ch24",
            },
            {
              text: "第二十五章 FFI、Unsafe与项目实战总结",
              link: "/rust/ch25",
            },
          ],
        },
      ],

      "/nodejs/": [
        {
          text: "Node.js 完全教程",
          items: [
            {
              text: "第0章 目录与心智模型",
              link: "/nodejs/ch00",
            },
            {
              text: "第一章 启程——Node.js 是什么 & 环境搭建",
              link: "/nodejs/ch01",
            },
            { text: "第二章 模块系统", link: "/nodejs/ch02" },
            { text: "第三章 异步编程（上）", link: "/nodejs/ch03" },
            { text: "第四章 异步编程（下）", link: "/nodejs/ch04" },
            { text: "第五章 npm 与包管理", link: "/nodejs/ch05" },
            { text: "第六章 TypeScript + Node.js", link: "/nodejs/ch06" },
            { text: "Part 1 自测", link: "/nodejs/part1-test" },
            { text: "第七章 文件系统(fs)", link: "/nodejs/ch07" },
            { text: "第八章 Stream", link: "/nodejs/ch08" },
            { text: "第九章 Buffer 与二进制", link: "/nodejs/ch09" },
            { text: "第十章 Events", link: "/nodejs/ch10" },
            { text: "第十一章 网络编程", link: "/nodejs/ch11" },
            { text: "第十二章 子进程与集群", link: "/nodejs/ch12" },
            { text: "第十三章 错误处理与调试", link: "/nodejs/ch13" },
            { text: "Part 2 自测", link: "/nodejs/part2-test" },
            { text: "第十四章 HTTP模块", link: "/nodejs/ch14" },
            { text: "第十五章 Express.js", link: "/nodejs/ch15" },
            { text: "第十六章 Koa.js", link: "/nodejs/ch16" },
            { text: "第十七章 Fastify", link: "/nodejs/ch17" },
            { text: "第十八章 认证与鉴权", link: "/nodejs/ch18" },
            {
              text: "第十九章 RESTful API设计与最佳实践",
              link: "/nodejs/ch19",
            },
            { text: "Part 3 自测", link: "/nodejs/part3-test" },
            { text: "第二十章 性能调优", link: "/nodejs/ch20" },
            { text: "第二十一章 Worker Threads", link: "/nodejs/ch21" },
            { text: "第二十二章 数据库集成", link: "/nodejs/ch22" },
            { text: "第二十三章 微服务架构", link: "/nodejs/ch23" },
            {
              text: "第二十四章 Docker容器化与CI/CD部署",
              link: "/nodejs/ch24",
            },
            { text: "第二十五章 全栈实战", link: "/nodejs/ch25" },
            { text: "Part 4 自测", link: "/nodejs/part4-test" },
            { text: "全书毕业测试", link: "/nodejs/final-test" },
          ],
        },
      ],

      "/agent/": [
        {
          text: "AI Agent 核心实战",
          items: [
            { text: "第0章 AI Agent概览", link: "/agent/ch00" },
            { text: "第一章 什么是AI Agent？", link: "/agent/ch01" },
            { text: "第二章 LLM", link: "/agent/ch02" },
            { text: "第三章 Token与分词", link: "/agent/ch03" },
            { text: "第四章 Embedding", link: "/agent/ch04" },
            { text: "第五章 注意力机制", link: "/agent/ch05" },
            { text: "第六章 Transformer Block", link: "/agent/ch06" },
            { text: "第七章 Prompt Engineering", link: "/agent/ch07" },
            { text: "第八章 推理策略", link: "/agent/ch08" },
            { text: "第九章 Agent架构全景", link: "/agent/ch09" },
            { text: "第十章 环境搭建", link: "/agent/ch10" },
            { text: "第十一章 LCEL", link: "/agent/ch11" },
            { text: "第十二章 Model I/O", link: "/agent/ch12" },
            { text: "第十三章 Prompt模板", link: "/agent/ch13" },
            { text: "第十四章 Memory", link: "/agent/ch14" },
            { text: "第十五章 Tools", link: "/agent/ch15" },
            { text: "第十六章 ReAct范式", link: "/agent/ch16" },
            { text: "第十七章 Function Calling", link: "/agent/ch17" },
            { text: "第十八章 LangGraph入门", link: "/agent/ch18" },
            { text: "第十九章 LangGraph Agent实战", link: "/agent/ch19" },
            { text: "第二十章 持久化与Checkpointer", link: "/agent/ch20" },
            { text: "第二十一章 Human-in-the-Loop", link: "/agent/ch21" },
            { text: "第二十二章 数据连接与加载", link: "/agent/ch22" },
            { text: "第二十三章 RAG进阶", link: "/agent/ch23" },
            { text: "第二十四章 自定义Tool开发", link: "/agent/ch24" },
            { text: "第二十五章 多Agent系统", link: "/agent/ch25" },
            { text: "第二十六章 评估与测试", link: "/agent/ch26" },
            { text: "第二十七章 安全与防护", link: "/agent/ch27" },
            { text: "第二十八章 生产部署", link: "/agent/ch28" },
          ],
        },
      ],

      "/linux-command/": [
        {
          text: "Linux命令行完全教程",
          items: [
            { text: "第0章 Linux命令行全景", link: "/linux-command/ch00" },
            { text: "第一章 走进Linux世界", link: "/linux-command/ch01" },
            { text: "第二章 文件系统导航", link: "/linux-command/ch02" },
            { text: "第三章 文件与目录操作", link: "/linux-command/ch03" },
            { text: "第四章 查看与编辑文件", link: "/linux-command/ch04" },
            { text: "第五章 用户与权限", link: "/linux-command/ch05" },
            { text: "第六章 管道与重定向", link: "/linux-command/ch06" },
            { text: "Part 1 自测", link: "/linux-command/part1-test" },
            { text: "第七章 进程管理", link: "/linux-command/ch07" },
            { text: "第八章 软件包管理", link: "/linux-command/ch08" },
            { text: "第九章 磁盘与存储", link: "/linux-command/ch09" },
            { text: "第十章 用户与组管理", link: "/linux-command/ch10" },
            { text: "第十一章 Systemd与服务管理", link: "/linux-command/ch11" },
            { text: "第十二章 计划任务与自动化", link: "/linux-command/ch12" },
            { text: "第十三章 系统日志与监控", link: "/linux-command/ch13" },
            { text: "Part 2 自测", link: "/linux-command/part2-test" },
            { text: "第十四章 网络基础命令", link: "/linux-command/ch14" },
            { text: "第十五章 SSH远程访问", link: "/linux-command/ch15" },
            { text: "第十六章 防火墙与安全", link: "/linux-command/ch16" },
            { text: "第十七章 Web服务搭建", link: "/linux-command/ch17" },
            { text: "第十八章 下载与API调用", link: "/linux-command/ch18" },
            { text: "第十九章 DNS与域名解析", link: "/linux-command/ch19" },
            { text: "Part 3 自测", link: "/linux-command/part3-test" },
            { text: "第二十章 Shell脚本入门", link: "/linux-command/ch20" },
            { text: "第二十一章 Shell脚本进阶", link: "/linux-command/ch21" },
            {
              text: "第二十二章 文本处理三剑客——grep、sed、awk",
              link: "/linux-command/ch22",
            },
            {
              text: "第二十三章 高级文本处理与正则表达式",
              link: "/linux-command/ch23",
            },
            {
              text: "第二十四章 性能调优与故障排查",
              link: "/linux-command/ch24",
            },
            {
              text: "第二十五章 Docker容器与Linux现代化",
              link: "/linux-command/ch25",
            },
            { text: "Part 4 自测", link: "/linux-command/part4-test" },
            { text: "全书毕业测试", link: "/linux-command/final-test" },
          ],
        },
      ],

      "/sqlite/": [
        {
          text: "SQLite 完全教程",
          items: [
            { text: "第一章 认识 SQLite", link: "/sqlite/ch01" },
            { text: "第二章 安装与工具链", link: "/sqlite/ch02" },
            {
              text: "第三章 SQL 基础（上）—— DDL 表结构设计",
              link: "/sqlite/ch03",
            },
            {
              text: "第四章 SQL 基础（中）—— DML 增删改查",
              link: "/sqlite/ch04",
            },
            {
              text: "第五章 SQL 基础（下）—— JOIN、子查询与聚合",
              link: "/sqlite/ch05",
            },
            { text: "第六章 数据类型与类型亲和性", link: "/sqlite/ch06" },
            { text: "第七章 约束与索引", link: "/sqlite/ch07" },
            { text: "第八章 事务与 ACID", link: "/sqlite/ch08" },
            { text: "第九章 视图、触发器与 CTE", link: "/sqlite/ch09" },
            {
              text: "第十章 Flutter 集成（一）——sqflite 上手实战",
              link: "/sqlite/ch10",
            },
            {
              text: "第十一章 Flutter 集成（二）——Drift 类型安全 ORM",
              link: "/sqlite/ch11",
            },
            {
              text: "第十二章 FTS5：让SQLite变身Elasticsearch（迷你版）",
              link: "/sqlite/ch12",
            },
            {
              text: "第十三章 JSON1：让SQLite变身MongoDB（迷你版）",
              link: "/sqlite/ch13",
            },
            {
              text: "第十四章 R-Tree：让SQLite变身PostGIS（迷你版）",
              link: "/sqlite/ch14",
            },
            { text: "第十五章 虚拟表与UDF", link: "/sqlite/ch15" },
            { text: "第十六章 窗口函数与递归CTE", link: "/sqlite/ch16" },
            { text: "第十七章 备份恢复", link: "/sqlite/ch17" },
            { text: "第十八章 SQLite 内部原理", link: "/sqlite/ch18" },
            { text: "第十九章 WAL 模式深度解析", link: "/sqlite/ch19" },
            { text: "第二十章 性能调优", link: "/sqlite/ch20" },
            { text: "第二十一章 现代生态", link: "/sqlite/ch21" },
            {
              text: "第二十二章 实战——Flutter 笔记应用完整项目",
              link: "/sqlite/ch22",
            },
          ],
        },
      ],
    },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/wangxiangnan/wangxiangnan.github.io",
      },
    ],
  },
  outDir: "dist",
  srcDir: "src",
  mermaid: {
    theme: "light",
    themeVariables: {
      fontSize: "16px",
      fontFamily: "system-ui, sans-serif",
      primaryColor: "#f0f7ff",
      primaryTextColor: "#333",
      primaryBorderColor: "#4a90d9",
      mainBkg: "#f0f7ff",
      nodeBorder: "#4a90d9",
      lineColor: "#4a90d9",
      edgeLabelBackground: "#ffffff",
      // 子图（虚拟机/容器对比、SSH 转发分块）
      clusterBkg: "#fafafa",
      clusterBorder: "#cccccc",
      titleColor: "#333",
      // 注释块（各类图底部说明与 sequence/state 的 Note）
      noteBkgColor: "#fafafa",
      noteBorderColor: "#cccccc",
      noteTextColor: "#666",
      // 时序图
      actorBkg: "#f0f7ff",
      actorBorder: "#4a90d9",
      actorTextColor: "#333",
      actorLineColor: "#999999",
      signalColor: "#4a90d9",
      signalTextColor: "#333",
      labelBoxBkgColor: "#f0f7ff",
      labelBoxBorderColor: "#4a90d9",
      labelTextColor: "#333",
      loopTextColor: "#333",
      activationBkgColor: "#f0f7ff",
      activationBorderColor: "#4a90d9",
    },
    flowchart: { curve: "linear", wrappingWidth: 460 },
  },
});
