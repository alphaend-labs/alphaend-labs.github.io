/* 中文文案。key 对应 index.html 中的 data-i18n / data-i18n-html。
   英文文案是 index.html 里的原文，无需在此重复。
   值中带 HTML 标签的，对应元素要用 data-i18n-html。 */
window.I18N_ZH = {
  "doc.title": "AlphaEnd Labs — 量化因子研究",
  "doc.desc": "AlphaEnd Labs —— 一个十人研究实验室，用大语言模型做量化因子挖掘。",

  "nav.about": "关于",
  "nav.research": "研究",
  "nav.systems": "系统",
  "nav.approach": "方法",
  "nav.contact": "联系",

  "hero.eyebrow": "LLM 驱动的量化因子研究",
  "hero.title": "噪声的尽头，<br><span class=\"accent\">是 Alpha 的开始。</span>",
  "hero.lead": "AlphaEnd Labs 用大语言模型做量化因子挖掘 —— 广搜索、严筛选，只保留能在样本外存活下来的信号。",
  "hero.meta": "十人研究实验室 · 方法开源，Alpha 自留。",

  "band.cap": "噪声 → 信号",

  "about.label": "关于",
  "about.h2": "我们挖掘穿过噪声之后，依然成立的信号。",
  "about.p1": "AlphaEnd Labs 是一个十人规模的研究实验室，构建把原始市场数据变成可落地 Alpha 的系统。当前的重心是 LLM 驱动的因子挖掘：训练会写因子的模型，在结构化的质量门槛下生成、变异并交叉假设，再蒸馏成一个紧凑的低相关 Alpha 库，并以交易台的标准去检验它们。",
  "about.p2": "<span class=\"accent\">我们认为量化本该更开放 —— 工具被共享，这个领域才会往前走，哪怕 Alpha 本身不共享。</span>所以我们开源方法，而不是结果：代码、模型和论文都公开，跑起来，挖你自己的 Alpha。",

  "research.label": "研究",
  "research.h2": "论文与开源模型。",
  "research.r1.meta": "论文 · arXiv 2612.23219 · 模型",
  "research.r1.p": "一个 4B 的单体智能体，在与市场的交互中学会挖 Alpha：把自己的交互历史总结成 alpha-skills，再以此做自己的老师，逐 token 自蒸馏；部署时不需要多智能体编排，也不需要外部记忆。在 CSI500 的未见种子上，窗口外年化超额收益仍有 0.407（IR 3.66），而前沿大模型驱动的基线都转为负值。",
  "research.r1.paper": "论文 →",
  "research.r1.model": "模型 →",
  "research.r2.meta": "技术报告 · 模型 · 评测",
  "research.r2.p": "在 Qwen3.8-27B 上微调的因子挖掘模型：把研究想法写成可执行的因子，并讲清楚它是怎么构造的。三个变体各用 200 条样本训练，分别来自研报、因子库和经回测筛选的强模型蒸馏，从公式知识、答案质量和 Qlib 回测三方面评测。各变体在不同维度上超过基座，没有哪个全面领先。",
  "research.r2.report": "技术报告（PDF）→",
  "research.r2.models": "模型 →",
  "research.r2.bench": "评测集 →",

  "systems.label": "系统",
  "systems.h2": "我们在开发什么。",
  "systems.c1.meta": "因子挖掘 · 开源",
  "systems.c1.p": "LLM 驱动的因子挖掘闭环。模型提出假设，并写成可执行的因子；每个候选都要过严格门槛和随机对照，只有跨年份、在样本外依然成立的信号才进入因子库，入库之后还会持续监控衰减。自带模型和数据，挖你自己的 Alpha。",
  "systems.c1.go": "运行闭环 →",
  "systems.c2.meta": "契约层 · 开源 · Apache-2.0",
  "systems.c2.p": "建在 Qlib 之上的契约层和模型评测台，让 A 股上的因子实验和模型实验可比较、可审计、可复现。每次对比都锁定口径并留下指纹，回测能和 Qlib 自己的回测对账，前视偏差的防线默认拒绝，算子注册表专为机器生成的因子而建。",
  "systems.c2.go": "在 GitHub 上查看 →",
  "systems.c3.meta": "评测 · 开源 · Apache-2.0",
  "systems.c3.p": "面向 LLM 因子挖掘的评测集：250 道中文题，分三档——公式知识、结构化改写和开放式挖掘——用公式匹配、LLM 评审和基于 alpha-kernel 的 Qlib 回测打分。支持 OpenAI 兼容 API，也支持本地 Hugging Face 和 ModelScope 权重。",
  "systems.c3.go": "运行评测 →",
  "systems.roadmap": "接下来 —— 日内因子、组合构建，以及端到端执行。",

  "approach.label": "方法",
  "approach.h2": "讲方法，不讲故事。",
  "approach.p1.h": "广度",
  "approach.p1.p": "一个想法能跑出来的概率本来就很低，这是量化研究的常态。所以差距不在谁的点子更妙，而在同样的时间里，谁能把假设空间铺得更开、验证得更快。",
  "approach.p2.h": "纪律",
  "approach.p2.p": "想法一多，噪声也跟着多。回测好看只是入场券，还得看它换个时段、换个票池成不成立，是不是已有信号的另一种写法。留下的应当彼此独立、能互相补位。",
  "approach.p3.h": "样本外",
  "approach.p3.p": "漂亮的回测大多是反复试出来的。研究时能看的数据和验收数据必须分开，验收区间定稿前一次都不碰 —— 否则报出来的不是收益，是过拟合的程度。",

  "foot.big": "噪声的尽头，<br><span class=\"accent\">是 Alpha 的开始。</span>",
  "foot.copyright": "© 2026 AlphaEnd Labs"
};
