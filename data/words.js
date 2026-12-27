// 《28版启航红宝书 · 考研英语词汇分频速记》结构化词库
// 全书40单元架构：常考词 (Unit 01-17) | 偶考词 (Unit 18-30) | 未考词 (Unit 31-40)
window.KAOYAN_UNITS = Array.from({ length: 40 }, (_, idx) => {
  const num = idx + 1;
  const code = String(num).padStart(2, '0');
  let category = '常考词';
  if (num >= 18 && num <= 30) category = '偶考词';
  else if (num >= 31) category = '未考词';
  return {
    unit: num,
    title: `Unit ${code}`,
    category
  };
});

window.KAOYAN_WORDS = [
  // ==================== Unit 01 · Page 003 ====================
  // 词根组：-ced-/-ceed-/-cess-: 行走，前进
  {
    id: "u01_001_precede",
    unit: 1,
    page: 3,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "precede",
    entries: [
      { phonetic: "[prɪ'siːd]", meaning: "v. 先于；走在……前面" }
    ],
    memory: "pre（在前）+ ced（行走）+ e → 走在前面 → 先于",
    derivatives: "precedent ['presɪdənt] n. 实例；先例；常规  precedence ['presɪdəns] n. 优先；优先权  unprecedented [ʌn'presɪdentɪd] a. 史无前例的  preceding [prɪ'siːdɪŋ] a. 前面的",
    phrases: "precede him out of the classroom 先他一步走出教室",
    synonyms: "",
    exam: {
      en: "Such a slowdown usually precedes a boom.",
      source: "2004年",
      zh: "这种滑坡之后往往是经济繁荣。"
    }
  },
  {
    id: "u01_002_procedure",
    unit: 1,
    page: 3,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "procedure",
    entries: [
      { phonetic: "[prə'siːdʒə(r)]", meaning: "n. 程序；手续；步骤；手术" }
    ],
    memory: "pro（向前）+ ced（行走）+ ure（名词后缀）→ 按顺序向前推进 → 程序；步骤",
    derivatives: "",
    phrases: "hiring procedures 招聘流程  the procedure for applying for a visa 签证手续  standard procedure 标准步骤  a surgical procedure 外科手术",
    synonyms: "process/step 步骤  operation 手术",
    exam: {
      en: "What might be an effect of ERA's unjustified dismissal procedures?",
      source: "2022年英语一",
      zh: "《雇佣关系法》中的不合理解雇程序可能会产生什么影响？"
    }
  },
  {
    id: "u01_003_proceed",
    unit: 1,
    page: 3,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "proceed",
    entries: [
      { phonetic: "[prə'siːd]", meaning: "v. 行进；前往；进行  n. 收入；收益" }
    ],
    memory: "pro（向前）+ ceed（行走）→ 向前走 → 行进",
    derivatives: "proceedings [prə'siːdɪŋz] n. 进程；诉讼；正式记录",
    phrases: "proceed to London 前往伦敦  the proceeds of the state's emissions-permit auctions 州（碳）排放许可证拍卖的收益",
    synonyms: "advance/progress 行进  revenue/income/earnings 收入",
    exam: {
      en: "How does your reading proceed?",
      source: "2015年英语一",
      zh: "你的阅读是如何进行的？"
    }
  },
  {
    id: "u01_004_process",
    unit: 1,
    page: 3,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "process",
    entries: [
      { phonetic: "['prəʊses]", meaning: "v. 处理；加工  n. 步骤；过程" }
    ],
    memory: "pro（向前）+ cess（前进）→ 使事务向前行进 → 处理",
    derivatives: "procession [prə'seʃn] n. 队列；行列",
    phrases: "process information 处理 / 加工信息  a scientific process 科学进程",
    synonyms: "",
    exam: {
      en: "The process is cumbersome, expensive, and unreliable.",
      source: "2019年英语二",
      zh: "这一过程不仅烦琐耗时、成本高昂，而且不可靠。"
    }
  },
  {
    id: "u01_005_access",
    unit: 1,
    page: 3,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "access",
    entries: [
      { phonetic: "['ækses]", meaning: "v. 访问；进入  n. 进入权；使用权；通道" }
    ],
    memory: "ac（来）+ cess（行走）→ 走过来 → 进入",
    derivatives: "accessible [ək'sesəbl] a. 可接近的；可进入的  accessibility [əkˌsesə'bɪləti] n. 易于接近性；可及性",
    phrases: "access bank accounts 进入银行账户  easy access to science 对科学知识的便捷获取  access to buildings 进入建筑物的通道",
    synonyms: "",
    exam: {
      en: "Accessing databases is essential to researchers.",
      source: "2025年英语一",
      zh: "访问数据库对于研究人员来说至关重要。"
    }
  },

  // ==================== Unit 01 · Page 004 ====================
  {
    id: "u01_006_excess",
    unit: 1,
    page: 4,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "excess",
    entries: [
      { phonetic: "['ekses]", meaning: "a. 过度的；额外的" },
      { phonetic: "[ɪk'ses]", meaning: "n. 超过；过度；过量" }
    ],
    memory: "ex（超出）+ cess（行走）→ 走路超出界限 → 过度；过量",
    derivatives: "exceed [ɪk'siːd] v. 超过；超越",
    phrases: "global excess demand 全球过度的需求  an excess of supply over demand 供过于求",
    synonyms: "",
    exam: {
      en: "This means that, for the first time, there will be an excess of boys in those crucial years when they are searching for a mate.",
      source: "2000年",
      zh: "这意味着到了男孩寻找伴侣的关键年龄，将首次出现男孩过剩现象。"
    }
  },
  {
    id: "u01_007_excessive",
    unit: 1,
    page: 4,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "excessive",
    entries: [
      { phonetic: "[ɪk'sesɪv]", meaning: "a. 过度的；过分的" }
    ],
    memory: "",
    derivatives: "excessively [ɪk'sesɪvli] ad. 过分地；过量地",
    phrases: "excessive drinking 过度饮酒  excessive profits 超额利润",
    synonyms: "",
    exam: {
      en: "One is the excessive costs of a legal education.",
      source: "2014年英语一",
      zh: "其一是法律教育费用过高。"
    }
  },
  {
    id: "u01_008_succession",
    unit: 1,
    page: 4,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "succession",
    entries: [
      { phonetic: "[sək'seʃn]", meaning: "n. 一连串；一系列；继任" }
    ],
    memory: "suc（下）+ cess（行走）+ ion（名词后缀）→ 一个接一个走下去 → 继任",
    derivatives: "succeed [sək'siːd] v. 接替；继任；随后出现  successor [sək'sesə(r)] n. 接替者；接替的事物",
    phrases: "in quick succession 接连不断  succession plans 继任计划",
    synonyms: "",
    exam: {
      en: "The art market had witnessed a succession of victories.",
      source: "2010年英语二",
      zh: "艺术品市场已经见证了一系列的胜利。"
    }
  },
  {
    id: "u01_009_successive",
    unit: 1,
    page: 4,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "successive",
    entries: [
      { phonetic: "[sək'sesɪv]", meaning: "a. 相继的；连续的" }
    ],
    memory: "",
    derivatives: "",
    phrases: "successive governments 历届政府  for three successive days 连续三天",
    synonyms: "continuous/consecutive/in a row 持续的，不间断的",
    exam: {
      en: "Across the Atlantic came successive groups of Englishmen, Frenchmen, Germans, Scots, Irishmen, Dutchmen, Swedes, and many others.",
      source: "2015年英语一",
      zh: "成群的英格兰人、法国人、德国人、苏格兰人、爱尔兰人、荷兰人、瑞典人和许多其他民族的人络绎不绝地横穿过大西洋。"
    }
  },
  {
    id: "u01_010_predecessor",
    unit: 1,
    page: 4,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "predecessor",
    entries: [
      { phonetic: "['priːdɪsesə(r)]", meaning: "n. 前任；前辈" }
    ],
    memory: "pre（在前）+ de（离开）+ cess（行走）+ or（名词后缀）→ 先前离开职位的人 → 前任",
    derivatives: "",
    phrases: "follow in one's predecessor's footsteps 步前任后尘  millennial predecessors 千禧前辈们",
    synonyms: "",
    exam: {
      en: "Compared with their predecessors, today's CEOs are required to operate more globalized companies.",
      source: "2020年英语二",
      zh: "与他们的前辈们相比，如今的首席执行官们被要求运营更加全球化的公司。"
    }
  },
  {
    id: "u01_011_recession",
    unit: 1,
    page: 4,
    category: "常考词",
    rootGroup: "-ced-/-ceed-/-cess-: 行走，前进",
    word: "recession",
    entries: [
      { phonetic: "[rɪ'seʃn]", meaning: "n. 经济衰退；退后；撤回" }
    ],
    memory: "re（向后）+ cess（行走）+ ion（名词后缀）→ 倒退行走，引申为“经济衰退”",
    derivatives: "",
    phrases: "economic recession 经济衰退  the gradual recession of the pain 疼痛感渐渐减轻",
    synonyms: "depression/decline/downturn/slump 衰退",
    exam: {
      en: "They blame it on the manufacturing recession.",
      source: "2017年英语二",
      zh: "他们把这归咎于制造业的衰退。"
    }
  },

  // ==================== Unit 01 · Page 005 ====================
  // 词根组：-clus-/-clud-/-clos-: 关闭
  {
    id: "u01_012_exclude",
    unit: 1,
    page: 5,
    category: "常考词",
    rootGroup: "-clus-/-clud-/-clos-: 关闭",
    word: "exclude",
    entries: [
      { phonetic: "[ɪk'skluːd]", meaning: "v. 把……排除在外；不包括" }
    ],
    memory: "ex（向外）+ clud（关闭）+ e → 关在外面 → 把……排除在外",
    derivatives: "exclusion [ɪk'skluːʒn] n. 排斥；被排除在外的人（或事物）",
    phrases: "exclude many individuals 排除许多个体  exclude A from B 把 A 排除在 B 之外",
    synonyms: "rule out/eliminate 排除",
    exam: {
      en: "You are now excluded from the work environment that offers purpose and structure in your life.",
      source: "2014年英语一",
      zh: "你已被排除在那个能为你的生活提供目标和秩序的工作环境之外了。"
    }
  },
  {
    id: "u01_013_exclusive",
    unit: 1,
    page: 5,
    category: "常考词",
    rootGroup: "-clus-/-clud-/-clos-: 关闭",
    word: "exclusive",
    entries: [
      { phonetic: "[ɪk'skluːsɪv]", meaning: "a. 独占的；排他的；专有的；高级的" }
    ],
    memory: "ex（向外）+ clus（关闭）+ ive（形容词后缀）→ 对外关闭的 → 独占的；排他的",
    derivatives: "exclusively [ɪk'skluːsɪvli] ad. 仅仅；单独地；专门地",
    phrases: "an exclusive study of American history 一项关于美国历史的独家研究  exclusive rights 专有权  an exclusive hotel 高级旅馆",
    synonyms: "",
    exam: {
      en: "A different and not mutually exclusive prediction holds that the future will be a wasteland of a different sort, one measured by purposelessness.",
      source: "2017年英语二",
      zh: "另一种不同但并不矛盾的预测是，未来将是另一种荒芜之地，一种以人生无目标为标志的荒芜。"
    }
  },
  {
    id: "u01_014_inclusive",
    unit: 1,
    page: 5,
    category: "常考词",
    rootGroup: "-clus-/-clud-/-clos-: 关闭",
    word: "inclusive",
    entries: [
      { phonetic: "[ɪn'kluːsɪv]", meaning: "a. 包容广阔的；范围广泛的" }
    ],
    memory: "in（进入）+ clus（关闭）+ ive（形容词后缀）→ 能够将很多东西关入内部的 → 包容广阔的",
    derivatives: "",
    phrases: "more inclusive strategies and a broader vision 更广泛的策略和更远大的视野",
    synonyms: "",
    exam: {
      en: "For one thing, conversations about wildfires need to be more inclusive.",
      source: "2017年英语二",
      zh: "首先，关于森林大火的讨论应该更具包容性。"
    }
  },
  {
    id: "u01_015_conclude",
    unit: 1,
    page: 5,
    category: "常考词",
    rootGroup: "-clus-/-clud-/-clos-: 关闭",
    word: "conclude",
    entries: [
      { phonetic: "[kən'kluːd]", meaning: "v. 得出结论；（使）结束" }
    ],
    memory: "con（加强）+ clud（关闭）+ e → 完全关闭 → 得出结论；（使）结束",
    derivatives: "",
    phrases: "conclude from 从……中得出结论  concluding paragraphs 结尾段落",
    synonyms: "",
    exam: {
      en: "That fall, they concluded the survey in Fort Bridger, Wyoming.",
      source: "2023年英语一",
      zh: "那年秋天，他们在怀俄明州的布里奇堡结束了勘察活动。"
    }
  },
  {
    id: "u01_016_conclusion",
    unit: 1,
    page: 5,
    category: "常考词",
    rootGroup: "-clus-/-clud-/-clos-: 关闭",
    word: "conclusion",
    entries: [
      { phonetic: "[kən'kluːʒn]", meaning: "n. 结论；结束" }
    ],
    memory: "",
    derivatives: "conclusive [kən'kluːsɪv] a. 结论性的；确凿的",
    phrases: "draw/reach/arrive at a conclusion 得出结论  in conclusion 总之  at the conclusion of a restaurant meal 在餐厅用餐结束时",
    synonyms: "",
    exam: {
      en: "The panel then informally accepted several general conclusions, although some details have not been settled.",
      source: "1999年",
      zh: "随后，该小组非正式地接受了几项一般性结论，但是有些细节尚无定论。"
    }
  },

  // ==================== Unit 01 · Page 006-007 ====================
  // 词根组：-duc-/-duct-: 引导；带来
  {
    id: "u01_017_reduce",
    unit: 1,
    page: 6,
    category: "常考词",
    rootGroup: "-duc-/-duct-: 引导；带来",
    word: "reduce",
    entries: [
      { phonetic: "[rɪ'djuːs]", meaning: "v. 减少；降低；使陷入" }
    ],
    memory: "re（回）+ duc（引导）+ e → 往回引导使之退缩 → 减少",
    derivatives: "",
    phrases: "reduce stress 减轻压力  reduce costs 降低成本  reduce a family from solidly middle class to newly poor 使一个中等收入家庭沦落至贫困",
    synonyms: "decrease/drop/decline/lower/lessen 减少",
    exam: {
      en: "It is not telling people to cut out roast foods entirely, but to reduce their lifetime intake.",
      source: "2020年英语一",
      zh: "这并非建议人们完全杜绝烧烤食品，而是降低终身摄入量。"
    }
  },
  {
    id: "u01_018_reduction",
    unit: 1,
    page: 6,
    category: "常考词",
    rootGroup: "-duc-/-duct-: 引导；带来",
    word: "reduction",
    entries: [
      { phonetic: "[rɪ'dʌkʃn]", meaning: "n. 减少；下降；缩小" }
    ],
    memory: "",
    derivatives: "reductionism [rɪ'dʌkʃənɪzəm] n. 简化论；还原论",
    phrases: "a severe reduction in revenue 收入大幅减少  cost reduction 成本削减",
    synonyms: "decrease/drop/decline/shrinkage 减少",
    exam: {
      en: "The aircraft consumed as much as 15% less fuel (coupled with a reduction in carbon-dioxide output).",
      source: "2010年英语二",
      zh: "飞机燃油消耗量最高减少了 15%（同时二氧化碳的排放量也有所减少）。"
    }
  },
  {
    id: "u01_019_conduct",
    unit: 1,
    page: 6,
    category: "常考词",
    rootGroup: "-duc-/-duct-: 引导；带来",
    word: "conduct",
    entries: [
      { phonetic: "['kɒndʌkt]", meaning: "n. 行为；举止" },
      { phonetic: "[kən'dʌkt]", meaning: "v. 进行；引导" }
    ],
    memory: "con（共同）+ duct（引导）→ 共同引导 → 进行；引导",
    derivatives: "conductor [kən'dʌktə(r)] n. 导体；指挥",
    phrases: "the code of conduct 行为准则  conduct sb. through a process 引导某人完成某个流程",
    synonyms: "perform/carry out/undertake/execute 进行；执行",
    exam: {
      en: "He studied the results of 9,323 MBA interviews conducted by 31 admissions officers.",
      source: "2013年英语一",
      zh: "他研究了由 31 位招生人员进行的 9 323 场 MBA 面试的结果。"
    }
  },
  {
    id: "u01_020_production",
    unit: 1,
    page: 6,
    category: "常考词",
    rootGroup: "-duc-/-duct-: 引导；带来",
    word: "production",
    entries: [
      { phonetic: "[prə'dʌkʃn]", meaning: "n. 生产；产量；制作" }
    ],
    memory: "pro（向前）+ duct（引导）+ ion（名词后缀）→ 通过引导使某物出现的过程 → 生产",
    derivatives: "produce [prə'djuːs] v. 生产；制造；培养  product ['prɒdʌkt] n. 产品；产物；制品",
    phrases: "food production 粮食生产  a decline/an increase in production 产量的下降 / 上升  film production 电影制作",
    synonyms: "",
    exam: {
      en: "So disciplines acquire a monopoly not just over the production of knowledge, but also over the production of the producers of knowledge.",
      source: "2011年英语一",
      zh: "因此，各个学科不仅垄断了知识生产，还垄断了知识生产者的培养过程。"
    }
  },
  {
    id: "u01_021_productive",
    unit: 1,
    page: 6,
    category: "常考词",
    rootGroup: "-duc-/-duct-: 引导；带来",
    word: "productive",
    entries: [
      { phonetic: "[prə'dʌktɪv]", meaning: "a. 有效益的；富有成效的；多产的" }
    ],
    memory: "",
    derivatives: "",
    phrases: "remain dazzlingly productive 保持惊人高效 / 高产的状态  a productive meeting 有成效的会议",
    synonyms: "fruitful/effective/constructive 有效的",
    exam: {
      en: "They're more productive, more creative, and willing to take greater risks.",
      source: "2016年英语二",
      zh: "他们更高效，更有创造力，并且愿意承担更大的风险。"
    }
  },
  {
    id: "u01_022_productivity",
    unit: 1,
    page: 7,
    category: "常考词",
    rootGroup: "-duc-/-duct-: 引导；带来",
    word: "productivity",
    entries: [
      { phonetic: "[ˌprɒdʌk'tɪvəti]", meaning: "n. 生产率；生产效率" }
    ],
    memory: "",
    derivatives: "",
    phrases: "improve/boost/raise productivity 提高生产率  productivity growth 生产率增长",
    synonyms: "",
    exam: {
      en: "Those laws act as a constraint on firm productivity and therefore on workers' wages.",
      source: "2022年英语一",
      zh: "这些法律会限制企业的生产效率，从而限制员工的薪资。"
    }
  },
  {
    id: "u01_023_reproduce",
    unit: 1,
    page: 7,
    category: "常考词",
    rootGroup: "-duc-/-duct-: 引导；带来",
    word: "reproduce",
    entries: [
      { phonetic: "[ˌriːprə'djuːs]", meaning: "v. 再生产；复制；繁殖" }
    ],
    memory: "re（再）+ pro（向前）+ duc（引导）+ e → 再生产",
    derivatives: "reproduction [ˌriːprə'dʌkʃn] n. 复制；繁殖",
    phrases: "",
    synonyms: "",
    exam: {
      en: "Just how people think is still far too complex to be understood, let alone reproduced.",
      source: "2019年英语一",
      zh: "人类的思维方式仍然极为复杂，难以理解，更不要说复制了。"
    }
  },

  // ==================== Unit 01 · Page 007-009 ====================
  // 词根组：-fer-: 带来；拿；承担
  {
    id: "u01_024_differ",
    unit: 1,
    page: 7,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "differ",
    entries: [
      { phonetic: "['dɪfə(r)]", meaning: "v. 相异；不同；持不同看法" }
    ],
    memory: "dif（分开）+ fer（带来）→ 分开带来，产生差异 → 不同；持不同看法",
    derivatives: "difference ['dɪfrəns] n. 差异；不同  different ['dɪfrənt] a. 有差异的；不同的",
    phrases: "differ from 与……不同  differ with sb. on/about/over sth. 在某事上与某人意见不同",
    synonyms: "vary 相异  disagree 持不同看法",
    exam: {
      en: "Although these methods differ, the main principles remain the same.",
      source: "2024年英语一",
      zh: "尽管这些方法有所不同，但基本原理是相同的。"
    }
  },
  {
    id: "u01_025_differentiate",
    unit: 1,
    page: 7,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "differentiate",
    entries: [
      { phonetic: "[ˌdɪfə'renʃieɪt]", meaning: "v. 区分；（使）不同" }
    ],
    memory: "",
    derivatives: "",
    phrases: "differentiate us from animals 使我们与动物区分开来  differentiate right from wrong 明辨是非",
    synonyms: "distinguish/discriminate/tell apart 区分",
    exam: {
      en: "Previous studies on CSR have had trouble differentiating these effects because consumers can be affected by all three.",
      source: "2016年英语一",
      zh: "之前与企业社会责任相关的研究未能成功区分这几种效应，因为消费者可能会被这三者共同影响。"
    }
  },
  {
    id: "u01_026_indifferent",
    unit: 1,
    page: 7,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "indifferent",
    entries: [
      { phonetic: "[ɪn'dɪfrənt]", meaning: "a. 漠不关心的；不感兴趣的" }
    ],
    memory: "in（不）+ dif（分开）+ fer（带来）+ ent（形容词后缀）→ 不想分开携带，不关心差异 → 漠不关心的；不感兴趣的",
    derivatives: "indifference [ɪn'dɪfrəns] n. 冷漠",
    phrases: "indifferent to the achievement gap 对成就差距漠不关心  indifferent to consequences 不顾后果",
    synonyms: "unconcerned/uninterested/cold/distant 漠不关心的；不感兴趣的",
    exam: {
      en: "In a workplace that's fundamentally indifferent to your life and its meaning, office speak can help you figure out how you relate to your work.",
      source: "2015年英语二",
      zh: "在一个对你的生活及其意义漠不关心的工作环境中，办公室用语可以帮助你弄清楚自己与工作之间的关系。"
    }
  },
  {
    id: "u01_027_fertile",
    unit: 1,
    page: 8,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "fertile",
    entries: [
      { phonetic: "['fɜːtaɪl]", meaning: "a. 肥沃的；富饶的；可繁殖的" }
    ],
    memory: "fert（=fer，带来）+ ile（形容词后缀）→ 带得多的 → 富饶的",
    derivatives: "fertility [fə'tɪləti] n. 富饶；丰产",
    phrases: "fertile soil 肥沃的土壤  a fertile region 富饶的地区  a fertile animal 可繁殖的动物",
    synonyms: "",
    exam: {
      en: "They bring in more fertile soil.",
      source: "1998年",
      zh: "它们带来更肥沃的土地。"
    }
  },
  {
    id: "u01_028_infer",
    unit: 1,
    page: 8,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "infer",
    entries: [
      { phonetic: "[ɪn'fɜː(r)]", meaning: "v. 推断；推理；暗示" }
    ],
    memory: "in（进入）+ fer（带来）→ 将信息带入逻辑中 → 推断；推理",
    derivatives: "inference ['ɪnfərəns] n. 推断；推理；结论",
    phrases: "",
    synonyms: "deduce/speculate 推断  imply/suggest/hint 暗示",
    exam: {
      en: "What can be inferred about modern firefighting?",
      source: "2026年英语一",
      zh: "关于现代消防工作，可以推断出什么？"
    }
  },
  {
    id: "u01_029_preference",
    unit: 1,
    page: 8,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "preference",
    entries: [
      { phonetic: "['prefrəns]", meaning: "n. 偏爱；爱好；喜爱；偏爱的事物" }
    ],
    memory: "pre（预先）+ fer（拿）+ ence（名词后缀）→ 让你先拿 → 偏爱",
    derivatives: "prefer [prɪ'fɜː(r)] v. 较喜欢；喜欢……多于……",
    phrases: "preference for big words 偏爱用华丽辞藻",
    synonyms: "tendency/inclination/partiality/favo(u)ritism 偏爱",
    exam: {
      en: "Thinking too much can also harm our ability to form preferences.",
      source: "2021年英语二",
      zh: "思虑过度也会削弱我们形成偏好的能力。"
    }
  },
  {
    id: "u01_030_preferable",
    unit: 1,
    page: 8,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "preferable",
    entries: [
      { phonetic: "['prefrəbl]", meaning: "a. 更可取的；更适合的" }
    ],
    memory: "",
    derivatives: "preferably ['prefrəbli] ad. 更可取地；更合适地",
    phrases: "",
    synonyms: "superior 更优的",
    exam: {
      en: "In the world of capuchins, grapes are luxury goods (and much preferable to cucumbers).",
      source: "2005年",
      zh: "在卷尾猴的世界里，葡萄是奢侈品（且比黄瓜要受欢迎得多）。"
    }
  },
  {
    id: "u01_031_refer",
    unit: 1,
    page: 8,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "refer",
    entries: [
      { phonetic: "[rɪ'fɜː(r)]", meaning: "v. 描述；涉及；提到；参考" }
    ],
    memory: "re（回）+ fer（带来）→ 将信息带回某处 → 涉及；参考",
    derivatives: "",
    phrases: "refer to diverse sources 参考多种来源",
    synonyms: "",
    exam: {
      en: "This definition excludes many individuals usually referred to as intellectuals—the average scientist, for one.",
      source: "2006年",
      zh: "这个定义排除了许多通常被称作知识分子的人——比如普通的科学家。"
    }
  },
  {
    id: "u01_032_reference",
    unit: 1,
    page: 8,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "reference",
    entries: [
      { phonetic: "['refrəns]", meaning: "n. 提及；涉及；参考；参考书目" }
    ],
    memory: "",
    derivatives: "",
    phrases: "add inappropriate references 添加不恰当的引用  in reference to 关于；就……而言  a list of references 一组参考书目",
    synonyms: "",
    exam: {
      en: "The survey used by the Labor Department asks people if they worked less than 35 hours in the reference week.",
      source: "2015年英语二",
      zh: "劳工部采用的调查会询问人们在参考周内的工作时间是否少于 35 小时。"
    }
  },
  {
    id: "u01_033_suffer",
    unit: 1,
    page: 9,
    category: "常考词",
    rootGroup: "-fer-: 带来；拿；承担",
    word: "suffer",
    entries: [
      { phonetic: "['sʌfə(r)]", meaning: "v. 遭受；蒙受；受苦；受折磨" }
    ],
    memory: "suf（下）+ fer（承担）→ 在下方承受重担 → 遭受",
    derivatives: "suffering ['sʌfərɪŋ] n. 痛苦；苦难",
    phrases: "suffer from salary cuts 遭受降薪  suffer serious damage 受到严重破坏  suffer in unnecessary lines 在不必要的排队中受苦",
    synonyms: "undergo/sustain/incur 遭受",
    exam: {
      en: "But many within the public sector suffer under the current system, too.",
      source: "2012年英语一",
      zh: "但公共部门内的许多人也深受现行体制的困扰。"
    }
  },

  // ==================== Unit 01 · Page 009 ====================
  // 词根组：-ject-/-jac-: 投，扔
  {
    id: "u01_034_inject",
    unit: 1,
    page: 9,
    category: "常考词",
    rootGroup: "-ject-/-jac-: 投，扔",
    word: "inject",
    entries: [
      { phonetic: "[ɪn'dʒekt]", meaning: "v. 注射；添加；投入" }
    ],
    memory: "in（里面）+ ject（投）→ 向里面投掷（药物 / 资金）→ 注射；投入",
    derivatives: "",
    phrases: "inject a drug into one's arm 把一种药注入某人手臂  inject new life/vitality/energy into sth. 为某物注入新活力  inject money into agriculture 在农业上投入资金",
    synonyms: "",
    exam: {
      en: "Look at your talk and pick out a few words or sentences which you can turn about and inject with humor.",
      source: "2002年",
      zh: "琢磨一下你的谈话，挑出能拿来做文章的几个词或几句话，注入幽默感。"
    }
  },
  {
    id: "u01_035_objection",
    unit: 1,
    page: 9,
    category: "常考词",
    rootGroup: "-ject-/-jac-: 投，扔",
    word: "objection",
    entries: [
      { phonetic: "[əb'dʒekʃn]", meaning: "n. 反对；异议" }
    ],
    memory: "ob（朝向；相反）+ ject（扔）+ ion（名词后缀）→ 反向扔 → 反对",
    derivatives: "object ['ɒbdʒɪkt] n. 物体；目的；目标  [əb'dʒekt] v. 不同意；反对",
    phrases: "strong objections 强烈的反对",
    synonyms: "opposition/disagreement 反对",
    exam: {
      en: "Raise objections and listen carefully to their replies.",
      source: "2019年英语一",
      zh: "提出异议并认真倾听对方的回复。"
    }
  },
  {
    id: "u01_036_objective",
    unit: 1,
    page: 9,
    category: "常考词",
    rootGroup: "-ject-/-jac-: 投，扔",
    word: "objective",
    entries: [
      { phonetic: "[əb'dʒektɪv]", meaning: "n. 目的；目标  a. 客观的" }
    ],
    memory: "",
    derivatives: "objectivity [ˌɒbdʒek'tɪvəti] n. 客观性  objectiveness [əb'dʒektɪvnəs] n. 客观性",
    phrases: "achieve/attain/accomplish an objective 实现目标  objective knowledge 客观知识",
    synonyms: "aim/purpose/goal/target 目标  impartial/unbiased/neutral 无偏见的",
    exam: {
      en: "There were goals, there were strategies, there were objectives, but we didn't talk about energy; we didn't talk about passion.",
      source: "2015年英语二",
      zh: "我们会使用“目标”“策略”“目的”这样的词汇，却不会谈及“干劲”和“激情”。"
    }
  },
  {
    id: "u01_037_reject",
    unit: 1,
    page: 9,
    category: "常考词",
    rootGroup: "-ject-/-jac-: 投，扔",
    word: "reject",
    entries: [
      { phonetic: "[rɪ'dʒekt]", meaning: "v. 拒绝；排斥" }
    ],
    memory: "re（回）+ ject（投）→ 将事物“扔回去” → 拒绝；排斥",
    derivatives: "",
    phrases: "reject attractive female applicants 拒绝有魅力的女性求职者",
    synonyms: "refuse/decline/deny/turn down 拒绝",
    exam: {
      en: "Is it true that the American intellectual is rejected and considered of no account in his society?",
      source: "2006年",
      zh: "美国知识分子是否真的在自己的社会中被排斥并且被认为无足轻重？"
    }
  },

  // ==================== Unit 01 · Page 010-011 ====================
  // 词根组：-pend-/-pens-/-pond-: 悬挂；花费
  {
    id: "u01_038_suspend",
    unit: 1,
    page: 10,
    category: "常考词",
    rootGroup: "-pend-/-pens-/-pond-: 悬挂；花费",
    word: "suspend",
    entries: [
      { phonetic: "[sə'spend]", meaning: "v. 暂停；推迟；使停职" }
    ],
    memory: "sus（在下）+ pend（悬挂）→ 悬挂在下方，引申为“暂停”",
    derivatives: "suspension [sə'spenʃn] n. 暂停",
    phrases: "suspend a meeting 暂停会议  suspend judgement 暂缓判断  suspend sb. from office 勒令某人停职",
    synonyms: "stop/halt/pause/cease 中止  postpone/defer/delay/put off 推迟",
    exam: {
      en: "A new conservative city council suspended enforcement of the clean air zone, a first step toward its possible demise.",
      source: "2020年英语二",
      zh: "新一届保守派市议会暂停了清洁空气区的强制执行，这是其可能被废除的第一步。"
    }
  },
  {
    id: "u01_039_dependent",
    unit: 1,
    page: 10,
    category: "常考词",
    rootGroup: "-pend-/-pens-/-pond-: 悬挂；花费",
    word: "dependent",
    entries: [
      { phonetic: "[dɪ'pendənt]", meaning: "a. 依赖的；依靠的" }
    ],
    memory: "de（向下）+ pend（悬挂）+ ent（形容词后缀）→ 挂在别的物品下面 → 依赖的",
    derivatives: "depend [dɪ'pend] v. 取决于；依靠；信任  dependence [dɪ'pendəns] n. 依赖；依靠",
    phrases: "helpless and dependent children 无助且依赖他人的孩子",
    synonyms: "",
    exam: {
      en: "Rich economies are also less dependent on oil than they were.",
      source: "2002年",
      zh: "富裕国家也不再像过去那样依赖石油。"
    }
  },
  {
    id: "u01_040_independence",
    unit: 1,
    page: 10,
    category: "常考词",
    rootGroup: "-pend-/-pens-/-pond-: 悬挂；花费",
    word: "independence",
    entries: [
      { phonetic: "[ˌɪndɪ'pendəns]", meaning: "n. 独立；自立；自主" }
    ],
    memory: "in（不）+ de（向下）+ pend（悬挂）+ ence（名词后缀）→ 不需要挂在别的物品下面 → 独立",
    derivatives: "",
    phrases: "the independence of standard-setters 准则制定者的独立性  a woman's financial independence 妇女在经济上的自立",
    synonyms: "",
    exam: {
      en: "The ideals of the early leaders of independence were often egalitarian, valuing equality of everything.",
      source: "2007年",
      zh: "早期独立运动的领导者们往往奉行平等主义原则，主张万物平等。"
    }
  },
  {
    id: "u01_041_independent",
    unit: 1,
    page: 10,
    category: "常考词",
    rootGroup: "-pend-/-pens-/-pond-: 悬挂；花费",
    word: "independent",
    entries: [
      { phonetic: "[ˌɪndɪ'pendənt]", meaning: "a. 独立的；不受影响的" }
    ],
    memory: "",
    derivatives: "independently [ˌɪndɪ'pendəntli] ad. 独立地",
    phrases: "independent of the tech giants 不受科技巨头的影响",
    synonyms: "",
    exam: {
      en: "Straitford, says Friedman, takes pride in its independent voice.",
      source: "2003年",
      zh: "弗里德曼说，斯特雷福特为其独立的发声而感到自豪。"
    }
  },
  {
    id: "u01_042_indispensable",
    unit: 1,
    page: 10,
    category: "常考词",
    rootGroup: "-pend-/-pens-/-pond-: 悬挂；花费",
    word: "indispensable",
    entries: [
      { phonetic: "[ˌɪndɪ'spensəbl]", meaning: "a. 不可或缺的；必不可少的" }
    ],
    memory: "in（不）+ dis（否定）+ pens（花费）+ able（形容词后缀）→ 不得不花费的 → 不可或缺的；必不可少的",
    derivatives: "",
    phrases: "play an indispensable role in... 在……中发挥不可或缺的作用",
    synonyms: "",
    exam: {
      en: "But policies to help workers adapt will be indispensable.",
      source: "2018年英语一",
      zh: "但帮助工人们适应的政策必不可少。"
    }
  },
  {
    id: "u01_043_pension",
    unit: 1,
    page: 10,
    category: "常考词",
    rootGroup: "-pend-/-pens-/-pond-: 悬挂；花费",
    word: "pension",
    entries: [
      { phonetic: "['penʃn]", meaning: "n. 养老金；退休金；抚恤金" }
    ],
    memory: "pens（花费）+ ion（名词后缀）→ 付给退休人员的金钱 → 养老金；退休金",
    derivatives: "",
    phrases: "live on a pension 靠养老金生活  a widow's pension 遗孀抚恤金",
    synonyms: "",
    exam: {
      en: "The FASB and IASB have been exactly that, cleaning up rules on stock options and pensions, for example, against hostility from special interests.",
      source: "2010年英语一",
      zh: "FASB 和 IASB 过去一直正是如此，例如，（他们）不顾特殊利益集团的强烈反对，对有关股票期权和养老金方面的（会计）准则进行了整顿。"
    }
  },
  {
    id: "u01_044_compensate",
    unit: 1,
    page: 11,
    category: "常考词",
    rootGroup: "-pend-/-pens-/-pond-: 悬挂；花费",
    word: "compensate",
    entries: [
      { phonetic: "['kɒmpenseɪt]", meaning: "v. 补偿；赔偿；弥补" }
    ],
    memory: "com（加强）+ pens（花费）+ ate（动词后缀）→ 把花费的金钱全拿回来 → 赔偿",
    derivatives: "compensation [ˌkɒmpen'seɪʃn] n. 赔偿（金）；补偿（金）",
    phrases: "compensating programs 补偿性项目  compensate for the loss 赔偿损失",
    synonyms: "",
    exam: {
      en: "Work by Tina Malti, a psychology professor at the University of Toronto, suggests that guilt may compensate for an emotional deficiency.",
      source: "2019年英语二",
      zh: "多伦多大学心理学教授蒂娜·马尔蒂的研究表明，内疚情绪或许能够弥补情感上的缺失。"
    }
  },
  {
    id: "u01_045_expense",
    unit: 1,
    page: 11,
    category: "常考词",
    rootGroup: "-pend-/-pens-/-pond-: 悬挂；花费",
    word: "expense",
    entries: [
      { phonetic: "[ɪk'spens]", meaning: "n. 代价；开支" }
    ],
    memory: "ex（向外）+ pens（花费）+ e → 向外花费 → 开支",
    derivatives: "expensive [ɪk'spensɪv] a. 昂贵的  expend [ɪk'spend] v. 消耗；花费",
    phrases: "household expenses 家庭开支",
    synonyms: "price/cost 代价  cost/expenditure/spending 开支",
    exam: {
      en: "But both these criteria would be at the expense of time.",
      source: "2021年英语二",
      zh: "但这两项标准都将以时间为代价。"
    }
  },
  // ==================== Unit 01 · Page 011-013 ====================
  // 词根组：-pos-/-posit-/-pon-: 放置
  {
    id: "u01_046_pose",
    unit: 1,
    page: 11,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "pose",
    entries: [
      { phonetic: "[pəʊz]", meaning: "v. 引起；产生；摆好姿势" }
    ],
    memory: "pos（放置）+ e → 把问题摆出来 → 引起；产生",
    derivatives: "posture ['pɒstʃə(r)] n. 姿势；态度",
    phrases: "pose a threat to sb./sth. 对某人 / 某事物构成威胁  pose miserably and stiffly 痛苦而僵硬地摆着姿势",
    synonyms: "present/cause/create 产生",
    exam: {
      en: "The coming use of autonomous vehicles, for example, poses thorny ethical questions.",
      source: "2019年英语一",
      zh: "例如，自动驾驶汽车的投入使用会引发一些棘手的伦理问题。"
    }
  },
  {
    id: "u01_047_expose",
    unit: 1,
    page: 11,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "expose",
    entries: [
      { phonetic: "[ɪk'spəʊz]", meaning: "v. 使暴露；揭露；使接触" }
    ],
    memory: "ex（向外）+ pos（放置）+ e → 把东西放在外面 → 使暴露；揭露",
    derivatives: "",
    phrases: "expose the truth 揭露事实  expose oneself to unpleasant stimuli 让自己接触不愉快的刺激",
    synonyms: "uncover/reveal/disclose 揭露",
    exam: {
      en: "This means that any sensitive business information could potentially be exposed to the world.",
      source: "2026年英语二",
      zh: "这意味着任何敏感的企业信息都可能暴露在全世界面前。"
    }
  },
  {
    id: "u01_048_exposure",
    unit: 1,
    page: 12,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "exposure",
    entries: [
      { phonetic: "[ɪk'spəʊʒə(r)]", meaning: "n. 面临；暴露；曝光时间" }
    ],
    memory: "",
    derivatives: "",
    phrases: "exposure to fluctuating wood prices 面临木材价格波动  exposure times 曝光时间",
    synonyms: "",
    exam: {
      en: "The situation presents a delicate balance between leveraging AI for its productivity gains and risking confidential data exposure.",
      source: "2026年英语二",
      zh: "这种情况在“利用人工智能提升生产力”与“面临机密数据泄露的风险”之间，形成了一种微妙的平衡。"
    }
  },
  {
    id: "u01_049_impose",
    unit: 1,
    page: 12,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "impose",
    entries: [
      { phonetic: "[ɪm'pəʊz]", meaning: "v. 强制实行；迫使；把……强加于" }
    ],
    memory: "im（加强）+ pos（放置）+ e → 强行放置 → 迫使",
    derivatives: "",
    phrases: "impose a heavier burden on sb./sth. 对某人 / 某事物造成更大负担",
    synonyms: "",
    exam: {
      en: "Financial regulators in Britain have imposed a rather unusual rule on the bosses of big banks.",
      source: "2019年英语一",
      zh: "英国金融监管机构对大型银行的高管强制实行了一项很不寻常的规定。"
    }
  },
  {
    id: "u01_050_oppose",
    unit: 1,
    page: 12,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "oppose",
    entries: [
      { phonetic: "[ə'pəʊz]", meaning: "v. 反对；抵制" }
    ],
    memory: "op（对面）+ pos（放置）+ e → 置于相反位置或立场 → 反对；抵制",
    derivatives: "opposite ['ɒpəzɪt] a. 相反的；对面的  n. 反面；对立面",
    phrases: "",
    synonyms: "object/disapprove/protest 反对  resist/boycott/fight 抵制",
    exam: {
      en: "Labour is under attack for opposing development.",
      source: "2016年英语一",
      zh: "工党因反对开发而遭受抨击。"
    }
  },
  {
    id: "u01_051_opponent",
    unit: 1,
    page: 12,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "opponent",
    entries: [
      { phonetic: "[ə'pəʊnənt]", meaning: "n. 反对者；对手；竞争者" }
    ],
    memory: "op（对面）+ pon（放置）+ ent（名词后缀）→ 站在对立面的人 → 对手；竞争者",
    derivatives: "",
    phrases: "opponents of change among the regulators 监管机构中反对变革的人",
    synonyms: "",
    exam: {
      en: "Pairs of opponents hit the ball back and forth until one winner emerges from all who entered.",
      source: "2019年英语一",
      zh: "参赛者两两互为对手，来回击球，直到所有参赛者中产生一名胜者。"
    }
  },
  {
    id: "u01_052_propose",
    unit: 1,
    page: 12,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "propose",
    entries: [
      { phonetic: "[prə'pəʊz]", meaning: "v. 提议；打算；计划；求婚" }
    ],
    memory: "pro（向前）+ pos（放置）+ e → 向前放置 → 提议",
    derivatives: "proposition [ˌprɒpə'zɪʃn] n. 建议；主张",
    phrases: "propose getting home 打算回家  propose marriage 求婚",
    synonyms: "suggest/recommend/advise 建议  intend/plan 打算",
    exam: {
      en: "Nagpur's plan proposes measures to tackle extreme weather.",
      source: "2025年英语二",
      zh: "那格浦尔市的计划提出多项措施，以应对极端天气。"
    }
  },
  {
    id: "u01_053_proposal",
    unit: 1,
    page: 12,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "proposal",
    entries: [
      { phonetic: "[prə'pəʊzl]", meaning: "n. 提议；求婚" }
    ],
    memory: "",
    derivatives: "",
    phrases: "an unfeasible proposal 一个不可行的提议  make a proposal (of marriage) to sb. 向某人求婚",
    synonyms: "suggestion/recommendation/advice/offer 提议",
    exam: {
      en: "Jeremy Wright, the culture secretary, should welcome this positive, hope-filled proposal, and turn it into action.",
      source: "2020年英语一",
      zh: "文化大臣杰里米·赖特应该接受这一积极向上、充满希望的提议，并付诸行动。"
    }
  },
  {
    id: "u01_054_compose",
    unit: 1,
    page: 13,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "compose",
    entries: [
      { phonetic: "[kəm'pəʊz]", meaning: "v. 组成；撰写；作曲" }
    ],
    memory: "com（共同）+ pos（放置）+ e → 把所有相同的元素放在一起 → 组成",
    derivatives: "composite ['kɒmpəzɪt] n. 复合材料；合成物  a. 复合的；合成的",
    phrases: "compose all the complex working parts 构成所有复杂的工作部件  compose a new opera 创作一部新的歌剧",
    synonyms: "make up/constitute/comprise 组成",
    exam: {
      en: "Do not attempt to compose a perfectly correct draft the first time around.",
      source: "2008年",
      zh: "不要企图第一次就写出完美无误的稿子。"
    }
  },
  {
    id: "u01_055_component",
    unit: 1,
    page: 13,
    category: "常考词",
    rootGroup: "-pos-/-posit-/-pon-: 放置",
    word: "component",
    entries: [
      { phonetic: "[kəm'pəʊnənt]", meaning: "n. 组成部分；成分；部件" }
    ],
    memory: "com（共同）+ pon（放置）+ ent（名词后缀）→ 放在一起的东西 → 组成部分",
    derivatives: "",
    phrases: "",
    synonyms: "ingredient/constituent 成分  section/piece/part 部分",
    exam: {
      en: "Of all the components of a good night's sleep, dreams seem to be least within our control.",
      source: "2005年",
      zh: "一夜好眠的所有要素中，梦似乎是最不受我们掌控的。"
    }
  },

  // ==================== Unit 01 · Page 013-014 ====================
  // 词根组：-sist-: 站
  {
    id: "u01_056_assist",
    unit: 1,
    page: 13,
    category: "常考词",
    rootGroup: "-sist-: 站",
    word: "assist",
    entries: [
      { phonetic: "[ə'sɪst]", meaning: "v. 帮助；援助；促进" }
    ],
    memory: "as（加强）+ sist（站）→ 一定要让你站起来 → 帮助；援助",
    derivatives: "",
    phrases: "assist terminally ill patients 帮助晚期患者  assist the decision-making process 促进决策进程",
    synonyms: "help/aid/support 帮助；支持",
    exam: {
      en: "Artists do not simply assist scientists with their communication requirements.",
      source: "2022年英语一",
      zh: "艺术家并非仅限于协助科学家实现传播科学的需要。"
    }
  },
  {
    id: "u01_057_assistance",
    unit: 1,
    page: 13,
    category: "常考词",
    rootGroup: "-sist-: 站",
    word: "assistance",
    entries: [
      { phonetic: "[ə'sɪstəns]", meaning: "n. 帮助；援助" }
    ],
    memory: "",
    derivatives: "assistant [ə'sɪstənt] a. 副的  n. 助手",
    phrases: "with the assistance of 在……的协助下  financial assistance 经济援助",
    synonyms: "",
    exam: {
      en: "These social assistance programs are designed to reduce inequality and break the cycle of poverty.",
      source: "2021年英语一",
      zh: "这些社会援助计划旨在减少不平等，打破贫困的恶性循环。"
    }
  },
  {
    id: "u01_058_consist",
    unit: 1,
    page: 13,
    category: "常考词",
    rootGroup: "-sist-: 站",
    word: "consist",
    entries: [
      { phonetic: "[kən'sɪst]", meaning: "v. 存在于；组成" }
    ],
    memory: "con（共同）+ sist（站）→ 相同的要素站在一起 → 组成",
    derivatives: "",
    phrases: "consist in 存在于……中  consist of 由……构成",
    synonyms: "",
    exam: {
      en: "More families consist of one-parent households or two working parents.",
      source: "2004年",
      zh: "更多的家庭是由单亲或者双职工父母组成的。"
    }
  },
  {
    id: "u01_059_consistent",
    unit: 1,
    page: 13,
    category: "常考词",
    rootGroup: "-sist-: 站",
    word: "consistent",
    entries: [
      { phonetic: "[kən'sɪstənt]", meaning: "a. 始终如一的；符合的" }
    ],
    memory: "",
    derivatives: "consistently [kən'sɪstəntli] ad. 始终；一贯地  inconsistent [ˌɪnkən'sɪstənt] a. 不一致的；前后矛盾的",
    phrases: "be consistent with 与……一致；相符  be consistent in 在……方面始终如一",
    synonyms: "",
    exam: {
      en: "While all of these countries face their own challenges, there are a number of consistent themes.",
      source: "2017年英语一",
      zh: "尽管这些国家都面临各自的难题，但其中有一些共同的主题。"
    }
  },
  {
    id: "u01_060_persist",
    unit: 1,
    page: 14,
    category: "常考词",
    rootGroup: "-sist-: 站",
    word: "persist",
    entries: [
      { phonetic: "[pə'sɪst]", meaning: "v. 顽强地坚持；执着地做；维持；持续存在" }
    ],
    memory: "per（自始至终）+ sist（站）→ 始终站立 → 维持；持续存在",
    derivatives: "persistent [pə'sɪstənt] a. 持续的  persistently [pə'sɪstəntli] ad. 持续地",
    phrases: "persist in the search for the truth 执着地追求真相",
    synonyms: "",
    exam: {
      en: "And yet, the myth of controlling the waters persists.",
      source: "1998年",
      zh: "然而，控制水域的错误观念仍然存在。"
    }
  },
  {
    id: "u01_061_resist",
    unit: 1,
    page: 14,
    category: "常考词",
    rootGroup: "-sist-: 站",
    word: "resist",
    entries: [
      { phonetic: "[rɪ'zɪst]", meaning: "v. 抵抗；反抗；抵制" }
    ],
    memory: "re（相反）+ sist（站）→ 跟人反着站 → 抵抗；反抗；抵制",
    derivatives: "",
    phrases: "resist an attack 抵抗攻击  resist the temptation to do sth. 抵制做某事的诱惑  cannot resist doing sth. 忍不住做某事",
    synonyms: "defy/withstand/stand up to 反抗",
    exam: {
      en: "Unhealthy curiosity is possible to resist, however.",
      source: "2018年英语二",
      zh: "不过，不健康的好奇心是有可能抑制的。"
    }
  },
  {
    id: "u01_062_resistance",
    unit: 1,
    page: 14,
    category: "常考词",
    rootGroup: "-sist-: 站",
    word: "resistance",
    entries: [
      { phonetic: "[rɪ'zɪstəns]", meaning: "n. 反对；抵制；抵抗力" }
    ],
    memory: "",
    derivatives: "",
    phrases: "increase resistance 增加抵抗力",
    synonyms: "opposition/defiance 反对  immunity 免疫力",
    exam: {
      en: "Quebec's resistance to a national agency is provincialist ideology.",
      source: "2005年",
      zh: "魁北克省反对加入全国性机构，这反映了地方主义意识形态。"
    }
  },
  {
    id: "u01_063_resistant",
    unit: 1,
    page: 14,
    category: "常考词",
    rootGroup: "-sist-: 站",
    word: "resistant",
    entries: [
      { phonetic: "[rɪ'zɪstənt]", meaning: "a. 有抵抗力的；抵制的" }
    ],
    memory: "",
    derivatives: "",
    phrases: "resistant to heat 耐热  resistant to change 抵制变革",
    synonyms: "opposed/defiant 反对的",
    exam: {
      en: "Today's immigration is neither at unprecedented levels nor resistant to assimilation.",
      source: "2006年",
      zh: "如今的移民既未达到前所未有的水平也没有拒斥同化。"
    }
  },

  // ==================== Unit 01 · Page 014-016 ====================
  // 词根组：-spect-/-spec-/-spic-/-pect-: 看
  {
    id: "u01_064_respect",
    unit: 1,
    page: 14,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "respect",
    entries: [
      { phonetic: "[rɪ'spekt]", meaning: "v. 尊敬；尊重；遵守  n. 方面；细节；尊敬；敬意" }
    ],
    memory: "re（再）+ spect（看）→ 值得再次看、反复看 → 尊敬",
    derivatives: "respectable [rɪ'spektəbl] a. 值得尊敬的；体面的",
    phrases: "don't respect state boundaries 不遵守州界  in many respects 在许多方面  with respect to foreign investment 关于外国投资  humans' deep respect for nature 人类对自然的深深敬重",
    synonyms: "obey/abide by/follow/comply with 遵守  regard/admiration/esteem 尊敬",
    exam: {
      en: "How do the people you respect and look up to present themselves?",
      source: "2016年英语一",
      zh: "你尊敬和敬仰的人是如何表现自己的？"
    }
  },
  {
    id: "u01_065_respective",
    unit: 1,
    page: 15,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "respective",
    entries: [
      { phonetic: "[rɪ'spektɪv]", meaning: "a. 各自的；分别的" }
    ],
    memory: "re（再）+ spect（看）+ ive（形容词后缀）→ 反复看不同的人或事物 → 各自的；分别的",
    derivatives: "respectively [rɪ'spektɪvli] ad. 各自；分别",
    phrases: "the respective roles of men and women in society 男性和女性在社会中各自的角色",
    synonyms: "",
    exam: null
  },
  {
    id: "u01_066_aspect",
    unit: 1,
    page: 15,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "aspect",
    entries: [
      { phonetic: "['æspekt]", meaning: "n. 方面；层面；样子；外表" }
    ],
    memory: "a（=ad，去）+ spect（看）→ 去看呈现出来的样子 → 样子；外表",
    derivatives: "",
    phrases: "complex aspects of personality 性格的复杂方面  other aspects of culture 文化的其他方面  have a healthy aspect 气色很好",
    synonyms: "respect/dimension 方面  appearance/look/form 样子；外表",
    exam: {
      en: "The Boyle Family, on the other hand, stand for its dirty, urban aspect.",
      source: "2014年英语二",
      zh: "另一方面，博伊尔家族则代表了其脏乱、市井化的一面。"
    }
  },
  {
    id: "u01_067_inspect",
    unit: 1,
    page: 15,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "inspect",
    entries: [
      { phonetic: "[ɪn'spekt]", meaning: "v. 检查；查看；审视；视察" }
    ],
    memory: "in（里面）+ spect（看）→ 仔细查看内部 → 检查；审视",
    derivatives: "inspection [ɪn'spekʃn] n. 视察；检查  inspector [ɪn'spektə(r)] n. 检查员；督察员",
    phrases: "inspect a growth team 视察一个成长团队",
    synonyms: "examine/scrutinize/check/scan/survey 检查；审查",
    exam: {
      en: "Are they carefully inspected?",
      source: "2021年英语二",
      zh: "他们有被仔细检查吗？"
    }
  },
  {
    id: "u01_068_perspective",
    unit: 1,
    page: 15,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "perspective",
    entries: [
      { phonetic: "[pə'spektɪv]", meaning: "n. 态度；观点；透视法；景观" }
    ],
    memory: "per（贯穿）+ spect（看）+ ive（名词后缀）→ 从不同角度看透 → 观点；透视法",
    derivatives: "",
    phrases: "change one's view of 改变某人对……的看法  draw buildings in perspective 用透视法画建筑物  a perspective of the whole city 城市全景",
    synonyms: "viewpoint/standpoint/outlook/opinion 观点  view/scenery/scene/landscape 景观",
    exam: {
      en: "It's just about putting things into perspective.",
      source: "2019年英语二",
      zh: "这其实就是要正确看待事物。"
    }
  },
  {
    id: "u01_069_prospect",
    unit: 1,
    page: 15,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "prospect",
    entries: [
      { phonetic: "['prɒspekt]", meaning: "n. 可能性；前景；前途；风景" }
    ],
    memory: "pro（向前）+ spect（看）→ 向前看 → 前景；前途",
    derivatives: "",
    phrases: "the prospect of eliminating online piracy 消除网络盗版的可能  a delightful prospect of the lake 令人心旷神怡的湖上风光",
    synonyms: "",
    exam: {
      en: "As to the prospects for federal legislation, commentators suggest that comprehensive federal privacy legislation seems unlikely in the short term.",
      source: "2024年英语二",
      zh: "至于联邦立法的前景，评论家认为，短期内出台全面的联邦隐私法案似乎不太可能。"
    }
  },
  {
    id: "u01_070_suspect",
    unit: 1,
    page: 15,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "suspect",
    entries: [
      { phonetic: "[sə'spekt]", meaning: "v. 觉得；怀疑" },
      { phonetic: "['sʌspekt]", meaning: "n. 嫌疑人  a. 不可信的；可疑的" }
    ],
    memory: "sus（在下）+ pect（看）→ 私下观察 → 怀疑；被怀疑的人即“嫌疑人”",
    derivatives: "",
    phrases: "search for suspects' mobile phones 搜查嫌疑人的手机  a suspect parcel 一个可疑的包裹",
    synonyms: "suppose/imagine 猜想  question 怀疑  questionable/suspicious 可疑的",
    exam: {
      en: "We have to suspect that continuing economic growth promotes the development of education even when governments don't force it.",
      source: "2009年",
      zh: "我们不得不认为，即便政府没有强制推行，持续的经济增长也会促进教育事业的发展。"
    }
  },
  {
    id: "u01_071_suspicion",
    unit: 1,
    page: 16,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "suspicion",
    entries: [
      { phonetic: "[sə'spɪʃn]", meaning: "n. 怀疑；嫌疑；感觉；看法" }
    ],
    memory: "sus（在下）+ spic（看，省略 s）+ ion（名词后缀）→ 从下方偷偷看 → 怀疑",
    derivatives: "",
    phrases: "raise suspicion 引发怀疑  suspicions about sustainable energy 对可持续能源的疑虑  have a horrible suspicion 感觉不妙",
    synonyms: "doubt/distrust/skepticism 怀疑",
    exam: {
      en: "Ms Brooks may or may not have had suspicions about how her journalists got their stories.",
      source: "2015年英语一",
      zh: "布鲁克斯女士可能对记者们获取新闻的方式心存疑虑，也可能没有。"
    }
  },
  {
    id: "u01_072_suspicious",
    unit: 1,
    page: 16,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "suspicious",
    entries: [
      { phonetic: "[sə'spɪʃəs]", meaning: "a. 可疑的；怀疑的" }
    ],
    memory: "",
    derivatives: "suspiciously [sə'spɪʃəsli] ad. 可疑地；怀疑地",
    phrases: "",
    synonyms: "",
    exam: {
      en: "It has the capability to identify suspicious citations.",
      source: "2023年英语一",
      zh: "它能够识别可疑的引用。"
    }
  },
  {
    id: "u01_073_expectation",
    unit: 1,
    page: 16,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "expectation",
    entries: [
      { phonetic: "[ˌekspek'teɪʃn]", meaning: "n. 预期；期望；指望" }
    ],
    memory: "ex（向外）+ pect（看）+ ation（名词后缀）→ 向外看，张望着 → 预期；期望",
    derivatives: "expect [ɪk'spekt] v. 预期；期待",
    phrases: "go beyond public expectations 超出公众的预期  meet the expectation of business people 满足商界人士的期望",
    synonyms: "",
    exam: {
      en: "This increase is sometimes called tipflation—the expectation of ever-higher tip amounts.",
      source: "2025年英语二",
      zh: "这一增长有时被称为“小费膨胀”，即对小费金额持续攀升的预期。"
    }
  },
  {
    id: "u01_074_unexpected",
    unit: 1,
    page: 16,
    category: "常考词",
    rootGroup: "-spect-/-spec-/-spic-/-pect-: 看",
    word: "unexpected",
    entries: [
      { phonetic: "[ˌʌnɪk'spektɪd]", meaning: "a. 出乎意料的；始料不及的" }
    ],
    memory: "",
    derivatives: "unexpectedly [ˌʌnɪk'spektɪdli] ad. 出乎意料地；意外地",
    phrases: "make unexpected gains 获得意外收获  unexpected secret checks 突击秘密调查",
    synonyms: "",
    exam: {
      en: "The theory also seems to explain the sudden and unexpected popularity of certain looks, brands, or neighborhoods.",
      source: "2010年英语一",
      zh: "该理论似乎还能解释某些造型、品牌或街区为何会突然意外走红。"
    }
  },

  // ==================== Unit 01 · Page 016-017 ====================
  // 词根组：-tend-/-tent-/-tens-: 伸展；拉紧
  {
    id: "u01_075_tend",
    unit: 1,
    page: 16,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "tend",
    entries: [
      { phonetic: "[tend]", meaning: "v. 往往会；倾向；照料；照顾" }
    ],
    memory: "",
    derivatives: "",
    phrases: "tend to avoid eye contact 倾向于避免眼神接触  tend the injured citizens 照顾受伤的市民",
    synonyms: "incline 倾向于  care for/take care of/look after 照顾",
    exam: {
      en: "When we feel panicky, we tend to talk louder and faster.",
      source: "2021年英语二",
      zh: "当感到紧张焦虑时，我们往往会提高音量、加快语速。"
    }
  },
  {
    id: "u01_076_tendency",
    unit: 1,
    page: 17,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "tendency",
    entries: [
      { phonetic: "['tendənsi]", meaning: "n. 趋势；倾向" }
    ],
    memory: "tend（倾向）+ ency（名词后缀）→ 倾向的状态 → 趋势；倾向",
    derivatives: "",
    phrases: "a general tendency of decline 总体下降的趋势",
    synonyms: "inclination/trend 倾向",
    exam: {
      en: "The findings do not simply explain people's tendency to befriend those of similar economic backgrounds.",
      source: "2015年英语一",
      zh: "这些发现并不仅仅是在解释人们倾向于与相似经济背景的人交朋友这一现象。"
    }
  },
  {
    id: "u01_077_contend",
    unit: 1,
    page: 17,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "contend",
    entries: [
      { phonetic: "[kən'tend]", meaning: "v. 声称；主张；认为；竞争" }
    ],
    memory: "con（共同）+ tend（伸展）→ 共同向目标伸展 → 竞争",
    derivatives: "",
    phrases: "contend that... 认为 / 声称……  contend for resources 争夺资源",
    synonyms: "maintain/advocate/claim/assert/argue/allege 主张  compete 竞争",
    exam: {
      en: "It is the playgoers, the RSC contends, who bring in much of the town's revenue.",
      source: "2006年",
      zh: "皇家莎士比亚剧团认为，正是这些戏迷为该镇带来了大量的收入。"
    }
  },
  {
    id: "u01_078_extend",
    unit: 1,
    page: 17,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "extend",
    entries: [
      { phonetic: "[ɪk'stend]", meaning: "v. 延伸；扩展；提供；延长" }
    ],
    memory: "ex（向外）+ tend（伸展）→ 向外伸展 → 延伸；扩展",
    derivatives: "",
    phrases: "extend a fence 扩建护栏  extend the same protections 提供同样的保护措施  extend one's life 延长某人寿命",
    synonyms: "",
    exam: {
      en: "But they certainly will reshape it, and all the more so the longer they extend.",
      source: "2012年英语二",
      zh: "但可以确定的是，它们一定会使其重塑，而且持续越久，重塑的程度就越深。"
    }
  },
  {
    id: "u01_079_extension",
    unit: 1,
    page: 17,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "extension",
    entries: [
      { phonetic: "[ɪk'stenʃn]", meaning: "n. 延伸；扩大；扩建部分；延期" }
    ],
    memory: "",
    derivatives: "",
    phrases: "the extension of new technology into developing countries 新技术向发展中国家的传播  an extension of the business license 营业执照的延期",
    synonyms: "",
    exam: {
      en: "An average extension will probably see around £3,000 additional cost thanks to the new regs.",
      source: "2023年英语二",
      zh: "由于新规的出台，一个普通的扩建项目的费用很可能会增加 3 000 英镑左右。"
    }
  },
  {
    id: "u01_080_extensive",
    unit: 1,
    page: 17,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "extensive",
    entries: [
      { phonetic: "[ɪk'stensɪv]", meaning: "a. 广阔的；大量的；广泛的；广博的" }
    ],
    memory: "",
    derivatives: "extensively [ɪk'stensɪvli] ad. 广泛地",
    phrases: "extensive farms 广阔的农田  an extensive journal and copious notes 大量的日志和详尽的笔记  extensive research 广泛的研究",
    synonyms: "",
    exam: {
      en: "His memory, too, he described as extensive, but hazy.",
      source: "2008年",
      zh: "他称自己的记忆是广博但模糊的。"
    }
  },
  {
    id: "u01_081_extent",
    unit: 1,
    page: 17,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "extent",
    entries: [
      { phonetic: "[ɪk'stent]", meaning: "n. 程度；限度；范围" }
    ],
    memory: "ex（向外）+ tent（伸展）→ 向外伸展的范围 → 程度；范围",
    derivatives: "",
    phrases: "to a large extent 在很大程度上  define the extent of his duties 明确他的职责范围",
    synonyms: "",
    exam: {
      en: "How we read a given text also depends to some extent on our particular interest in reading it.",
      source: "2015年英语一",
      zh: "我们如何阅读某一特定文本，在一定程度上也取决于阅读它时的特殊兴趣。"
    }
  },
  {
    id: "u01_082_tension",
    unit: 1,
    page: 17,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "tension",
    entries: [
      { phonetic: "['tenʃn]", meaning: "n. 紧张局势；紧张" }
    ],
    memory: "tens（伸展）+ ion（名词后缀）→ 伸展后呈现绷紧的状态 → 紧张",
    derivatives: "tense [tens] a. 紧张的  v. 使紧张",
    phrases: "the growing tension between labour and management 劳资双方日益紧张的关系  relieve one's nervous tension 消除某人的神经紧张",
    synonyms: "",
    exam: {
      en: "During a separate observation, she saw that phones became a source of tension in the family.",
      source: "2017年英语二",
      zh: "在另一次观察中，她发现手机成了家庭关系紧张的根源。"
    }
  },

  // ==================== Unit 01 · Page 018 ====================
  {
    id: "u01_083_intend",
    unit: 1,
    page: 18,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "intend",
    entries: [
      { phonetic: "[ɪn'tend]", meaning: "v. 计划；打算；想要；意指" }
    ],
    memory: "in（里面）+ tend（伸展）→ 心思向内 → 打算",
    derivatives: "intention [ɪn'tenʃn] n. 意图；目的；打算；计划  intended [ɪn'tendɪd] a. 打算的；计划的",
    phrases: "intend to examine small acquisitions 计划审查小型收购  intend to guarantee income fairness 想要保障收入公平",
    synonyms: "plan/design/propose 计划  mean/imply 意指",
    exam: {
      en: "These might be the ones the author intended.",
      source: "2015年英语一",
      zh: "这些可能就是作者想要表达的。"
    }
  },
  {
    id: "u01_084_intense",
    unit: 1,
    page: 18,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "intense",
    entries: [
      { phonetic: "[ɪn'tens]", meaning: "a. 强烈的；激烈的；紧张的" }
    ],
    memory: "in（加强）+ tens（拉紧）+ e → 被拉紧到极致 → 强烈的；紧张的",
    derivatives: "",
    phrases: "spark intense opposition 引发强烈的反对  intense competition 激烈的竞争",
    synonyms: "fierce/acute/severe/strong 强烈的；激烈的",
    exam: {
      en: "They cannot replace the excitement of a zoo visit as an intense, immersive and interactive experience.",
      source: "2022年英语一",
      zh: "它们无法替代参观动物园这种紧张、身临其境且互动式的体验所带来的兴奋感。"
    }
  },
  {
    id: "u01_085_intensity",
    unit: 1,
    page: 18,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "intensity",
    entries: [
      { phonetic: "[ɪn'tensəti]", meaning: "n. 强度；强烈" }
    ],
    memory: "",
    derivatives: "intensify [ɪn'tensɪfaɪ] v.（使）加强",
    phrases: "an extreme intensity 极其强烈",
    synonyms: "",
    exam: {
      en: "Increase time, distance, and intensity gradually.",
      source: "2022年英语二",
      zh: "逐渐增加（运动）时间、距离和强度。"
    }
  },
  {
    id: "u01_086_intensive",
    unit: 1,
    page: 18,
    category: "常考词",
    rootGroup: "-tend-/-tent-/-tens-: 伸展；拉紧",
    word: "intensive",
    entries: [
      { phonetic: "[ɪn'tensɪv]", meaning: "a. 密集的；彻底的；集约的" }
    ],
    memory: "",
    derivatives: "",
    phrases: "energy-intensive industries 能源密集型工业  an intensive investigation 深入调查  intensive chemical farming 集约化学农业",
    synonyms: "",
    exam: {
      en: "Many high-value, labor-intensive crops, such as strawberries, need labor.",
      source: "2019年英语二",
      zh: "许多高价值、劳动密集型农作物需要劳动力，比如草莓。"
    }
  },

  // ==================== Unit 02 · 常考词（P.020–P.038，共 93 词） ====================
  {
    id: "u02_001_abstract",
    unit: 2,
    page: 20,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "abstract",
    entries: [
      { phonetic: "[ˈæbstrækt]", meaning: "a. 抽象的 n. 摘要；梗概" },
      { phonetic: "[æbˈstrækt]", meaning: "v. 提取；抽取" }
    ],
    memory: "abs（=ab，脱离）+ tract（拉）→从具体事物中“抽出”本质→抽象的",
    derivatives: "",
    phrases: "an abstract concept 抽象概念  make an abstract of 做……的摘要  abstract the main points from the argument 把论点概括成要点",
    synonyms: "brief/summary/resume 摘要  extract 提取",
    exam: {
      en: "They shared some characteristics of abstract art.",
      source: "2011年英语二",
      zh: "它们具备抽象艺术的某些特征。"
    }
  },
  {
    id: "u02_002_attract",
    unit: 2,
    page: 20,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "attract",
    entries: [
      { phonetic: "[əˈtrækt]", meaning: "v. 吸引；引起（反应）" }
    ],
    memory: "at（朝向）+ tract（拉）→向某个方向使劲拉→吸引",
    derivatives: "attraction [əˈtrækʃn] n. 吸引力；有吸引力的事物（或特征）",
    phrases: "attract attention/funding 吸引注意/资金  attract criticism 引发批评",
    synonyms: "engage/appeal/absorb 吸引  produce/cause/provoke 引起",
    exam: {
      en: "He attracts admiration from other illustrators.",
      source: "2024年英语一",
      zh: "他赢得了其他插画家的钦佩。"
    }
  },
  {
    id: "u02_003_attractive",
    unit: 2,
    page: 20,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "attractive",
    entries: [
      { phonetic: "[əˈtræktɪv]", meaning: "a. 有魅力的；有吸引力的" }
    ],
    memory: "",
    derivatives: "attractiveness [əˈtræktɪvnəs] n. 吸引力",
    phrases: "the most attractive CEO candidates 最具吸引力的CEO候选人  attractive offers 诱人的条件",
    synonyms: "appealing 有吸引力的",
    exam: {
      en: "The magazine cover showing an attractive mother holding a cute baby is hardly the only Madonna-and-child image on newsstands this week.",
      source: "2011年英语一",
      zh: "杂志封面上，一位美丽的母亲抱着一个可爱的婴儿，这绝不是本周报摊上唯一的圣母与圣子形象。"
    }
  },
  {
    id: "u02_004_distract",
    unit: 2,
    page: 20,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "distract",
    entries: [
      { phonetic: "[dɪˈstrækt]", meaning: "v. 分散；使分心" }
    ],
    memory: "dis（分开）+ tract（拉）→将注意力拉开→使分心",
    derivatives: "distraction [dɪˈstrækʃn] n. 分心",
    phrases: "be distracted by sth. 被某事分散注意力",
    synonyms: "divert 使分心",
    exam: {
      en: "Radesky's food-testing exercise shows that mothers' use of devices distracts children's attention.",
      source: "2017年英语二",
      zh: "拉德斯基的食物测试任务表明，母亲使用（数字）设备会分散孩子注意力。"
    }
  },
  {
    id: "u02_005_extract",
    unit: 2,
    page: 20,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "extract",
    entries: [
      { phonetic: "[ɪkˈstrækt]", meaning: "v. 提取；拔出" },
      { phonetic: "[ˈekstrækt]", meaning: "n. 选录；摘录" }
    ],
    memory: "ex（出）+ tract（拉）→拉出→提取；拔出",
    derivatives: "extraction [ɪkˈstrækʃn] n. 提取；提炼",
    phrases: "extract from 从……中提取  an extract from a book 一本书的节选",
    synonyms: "excerpt 摘录",
    exam: {
      en: "So he hired a dentist to transplant nine teeth into his jaw—having extracted them from the mouths of his slaves.",
      source: "2008年",
      zh: "于是，他雇了一位牙医，把从奴隶嘴里拔出来的九颗牙齿移植到自己的口腔里。"
    }
  },
  {
    id: "u02_006_contract",
    unit: 2,
    page: 21,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "contract",
    entries: [
      { phonetic: "[kənˈtrækt]", meaning: "v. 订合同（契约）；（使）缩小" },
      { phonetic: "[ˈkɒntrækt]", meaning: "n. 合同；契约" }
    ],
    memory: "con（共同）+ tract（拉）→把双方拉到一起→合同",
    derivatives: "",
    phrases: "contract out of the unjustified dismissal regime 订约退出不正当解雇制度  break contracts 违约",
    synonyms: "shrink 收缩  compact 合约",
    exam: {
      en: "Those forced to exercise their smiling muscles reacted more enthusiastically to funny cartoons than did those whose mouths were contracted in a frown.",
      source: "2011年英语一",
      zh: "与那些抿嘴皱眉的人相比，那些被迫活动笑肌的人对搞笑漫画的反应更为热烈。"
    }
  },
  {
    id: "u02_007_trace",
    unit: 2,
    page: 21,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "trace",
    entries: [
      { phonetic: "[treɪs]", meaning: "v. 追溯；追踪 n. 痕迹；踪迹；微量" }
    ],
    memory: "",
    derivatives: "traceable [ˈtreɪsəbl] a. 可追踪的",
    phrases: "trace ancestors/roots 追溯祖先/根源  leave no trace 不留痕迹  traces of poison 微量毒物",
    synonyms: "track/trail 追踪；踪迹",
    exam: {
      en: "Some sites keep E-mailing job seekers to trace their demands.",
      source: "2004年",
      zh: "一些网站不断地给求职者发电子邮件，以便了解他们的需求。"
    }
  },
  {
    id: "u02_008_track",
    unit: 2,
    page: 21,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "track",
    entries: [
      { phonetic: "[træk]", meaning: "n. 踪迹；小路 v. 跟踪；追踪" }
    ],
    memory: "",
    derivatives: "tracker [ˈtrækə(r)] n. 追踪者；跟踪系统",
    phrases: "tracks in the snow 雪地里的踪迹  human-made tracks 人走出来的小径  keep track of 记录；跟踪  track down 追踪；寻找",
    synonyms: "path/trail 小路",
    exam: {
      en: "Using tracking devices, researchers have shown that they have “remarkable spatial acuity.”",
      source: "2024年英语一",
      zh: "借助追踪设备，研究人员证实了它们具有“非凡的空间敏锐度”。"
    }
  },
  {
    id: "u02_009_trail",
    unit: 2,
    page: 21,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "trail",
    entries: [
      { phonetic: "[treɪl]", meaning: "n. 踪迹；痕迹；路线；小路 v. 追踪" }
    ],
    memory: "",
    derivatives: "",
    phrases: "leave trails 留下痕迹  off the trail 偏离路线  forge trails 开辟路径  trail a thief 追踪小偷",
    synonyms: "",
    exam: {
      en: "Roads, trails, restrooms, visitor centers and other infrastructure are crumbling.",
      source: "2023年英语二",
      zh: "车行道、小道、卫生间、游客中心和其他基础设施正日渐损坏。"
    }
  },
  {
    id: "u02_010_trait",
    unit: 2,
    page: 21,
    category: "常考词",
    rootGroup: "-trac-/-tract-/-trai-: 拉",
    word: "trait",
    entries: [
      { phonetic: "[treɪt]", meaning: "n. （人的个性的）特征；特性；特点" }
    ],
    memory: "",
    derivatives: "",
    phrases: "modify traits 改变特性  traits of character 性格特征  linguistic traits 语言学特性",
    synonyms: "quality/character/characteristic 特征；特性",
    exam: {
      en: "Their work makes a rather startling assertion: the trait we commonly call talent is highly overrated.",
      source: "2007年",
      zh: "他们的研究结论相当令人震惊：我们通常称之为“天赋”的这一特质被过于高估了。"
    }
  },
  {
    id: "u02_011_advertise",
    unit: 2,
    page: 22,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "advertise",
    entries: [
      { phonetic: "[ˈædvətaɪz]", meaning: "v. 为……做广告；宣传" }
    ],
    memory: "ad（去）+ vert（转）+ ise（动词后缀）→把别人的视线转过来→为……做广告",
    derivatives: "advertisement [ədˈvɜːtɪsmənt] n. 广告；启事  advertising [ˈædvətaɪzɪŋ] n. 广告业；广告活动",
    phrases: "advertise for sth. 登广告征求某物",
    synonyms: "",
    exam: {
      en: "These labels encourage style-conscious consumers to see clothes as disposable—meant to last only a wash or two, although they don't advertise that.",
      source: "2013年英语一",
      zh: "这些品牌标签鼓励注重时尚的消费者将服装视为一次性用品（尽管它们并不会公开宣扬这一点），穿洗一两次就扔掉。"
    }
  },
  {
    id: "u02_012_convert",
    unit: 2,
    page: 22,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "convert",
    entries: [
      { phonetic: "[kənˈvɜːt]", meaning: "v. 变换；转化" }
    ],
    memory: "con（加强）+ vert（转）→完全转向→转化",
    derivatives: "conversion [kənˈvɜːʃn] n. 转化；转换",
    phrases: "convert A to B 把A转换成B",
    synonyms: "transform/shift 变换",
    exam: {
      en: "The product they're selling is data, and we, the users, convert our lives to data for the benefit of the digital giants.",
      source: "2018年英语二",
      zh: "他们售卖的产品正是数据，而我们作为用户将生活转化为数据，最终让这些数字巨头从中获利。"
    }
  },
  {
    id: "u02_013_divert",
    unit: 2,
    page: 22,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "divert",
    entries: [
      { phonetic: "[daɪˈvɜːt]", meaning: "v. 转移；改变（资金等）用途；（使）改道" }
    ],
    memory: "di（分开）+ vert（转）→转向别处→转移",
    derivatives: "",
    phrases: "divert attention 转移注意力  divert traffic 疏导交通",
    synonyms: "transfer/shift 转移",
    exam: {
      en: "The TSA cannot continue diverting resources into underused PreCheck lanes while most of the traveling public suffers in unnecessary lines.",
      source: "2017年英语一",
      zh: "大多数旅客在不必要的排队中受苦之际，美国运输安全管理局不该继续将资源投入未充分利用的预检通道。"
    }
  },
  {
    id: "u02_014_diverse",
    unit: 2,
    page: 22,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "diverse",
    entries: [
      { phonetic: "[daɪˈvɜːs]", meaning: "a. 多种多样的；不同的" }
    ],
    memory: "di（分开）+ vers（转）+ e→分头转向不同方向→多种多样的；不同的",
    derivatives: "diversity [daɪˈvɜːsəti] n. 多样性  diversify [daɪˈvɜːsɪfaɪ] v. （使）多样化",
    phrases: "diverse aspects of culture 文化的各个方面",
    synonyms: "various 多种多样的  different 不同的",
    exam: {
      en: "Young people verify news by referring to diverse sources.",
      source: "2018年英语一",
      zh: "年轻人通过查阅多种来源以验证新闻。"
    }
  },
  {
    id: "u02_015_reverse",
    unit: 2,
    page: 22,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "reverse",
    entries: [
      { phonetic: "[rɪˈvɜːs]", meaning: "v. 彻底转变；扭转 a. 相反的" }
    ],
    memory: "re（相反）+ vers（转）+ e→反着转→彻底转变；扭转",
    derivatives: "reversal [rɪˈvɜːsl] n. 反转  reversible [rɪˈvɜːsəbl] a. 可逆的；可医治的",
    phrases: "reverse the negative influences 扭转负面影响  the reverse side 背面",
    synonyms: "contrary 相反的",
    exam: {
      en: "Brexit is seen by some as an opportunity to reverse a recent trend towards the UK importing food.",
      source: "2021年英语二",
      zh: "一些人认为，英国脱欧是一个机会，可以借此扭转英国最近粮食（依赖）进口的趋势。"
    }
  },
  {
    id: "u02_016_version",
    unit: 2,
    page: 23,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "version",
    entries: [
      { phonetic: "[ˈvɜːʃn]", meaning: "n. 版本；变体；说法" }
    ],
    memory: "vers（转）+ ion（名词后缀）→转换后的形式→版本；变体",
    derivatives: "",
    phrases: "a reworked version 改编版本  the official version of events 官方对事件的说法",
    synonyms: "edition 版本",
    exam: {
      en: "The problem was that too many customers were using the basic, free version of their product.",
      source: "2023年英语二",
      zh: "问题在于，太多客户一直在使用其产品的基础免费版本。"
    }
  },
  {
    id: "u02_017_universal",
    unit: 2,
    page: 23,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "universal",
    entries: [
      { phonetic: "[ˌjuːnɪˈvɜːsl]", meaning: "a. 普遍的；全世界的" }
    ],
    memory: "uni（单一）+ vers（转）+ al（形容词后缀）→转化为整体，涵盖一切→普遍的",
    derivatives: "universally [ˌjuːnɪˈvɜːsəli] ad. 一致地；普遍地  universality [ˌjuːnɪvɜːˈsæləti] n. 普遍性；广泛性",
    phrases: "universal principles 普遍法则  universal diseases 世界性的疾病",
    synonyms: "widespread 普遍的  worldwide 全世界的",
    exam: {
      en: "As degrees became universal, they became devalued.",
      source: "2022年英语一",
      zh: "随着学位的普及，其价值也随之降低。"
    }
  },
  {
    id: "u02_018_universe",
    unit: 2,
    page: 23,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "universe",
    entries: [
      { phonetic: "[ˈjuːnɪvɜːs]", meaning: "n. 宇宙" }
    ],
    memory: "uni（单一）+ vers（转）+ e→合为一体旋转→宇宙",
    derivatives: "",
    phrases: "in the universe 在宇宙中",
    synonyms: "",
    exam: {
      en: "Before each of their revelations, many thinkers at the time had sustained more ancient ways of thinking, including the geo-centric view that the Earth was at the centre of our universe.",
      source: "2020年英语一",
      zh: "在他们的每项发现之前，当时的许多思想家一直沿袭着更加古老的思维模式，其中包括认为地球处于宇宙中心的地心说。"
    }
  },
  {
    id: "u02_019_conversely",
    unit: 2,
    page: 23,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "conversely",
    entries: [
      { phonetic: "[ˈkɒnvɜːsli]", meaning: "ad. 相反地" }
    ],
    memory: "con（加强）+ vers（转）+ e + ly（副词后缀）→转向另一面→相反地",
    derivatives: "",
    phrases: "",
    synonyms: "on the contrary 相反地",
    exam: {
      en: "Conversely, someone with a small frame may have high body fat but a normal BMI.",
      source: "2014年英语二",
      zh: "相反，一个身材瘦小的人可能体脂率很高，但身体质量指数却处于正常范围。"
    }
  },
  {
    id: "u02_020_controversy",
    unit: 2,
    page: 23,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "controversy",
    entries: [
      { phonetic: "[ˈkɒntrəvɜːsi]", meaning: "n. 争议；争论" }
    ],
    memory: "contro（反对）+ vers（转）+ y（名词后缀）→向相反方向转动的事物或观点→争议；争论",
    derivatives: "",
    phrases: "spark/arouse controversy 引发争议  settle the prior controversies 解决先前争议",
    synonyms: "combat/debate/dispute 争论",
    exam: {
      en: "Some blame for the current controversy belongs to astronomers.",
      source: "2017年英语一",
      zh: "目前的争议在一定程度上应归咎于天文学家。"
    }
  },
  {
    id: "u02_021_controversial",
    unit: 2,
    page: 24,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "controversial",
    entries: [
      { phonetic: "[ˌkɒntrəˈvɜːʃl]", meaning: "a. 有争议的；引起争论的" }
    ],
    memory: "",
    derivatives: "",
    phrases: "a controversial view/product 有争议的观点/产品",
    synonyms: "",
    exam: {
      en: "He has failed to understand that monarchies have largely survived because they provide a service—as non-controversial and non-political heads of state.",
      source: "2015年英语一",
      zh: "他不明白王室家族之所以得以存续，很大程度上是因为他们提供了一项服务——担任既无争议又不涉及政治的国家元首。"
    }
  },
  {
    id: "u02_022_divorce",
    unit: 2,
    page: 24,
    category: "常考词",
    rootGroup: "-vert-/-vers-: 转",
    word: "divorce",
    entries: [
      { phonetic: "[dɪˈvɔːs]", meaning: "n. 离婚；分离 v. 与（某人）离婚；分离" }
    ],
    memory: "di（分开）+ vorc（=vers，转）+ e→夫妻两个转向不同方向→离婚；分离",
    derivatives: "divorced [dɪˈvɔːst] a. 离婚的",
    phrases: "divorce rate 离婚率  a divorce between A and B A与B的分离/脱节  get divorced 离婚  divorce A from B 使A脱离B",
    synonyms: "",
    exam: {
      en: "Divorce is legal and easy to obtain, but not common.",
      source: "2016年英语一",
      zh: "离婚是合法的，而且手续简便，但并非社会常态。"
    }
  },
  {
    id: "u02_023_advisable",
    unit: 2,
    page: 24,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "advisable",
    entries: [
      { phonetic: "[ədˈvaɪzəbl]", meaning: "a. 明智的；可取的" }
    ],
    memory: "ad（去）+ vis（看）+ able（形容词后缀）→看一眼觉得可行→可取的",
    derivatives: "advisability [ədˌvaɪzəˈbɪləti] n. 明智性",
    phrases: "",
    synonyms: "wise/sensible 明智的",
    exam: {
      en: "It is advisable for students to choose an extracurricular activity that is related to their future study at college.",
      source: "2024年英语二",
      zh: "对于学生来说，选择一项与未来大学学习有关的课外活动是明智的。"
    }
  },
  {
    id: "u02_024_division",
    unit: 2,
    page: 24,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "division",
    entries: [
      { phonetic: "[dɪˈvɪʒn]", meaning: "n. 分隔；分歧；部门；除法" }
    ],
    memory: "di（分开）+ vis（看）+ ion（名词后缀）→分开来看→分隔",
    derivatives: "",
    phrases: "division of labor 劳动分工  division of science and the humanities 科学和人文的分歧  the company's sales division 公司销售部  do division 做除法",
    synonyms: "separation 分隔  disagreement/difference 分歧  department/sector 部门",
    exam: {
      en: "A great deal of attention is being paid today to the so-called digital divide—the division of the world into the info (information) rich and the info poor.",
      source: "2001年",
      zh: "如今，人们正高度关注被称为“数字鸿沟”的现象——世界被分为信息资源丰富区和信息资源贫乏区。"
    }
  },
  {
    id: "u02_025_invisible",
    unit: 2,
    page: 24,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "invisible",
    entries: [
      { phonetic: "[ɪnˈvɪzəbl]", meaning: "a. 看不见的；隐形的；无形的" }
    ],
    memory: "in（不）+ vis（看）+ ible（形容词后缀）→看不见的；隐形的；无形的",
    derivatives: "",
    phrases: "virtually/practically/almost invisible 几乎看不到  an invisible border 无形的界限",
    synonyms: "intangible 无形的",
    exam: {
      en: "The English language teaching sector directly earns nearly £1.3 billion for the UK in invisible exports and our other education related exports earn up to £10 billion a year more.",
      source: "2017年英语一",
      zh: "英语教育行业通过无形出口每年直接为英国赚取近13亿英镑，我们其他教育相关出口每年再额外获得高达100亿英镑的收益。"
    }
  },
  {
    id: "u02_026_provision",
    unit: 2,
    page: 25,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "provision",
    entries: [
      { phonetic: "[prəˈvɪʒn]", meaning: "n. 条款；供应；供应品；准备" }
    ],
    memory: "pro（向前）+ vis（看）+ ion（名词后缀）→提前看好以准备→供应",
    derivatives: "provisional [prəˈvɪʒənl] a. 临时的；暂定的  provide [prəˈvaɪd] v. 提供；规定  provider [prəˈvaɪdə(r)] n. 供应者",
    phrases: "new international tax provisions 国际税收新规  the provision of all these activities in schools 在学校中提供所有这些活动  make provision for 为……做准备",
    synonyms: "item 条款  supply 供应  preparation 准备",
    exam: {
      en: "The provisions may hinder business development.",
      source: "2022年英语一",
      zh: "（个人申诉）条款可能会阻碍企业发展。"
    }
  },
  {
    id: "u02_027_revise",
    unit: 2,
    page: 25,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "revise",
    entries: [
      { phonetic: "[rɪˈvaɪz]", meaning: "v. 修改；修正；修订；复习" }
    ],
    memory: "re（再）+ vis（看）+ e→再看一遍→复习",
    derivatives: "revision [rɪˈvɪʒn] n. 修订；复习",
    phrases: "revise thinking 修改思路  revise a dictionary 修订词典  revise one's history notes 复习历史课笔记",
    synonyms: "amend 修正  edit 校订  review 复习",
    exam: {
      en: "Grammar, punctuation, and spelling can wait until you revise.",
      source: "2008年",
      zh: "语法、标点和拼写可以等到修改时再考虑。"
    }
  },
  {
    id: "u02_028_supervise",
    unit: 2,
    page: 25,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "supervise",
    entries: [
      { phonetic: "[ˈsuːpəvaɪz]", meaning: "v. 监督；指导；管理" }
    ],
    memory: "super（在……上面）+ vis（看）+ e→在上面看着→监督",
    derivatives: "supervision [ˌsuːpəˈvɪʒn] n. 监督  supervisor [ˈsuːpəvaɪzə(r)] n. 监督人；指导者",
    phrases: "supervise start-ups' operation 监督初创企业的运营  supervise a team 管理一个团队",
    synonyms: "conduct/direct 指导  manage/run 管理",
    exam: {
      en: "In 1924 America's National Research Council sent two engineers to supervise a series of experiments at a telephone-parts factory called the Hawthorne Plant near Chicago.",
      source: "2010年英语一",
      zh: "1924年，美国国家研究委员会派了两名工程师到芝加哥附近一家名为霍桑工厂的电话配件厂去指导一系列实验。"
    }
  },
  {
    id: "u02_029_visible",
    unit: 2,
    page: 25,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "visible",
    entries: [
      { phonetic: "[ˈvɪzəbl]", meaning: "a. 看得见的；可见的；明显的" }
    ],
    memory: "vis（看）+ ible（形容词后缀）→看得见的",
    derivatives: "visibility [ˌvɪzəˈbɪləti] n. 能见度",
    phrases: "visible light 可见光  with visible impatience 明显地不耐烦",
    synonyms: "obvious/distinct/evident 明显的",
    exam: {
      en: "How do archaeologists know where to find what they are looking for when there is nothing visible on the surface of the ground?",
      source: "2014年英语一",
      zh: "在地表什么也看不见的情况下，考古学家怎么知道去哪里能找到他们想要寻找的东西？"
    }
  },
  {
    id: "u02_030_vision",
    unit: 2,
    page: 26,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "vision",
    entries: [
      { phonetic: "[ˈvɪʒn]", meaning: "n. 憧憬；远见卓识；视野；想象；视力" }
    ],
    memory: "vis（看）+ ion（名词后缀）→看见的动作或所见之物→视野；视力",
    derivatives: "visionary [ˈvɪʒənri] a. 有远见的  n. 有远见的人",
    phrases: "a vision of the future 对未来的憧憬  a leader of vision 有远见的领导  field of vision 视野  normal vision 视力正常",
    synonyms: "view/horizon 视野  imagination 想象  eyesight 视力",
    exam: {
      en: "Such visions are based on the downsides of being unemployed in a society built on the concept of employment.",
      source: "2017年英语二",
      zh: "这种设想基于一个现实：在一个建立在就业概念之上的社会中，失业会带来种种不利影响。"
    }
  },
  {
    id: "u02_031_visual",
    unit: 2,
    page: 26,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "visual",
    entries: [
      { phonetic: "[ˈvɪʒuəl]", meaning: "a. 视觉的 n. 视觉资料" }
    ],
    memory: "vis（看）+ u + al（形容词后缀）→与看相关的→视觉的",
    derivatives: "visualise/-ize [ˈvɪʒuəlaɪz] v. 想象；视觉化",
    phrases: "visual artists 视觉艺术家  striking visuals 醒目的视觉资料",
    synonyms: "",
    exam: {
      en: "The founders deliberately focused their projects around light—hence the ‘visual studies’ in the name.",
      source: "2022年英语一",
      zh: "创始人特意将他们的项目重点放在了光线方面——因此项目名称中就有了“视觉研究”这一表述。"
    }
  },
  {
    id: "u02_032_evidence",
    unit: 2,
    page: 26,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "evidence",
    entries: [
      { phonetic: "[ˈevɪdəns]", meaning: "n. 证据；迹象" }
    ],
    memory: "e（出）+ vid（看）+ ence（名词后缀）→看得出的东西→证据",
    derivatives: "",
    phrases: "manufacture evidence 伪造证据  solid evidence 确凿的证据  evidence of prosperity 繁荣的迹象",
    synonyms: "proof 证据  indication/sign 迹象",
    exam: {
      en: "But where is the evidence to support such alarmist advice?",
      source: "2020年英语一",
      zh: "但是，哪里有证据支持这种危言耸听的建议呢？"
    }
  },
  {
    id: "u02_033_evident",
    unit: 2,
    page: 26,
    category: "常考词",
    rootGroup: "-vis-/-vid-: 看",
    word: "evident",
    entries: [
      { phonetic: "[ˈevɪdənt]", meaning: "a. 明显的" }
    ],
    memory: "e（出）+ vid（看）+ ent（形容词后缀）→能看出来的→明显的",
    derivatives: "",
    phrases: "",
    synonyms: "obvious/distinct/visible 明显的",
    exam: {
      en: "This tendency in the natural sciences has long been evident in the social sciences too.",
      source: "2012年英语一",
      zh: "自然科学的这种趋势，在社会科学领域同样也长期存在。"
    }
  },
  {
    id: "u02_034_revive",
    unit: 2,
    page: 26,
    category: "常考词",
    rootGroup: "-viv-/-vit-: 生命",
    word: "revive",
    entries: [
      { phonetic: "[rɪˈvaɪv]", meaning: "v. 使恢复；使复苏" }
    ],
    memory: "re（再）+ viv（生命）+ e→再次赋予生命→使恢复；使复苏",
    derivatives: "revival [rɪˈvaɪvl] n. 复兴；复苏",
    phrases: "revive the business dynamism 复苏商业活力  revive historical terms 复兴历史词汇",
    synonyms: "recover 恢复",
    exam: {
      en: "Actions should be taken to revive the art of listening.",
      source: "2026年英语一",
      zh: "应采取行动，重振倾听的艺术。"
    }
  },
  {
    id: "u02_035_survival",
    unit: 2,
    page: 27,
    category: "常考词",
    rootGroup: "-viv-/-vit-: 生命",
    word: "survival",
    entries: [
      { phonetic: "[səˈvaɪvl]", meaning: "n. 存活；生存" }
    ],
    memory: "sur（超过）+ viv（生命）+ al（名词后缀）→战胜苦难活下来→存活",
    derivatives: "",
    phrases: "survival of the fittest 适者生存  struggle for survival 挣扎求生",
    synonyms: "",
    exam: {
      en: "Legislation is moving through the House that would save USPS an estimated $28.6 billion over five years, which could help pay for new vehicles, among other survival measures.",
      source: "2018年英语一",
      zh: "法规正在众议院接受审议，该法规会在五年中使美国邮政总局节省约286亿美元，这笔资金可用于支付购买新运输工具以及采取其他生存措施所需的费用。"
    }
  },
  {
    id: "u02_036_survive",
    unit: 2,
    page: 27,
    category: "常考词",
    rootGroup: "-viv-/-vit-: 生命",
    word: "survive",
    entries: [
      { phonetic: "[səˈvaɪv]", meaning: "v. 生存；存活；幸存" }
    ],
    memory: "sur（超过）+ viv（生命）+ e→活过困境→生存；幸存",
    derivatives: "",
    phrases: "survive from 从……中存活下来  survive on 靠……生存",
    synonyms: "",
    exam: {
      en: "While Europe's monarchies will no doubt be smart enough to survive for some time to come, it is the British royals who have most to fear from the Spanish example.",
      source: "2015年英语一",
      zh: "欧洲王室成员无疑足够聪明，能够继续在未来一段时间内存留，但正是英国王室成员应从西班牙警诫中感受到最大恐慌。"
    }
  },
  {
    id: "u02_037_vivid",
    unit: 2,
    page: 27,
    category: "常考词",
    rootGroup: "-viv-/-vit-: 生命",
    word: "vivid",
    entries: [
      { phonetic: "[ˈvɪvɪd]", meaning: "a. 逼真的；生动的；鲜明的；鲜艳的" }
    ],
    memory: "viv（生命）+ id（形容词后缀）→充满生命力的→生动的",
    derivatives: "vividly [ˈvɪvɪdli] ad. 生动地",
    phrases: "vivid dreams 清晰梦境  a vivid account 生动描述  the vivid green of leaves in spring 春天嫩叶的鲜绿色",
    synonyms: "lifelike 逼真的；生动的  bright 鲜明的",
    exam: {
      en: "These vivid photographs were another thing entirely.",
      source: "2023年英语一",
      zh: "这些生动逼真的照片（带给人的感触）完全不同。"
    }
  },
  {
    id: "u02_038_vital",
    unit: 2,
    page: 27,
    category: "常考词",
    rootGroup: "-viv-/-vit-: 生命",
    word: "vital",
    entries: [
      { phonetic: "[ˈvaɪtl]", meaning: "a. 对……极重要的；必不可少的" }
    ],
    memory: "vit（生命）+ al（形容词后缀）→与生命相关的→必不可少的",
    derivatives: "vitality [vaɪˈtæləti] n. 活力",
    phrases: "a vital source of income 重要收入来源",
    synonyms: "important/significant/crucial/essential/critical 重要的",
    exam: {
      en: "Over-excited people tend to neglect vital things.",
      source: "1998年",
      zh: "过于兴奋的人容易忽视极为重要的事情。"
    }
  },
  {
    id: "u02_039_advocate",
    unit: 2,
    page: 27,
    category: "常考词",
    rootGroup: "-voc-/-vok-: 声音；喊叫",
    word: "advocate",
    entries: [
      { phonetic: "[ˈædvəkət]", meaning: "n. 拥护者；提倡者" },
      { phonetic: "[ˈædvəkeɪt]", meaning: "v. 提倡；拥护" }
    ],
    memory: "ad（向）+ voc（声音）+ ate（动词后缀）→为某事发声→提倡",
    derivatives: "advocacy [ˈædvəkəsi] n. 拥护",
    phrases: "advocate for 提倡；拥护",
    synonyms: "champion/support 拥护",
    exam: {
      en: "She exhibits the idealism common to many advocates of sustainability, be it in food or in energy.",
      source: "2013年英语一",
      zh: "她表现出许多可持续发展倡导者（无论是在食品领域还是在能源领域）共有的理想主义。"
    }
  },
  {
    id: "u02_040_provoke",
    unit: 2,
    page: 28,
    category: "常考词",
    rootGroup: "-voc-/-vok-: 声音；喊叫",
    word: "provoke",
    entries: [
      { phonetic: "[prəˈvəʊk]", meaning: "v. 激起；引发；激怒" }
    ],
    memory: "pro（向前）+ vok（喊叫）+ e→站在别人面前叫喊→激起",
    derivatives: "",
    phrases: "provoke a technological revolution 激起一场技术革命  provoke sb. into doing sth. 激怒某人做某事",
    synonyms: "arouse/stir/evoke 激起  trigger 引发  irritate 激怒",
    exam: {
      en: "Second, novelty itself frequently provokes disbelief.",
      source: "2012年英语一",
      zh: "第二，新奇事物本就容易招致怀疑。"
    }
  },
  {
    id: "u02_041_capture",
    unit: 2,
    page: 28,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "capture",
    entries: [
      { phonetic: "[ˈkæptʃə(r)]", meaning: "v. 捕获；攻占；夺得；吸引 n. 捕获" }
    ],
    memory: "capt（拿）+ ure（名词后缀）→拿住→捕获",
    derivatives: "captive [ˈkæptɪv] n. 俘虏；囚徒 a. 受控制的；被关起来的  captivity [kæpˈtɪvəti] n. 囚禁",
    phrases: "capture a city 攻占一座城市  capture a new market 占有新市场  capture one's attention 吸引某人的注意  data capture 数据采集",
    synonyms: "seize 攻占  appeal/attract 吸引",
    exam: {
      en: "A children's author and poet who had become a keen amateur photographer, Peters watched the butterflies and idly wondered if he could capture them in flight.",
      source: "2025年英语一",
      zh: "彼得斯是一位儿童作家和诗人，此时的他已成为一个业余摄影迷，他观察着这些蝴蝶，漫不经心地想着自己能否捕捉到它们飞翔的样子。"
    }
  },
  {
    id: "u02_042_capable",
    unit: 2,
    page: 28,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "capable",
    entries: [
      { phonetic: "[ˈkeɪpəbl]", meaning: "a. 有能力的；可以……的" }
    ],
    memory: "cap（拿）+ able（形容词后缀）→能拿住的→有能力的",
    derivatives: "capability [ˌkeɪpəˈbɪləti] n. 能力；军事力量",
    phrases: "be capable of 能够",
    synonyms: "able/competent 有能力的",
    exam: {
      en: "Not all writers are capable of journalistic writing.",
      source: "2010年英语一",
      zh: "并不是所有作家都能胜任新闻写作。"
    }
  },
  {
    id: "u02_043_capacity",
    unit: 2,
    page: 28,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "capacity",
    entries: [
      { phonetic: "[kəˈpæsəti]", meaning: "n. 容量；能力；职位；生产能力" }
    ],
    memory: "cap（拿）+ acity（名词后缀）→能拿的量→容量",
    derivatives: "",
    phrases: "storage capacity 存储容量  act in a professional capacity 以专业的身份做事  excess capacity 产能过剩",
    synonyms: "ability/competence 能力  position/post 职位  productivity 生产能力",
    exam: {
      en: "And capacity in social care needs to be greater, to support the growing number of people living with long-term conditions.",
      source: "2025年英语二",
      zh: "社会护理服务的能力亟须提高，以帮助越来越多患有慢性疾病的人群。"
    }
  },
  {
    id: "u02_044_acceptance",
    unit: 2,
    page: 29,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "acceptance",
    entries: [
      { phonetic: "[əkˈseptəns]", meaning: "n. 接受；承认；认可" }
    ],
    memory: "ac（来）+ cept（拿）+ ance（名词后缀）→拿来→接受",
    derivatives: "accept [əkˈsept] v. 接受；同意；承担",
    phrases: "passive acceptance 被动接受  gain widespread acceptance 获得广泛赞同",
    synonyms: "recognition 承认；认可",
    exam: {
      en: "Integrity had collapsed, she argued, because of a collective acceptance that the only “sorting mechanism” in society should be profit and the market.",
      source: "2015年英语一",
      zh: "她坚决认为，诚信已崩塌，因为人们普遍认同：社会中唯一的“分选机制”就应该是利润和市场。"
    }
  },
  {
    id: "u02_045_concept",
    unit: 2,
    page: 29,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "concept",
    entries: [
      { phonetic: "[ˈkɒnsept]", meaning: "n. 概念；观念" }
    ],
    memory: "con（共同）+ cept（拿）→共同取得的想法→概念",
    derivatives: "conceptual [kənˈseptʃuəl] a. 概念的；观念的",
    phrases: "a designing concept 设计理念",
    synonyms: "conception/notion 概念  idea 观念",
    exam: {
      en: "Many argue that it is a flawed concept.",
      source: "2017年英语一",
      zh: "很多人坚称，这是个有缺陷的概念。"
    }
  },
  {
    id: "u02_046_conception",
    unit: 2,
    page: 29,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "conception",
    entries: [
      { phonetic: "[kənˈsepʃn]", meaning: "n. 概念；构想；理解；设想；怀孕" }
    ],
    memory: "",
    derivatives: "",
    phrases: "from conception to completion 从构想到完成  beyond conception 难以想象  the moment of conception 受孕的一刻",
    synonyms: "assumption 设想",
    exam: {
      en: "We reason together, challenge, revise, and complete each other's reasoning and each other's conceptions of reason.",
      source: "2012年英语一",
      zh: "我们一起论证、质疑、修改并相互完善彼此的推理以及彼此对理性的理解。"
    }
  },
  {
    id: "u02_047_conceive",
    unit: 2,
    page: 29,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "conceive",
    entries: [
      { phonetic: "[kənˈsiːv]", meaning: "v. 构思；想象；设想；怀孕" }
    ],
    memory: "con（共同）+ ceive（拿）→把想法拿到一起→构思",
    derivatives: "",
    phrases: "(cannot) conceive of (doing) sth.（无法）想象/设想（做）某事  conceive of A as B 将A想象成B  conceive a child 怀孕",
    synonyms: "imagine 想象",
    exam: {
      en: "Our immediate future is hard to conceive.",
      source: "2013年英语一",
      zh: "人类的近期未来是难以设想的。"
    }
  },
  {
    id: "u02_048_exception",
    unit: 2,
    page: 29,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "exception",
    entries: [
      { phonetic: "[ɪkˈsepʃn]", meaning: "n. 例外；例外的事物" }
    ],
    memory: "ex（向外）+ cept（拿）+ ion（名词后缀）→从整体里往外拿出来的东西→例外",
    derivatives: "",
    phrases: "no/without exception 无例外地",
    synonyms: "",
    exam: {
      en: "But these sites are exceptions to the norm.",
      source: "2014年英语一",
      zh: "但这些遗址都属于特例。"
    }
  },
  {
    id: "u02_049_exceptional",
    unit: 2,
    page: 29,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "exceptional",
    entries: [
      { phonetic: "[ɪkˈsepʃənl]", meaning: "a. 异常的；杰出的" }
    ],
    memory: "",
    derivatives: "exceptionally [ɪkˈsepʃənəli] ad. 极其；非常地",
    phrases: "in exceptional circumstances 在特殊情况下  an exceptional job 一份出色的工作",
    synonyms: "",
    exam: {
      en: "For such people and many more perhaps not so exceptional, the proper formulation is, “Succeed at all costs but avoid appearing ambitious.”",
      source: "2000年",
      zh: "对于这些人以及更多也许没这么优秀的人而言，最合适的诠释是“不惜一切代价获得成功，但避免表现出雄心勃勃”。"
    }
  },
  {
    id: "u02_050_perceive",
    unit: 2,
    page: 30,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "perceive",
    entries: [
      { phonetic: "[pəˈsiːv]", meaning: "v. 认为；将……视为；察觉；注意到" }
    ],
    memory: "per（完全）+ ceive（抓）→完全抓住→察觉；注意到",
    derivatives: "perception [pəˈsepʃn] n. 感知；看法  perceptive [pəˈseptɪv] a. 感觉的；有洞察力的",
    phrases: "perceive as 认为；视为  perceive the sensitivity of personal data 察觉个人数据的敏感性",
    synonyms: "think/consider/deem 认为  treat/regard 视为  detect 察觉  observe/notice 注意到",
    exam: {
      en: "Look for cues about how others perceive you.",
      source: "2016年英语一",
      zh: "留意那些反映其他人如何看待你的线索。"
    }
  },
  {
    id: "u02_051_anticipate",
    unit: 2,
    page: 30,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "anticipate",
    entries: [
      { phonetic: "[ænˈtɪsɪpeɪt]", meaning: "v. 预期；预料；期望" }
    ],
    memory: "anti（前）+ cip（拿）+ ate（动词后缀）→提前去拿→期望",
    derivatives: "anticipation [ænˌtɪsɪˈpeɪʃn] n. 预期",
    phrases: "anticipate results 预测结果",
    synonyms: "expect 预期；预料  hope 期望",
    exam: {
      en: "And to anticipate every imaginable driving situation is a difficult programming problem.",
      source: "2019年英语一",
      zh: "而且，预测所有可能出现的驾驶情景是一个棘手的编程难题。"
    }
  },
  {
    id: "u02_052_recipient",
    unit: 2,
    page: 30,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "recipient",
    entries: [
      { phonetic: "[rɪˈsɪpiənt]", meaning: "n. 接受者" }
    ],
    memory: "re（回）+ cip（拿）+ i + ent（名词后缀）→拿回东西的人→接受者",
    derivatives: "",
    phrases: "recipients of an award 获奖者",
    synonyms: "receiver 接受者",
    exam: {
      en: "Shortlists for job interviews, election ballot papers, lists of conference speakers and attendees: all tend to be drawn up alphabetically, and their recipients lose interest as they plough through them.",
      source: "2004年",
      zh: "求职面试名单、投票选举名单、与会发言人和与会者名单，它们往往都是按照字母先后顺序拟定的，当拿到名单的人们费劲儿地从头看到尾时，其兴趣也渐趋寥寥了。"
    }
  },
  {
    id: "u02_053_principle",
    unit: 2,
    page: 30,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "principle",
    entries: [
      { phonetic: "[ˈprɪnsəpl]", meaning: "n. 道德原则；原则；原理" }
    ],
    memory: "prin（首要）+ cip（抓）+ le（名词后缀）→最需要被抓住的东西→原则；原理",
    derivatives: "",
    phrases: "moral principles 道德原则  on the principle of 根据……的原则  the principles of science 科学原理  in principle 原则上；大体上",
    synonyms: "ethics/morality 道德准则",
    exam: {
      en: "Principles are hard to be clearly expressed.",
      source: "2015年英语一",
      zh: "原则很难被清楚地表达出来。"
    }
  },
  {
    id: "u02_054_principal",
    unit: 2,
    page: 30,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "principal",
    entries: [
      { phonetic: "[ˈprɪnsəpl]", meaning: "a. 主要的；最重要的 n. 大学校长" }
    ],
    memory: "prin（首要）+ cip（拿）+ al（形容词后缀）→抓住第一位的→主要的",
    derivatives: "principally [ˈprɪnsəpli] ad. 主要地",
    phrases: "a principal requirement 首要条件  principal forces 主要力量  serve as principal 担任校长",
    synonyms: "foremost 最重要的  president 校长",
    exam: {
      en: "In many parts of the world renewable energy is already a principal energy source.",
      source: "2018年英语二",
      zh: "在世界很多地区，可再生能源已成为主要能源来源。"
    }
  },
  {
    id: "u02_055_occupy",
    unit: 2,
    page: 31,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "occupy",
    entries: [
      { phonetic: "[ˈɒkjupaɪ]", meaning: "v. 占用；占据；忙着" }
    ],
    memory: "oc（加强）+ cup（拿）+ y→牢牢拿住→占据",
    derivatives: "",
    phrases: "occupy their conscious working memory 占用他们有意识的工作记忆  occupy a part of the country 占领该国的部分地区  occupy oneself with/in doing sth. 忙于做某事",
    synonyms: "",
    exam: {
      en: "Just 25 per cent of the country’s land is suitable for crop-growing, most of which is already occupied by arable fields.",
      source: "2021年英语二",
      zh: "只有25%的国土适合种植作物，其中大部分已经被耕地占据。"
    }
  },
  {
    id: "u02_056_occupation",
    unit: 2,
    page: 31,
    category: "常考词",
    rootGroup: "-cap-/-capt-/-cept-/-ceive-/-cip-/-cup-: 拿，抓，握住",
    word: "occupation",
    entries: [
      { phonetic: "[ˌɒkjuˈpeɪʃn]", meaning: "n. 工作；职业；占领；消遣" }
    ],
    memory: "oc（加强）+ cup（拿）+ ation（名词后缀）→占领",
    derivatives: "",
    phrases: "middle-class occupations 中产职业  the occupation of a sovereign nation 对一个主权国家的占领  a pleasant occupation 一项愉快的消遣",
    synonyms: "job/profession 职业  recreation/pastime 消遣",
    exam: {
      en: "A fifth grader gets a homework assignment to select his future career path from a list of occupations.",
      source: "2018年英语二",
      zh: "一个五年级学生拿到一份家庭作业，要求从一份职业列表中选择将来的职业道路。"
    }
  },
  {
    id: "u02_057_dedicate",
    unit: 2,
    page: 31,
    category: "常考词",
    rootGroup: "-dic-/-dict-: 说，断言",
    word: "dedicate",
    entries: [
      { phonetic: "[ˈdedɪkeɪt]", meaning: "v. 奉献；献身于；献给" }
    ],
    memory: "de（加强）+ dic（说）+ ate（动词后缀）→郑重说出→献给",
    derivatives: "dedication [ˌdedɪˈkeɪʃn] n. 奉献  dedicated [ˈdedɪkeɪtɪd] a. 献身的；专心致志的",
    phrases: "dedicate oneself to 献身于……；致力于……  dedicate sth. to sb. 献某作品给某人",
    synonyms: "",
    exam: {
      en: "That’s one reason why we have launched Arc, a new publication dedicated to the near future.",
      source: "2013年英语一",
      zh: "这正是我们创建《弧》这样一本致力于研究近期未来的新刊物的原因之一。"
    }
  },
  {
    id: "u02_058_indicate",
    unit: 2,
    page: 31,
    category: "常考词",
    rootGroup: "-dic-/-dict-: 说，断言",
    word: "indicate",
    entries: [
      { phonetic: "[ˈɪndɪkeɪt]", meaning: "v. 表明；显示；暗示；指示" }
    ],
    memory: "in（进入）+ dic（说）+ ate（动词后缀）→针对某事说出看法→表明；指示",
    derivatives: "indicative [ɪnˈdɪkətɪv] a. 指示的  indication [ˌɪndɪˈkeɪʃn] n. 表明；显示",
    phrases: "indicate their effect on people’s buying power 表明它们对人们购买力的影响  indicate the danger of fire 暗示火灾的危险性  indicate the quickest route 指出最快捷的路线",
    synonyms: "manifest/show/display 表明；显示  hint/imply 暗示  direct/instruct 指示",
    exam: {
      en: "The survey conducted by Harris Poll indicates that more Americans are willing to work in retirement.",
      source: "2022年英语二",
      zh: "哈里斯民意调查公司进行的调查表明越来越多的美国人愿意退休后继续工作。"
    }
  },
  {
    id: "u02_059_addict",
    unit: 2,
    page: 32,
    category: "常考词",
    rootGroup: "-dic-/-dict-: 说，断言",
    word: "addict",
    entries: [
      { phonetic: "[ˈædɪkt]", meaning: "n. 瘾君子 v. 使上瘾；使沉迷" }
    ],
    memory: "ad（去）+ dict（说）→对着一个人反复说，使其服从→使上瘾",
    derivatives: "addictive [əˈdɪktɪv] a. 上瘾的  addiction [əˈdɪkʃn] n. 上瘾；沉溺",
    phrases: "a drug addict 吸食毒品成瘾的人",
    synonyms: "",
    exam: {
      en: "Part of the problem is that many homeless adults are addicted to alcohol or drugs.",
      source: "2006年",
      zh: "部分问题在于，许多无家可归的成年人都是酒鬼或者瘾君子。"
    }
  },
  {
    id: "u02_060_contradict",
    unit: 2,
    page: 32,
    category: "常考词",
    rootGroup: "-dic-/-dict-: 说，断言",
    word: "contradict",
    entries: [
      { phonetic: "[ˌkɒntrəˈdɪkt]", meaning: "v. 相矛盾；反驳" }
    ],
    memory: "contra（相反）+ dict（说）→说相反的话→反驳",
    derivatives: "contradiction [ˌkɒntrəˈdɪkʃn] n. 矛盾；反驳",
    phrases: "contradict oneself 自相矛盾  contradict his remarks 反驳他的言论",
    synonyms: "refute 反驳",
    exam: {
      en: "Sagan is more concerned with those who believe in ghosts, creationism and other phenomena that contradict the scientific worldview.",
      source: "1998年",
      zh: "而萨根则更关注那些相信鬼怪、上帝造物论和其他违背科学世界观现象的人。"
    }
  },
  {
    id: "u02_061_dictate",
    unit: 2,
    page: 32,
    category: "常考词",
    rootGroup: "-dic-/-dict-: 说，断言",
    word: "dictate",
    entries: [
      { phonetic: "[dɪkˈteɪt]", meaning: "v. 口述；支配；指使" }
    ],
    memory: "dict（说）+ ate（动词后缀）→用语言命令→支配；指使",
    derivatives: "",
    phrases: "dictate sth. to sb. 向某人口述某事  dictate to sb. 向某人发号施令",
    synonyms: "control/govern/dominate 支配",
    exam: {
      en: "As we grow up, we learn to control our emotions so they are manageable and don’t dictate our behaviours, which is in many ways a good thing.",
      source: "2016年英语二",
      zh: "在成长过程中，我们会学着控制情绪，为的是使其易于控制而不会支配我们的行为，这在许多方面是好事情。"
    }
  },
  {
    id: "u02_062_verdict",
    unit: 2,
    page: 32,
    category: "常考词",
    rootGroup: "-dic-/-dict-: 说，断言",
    word: "verdict",
    entries: [
      { phonetic: "[ˈvɜːdɪkt]", meaning: "n. 裁定；结论" }
    ],
    memory: "ver（真实）+ dict（说）→说出真相→裁定；结论",
    derivatives: "",
    phrases: "reach a verdict 作出裁决  a final verdict 最终裁决/结论",
    synonyms: "ruling 裁定  conclusion 结论",
    exam: {
      en: "The NHS trust responded to Denham’s verdict with necessary adjustments.",
      source: "2018年英语一",
      zh: "英国国家医疗服务体系信托机构针对德纳姆的裁定作出必要调整。"
    }
  },
  {
    id: "u02_063_adequate",
    unit: 2,
    page: 32,
    category: "常考词",
    rootGroup: "-equ-/-equi-: 相等，平均",
    word: "adequate",
    entries: [
      { phonetic: "[ˈædɪkwət]", meaning: "a. 足够的；合格的" }
    ],
    memory: "ad（向）+ equ（相等）+ ate（形容词后缀）→与需求相等的→足够的",
    derivatives: "adequately [ˈædɪkwətli] ad. 充足地  inadequate [ɪnˈædɪkwət] a. 不足的",
    phrases: "adequate exercise 充足的运动  an adequate service 合格的服务",
    synonyms: "enough/sufficient 足够的  eligible 合格的",
    exam: {
      en: "This is an adequate amount so long as it is aimed in the right direction.",
      source: "2013年英语一",
      zh: "只要瞄准正确的（投资）方向，这个数额就是足够的。"
    }
  },
  {
    id: "u02_064_equal",
    unit: 2,
    page: 33,
    category: "常考词",
    rootGroup: "-equ-/-equi-: 相等，平均",
    word: "equal",
    entries: [
      { phonetic: "[ˈiːkwəl]", meaning: "v. 等于；比得上 a. 同样的；平等的" }
    ],
    memory: "equ（相等）+ al（形容词后缀）→平等的",
    derivatives: "equally [ˈiːkwəli] ad. 相等地；此外",
    phrases: "is unlikely to be equalled 不大可能有与之比肩的  be equal to 等于  on equal terms 平等条件下",
    synonyms: "rival 比得上",
    exam: {
      en: "Concluding paragraphs demand equal attention because they leave the reader with a final impression.",
      source: "2008年",
      zh: "结尾段落同样不容忽视，因为它们会给读者留下最终的印象。"
    }
  },
  {
    id: "u02_065_equality",
    unit: 2,
    page: 33,
    category: "常考词",
    rootGroup: "-equ-/-equi-: 相等，平均",
    word: "equality",
    entries: [
      { phonetic: "[ɪˈkwɒləti]", meaning: "n. 平等；均等" }
    ],
    memory: "",
    derivatives: "",
    phrases: "income equality 收入平等  equality of opportunity 机会均等",
    synonyms: "",
    exam: {
      en: "Europe is not a gender-equality heaven.",
      source: "2013年英语二",
      zh: "欧洲并非性别平等的天堂。"
    }
  },
  {
    id: "u02_066_equivalent",
    unit: 2,
    page: 33,
    category: "常考词",
    rootGroup: "-equ-/-equi-: 相等，平均",
    word: "equivalent",
    entries: [
      { phonetic: "[ɪˈkwɪvələnt]", meaning: "n. 等量物 a. 相等的；等量的" }
    ],
    memory: "equi（相等）+ val（价值）+ ent（形容词后缀）→价值相等的→等量的",
    derivatives: "",
    phrases: "be equivalent to 等同于",
    synonyms: "",
    exam: {
      en: "It is deeply uncomfortable—it’s the emotional equivalent of wearing a jacket weighted with stones.",
      source: "2019年英语二",
      zh: "这让人感到极度不适——内心如同穿着一件缀满石块的外套。"
    }
  },
  {
    id: "u02_067_facilitate",
    unit: 2,
    page: 33,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "facilitate",
    entries: [
      { phonetic: "[fəˈsɪlɪteɪt]", meaning: "v. 促进；使便利" }
    ],
    memory: "fac（做）+ ile（形容词后缀，省略e）+ it + ate（动词后缀）→使容易做→促进",
    derivatives: "",
    phrases: "facilitate communication/reform 促进交流/改革",
    synonyms: "promote/accelerate 促进",
    exam: {
      en: "It facilitates public investment in scientific research.",
      source: "2008年",
      zh: "它为科研的公共投资提供了便利。"
    }
  },
  {
    id: "u02_068_facility",
    unit: 2,
    page: 33,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "facility",
    entries: [
      { phonetic: "[fəˈsɪləti]", meaning: "n. 设施；（特定用途）场所；天资" }
    ],
    memory: "fac（做）+ ile（形容词后缀，省略e）+ ity（名词后缀）→做某事的能力→天资",
    derivatives: "",
    phrases: "public sports facilities 公共体育设施  have a facility for 具有……天赋",
    synonyms: "gift/genius/talent 天资",
    exam: {
      en: "Issues arise, however, when developers attempt to create large-scale short-term rental facilities—de facto hotels—to bypass taxes and regulations.",
      source: "2023年英语一",
      zh: "然而，当开发商试图建立大规模的短租场所——实际上是酒店——来规避税收和监管时，问题就出现了。"
    }
  },
  {
    id: "u02_069_faculty",
    unit: 2,
    page: 34,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "faculty",
    entries: [
      { phonetic: "[ˈfæklti]", meaning: "n. 才能，能力；学院；系；（学院或系的）全体教师" }
    ],
    memory: "fac（做）+ ul + ty（名词后缀）→做任何事情的能力→才能；能力",
    derivatives: "",
    phrases: "an extraordinary faculty for learning languages 学习语言的非凡才能  the faculty of law 法学院  junior faculty 初级教师",
    synonyms: "ability/capability 能力  college/academy/institute 学院",
    exam: {
      en: "“Too much too soon either results in injury or burnout,” says Mary Yoke, PhD, a faculty member in the kinesiology department at Indiana University in Bloomington.",
      source: "2022年英语二",
      zh: "印第安纳大学布卢明顿分校的运动机能学系教师玛丽·约克博士说：“（运动）过多、过快会使人受伤或过度疲劳。”"
    }
  },
  {
    id: "u02_070_factor",
    unit: 2,
    page: 34,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "factor",
    entries: [
      { phonetic: "[ˈfæktə(r)]", meaning: "n. 因素；要素" }
    ],
    memory: "fact（做）+ or（名词后缀）→影响做事的东西→因素；要素",
    derivatives: "",
    phrases: "intrinsic factors 内在因素",
    synonyms: "element 要素",
    exam: {
      en: "New research suggests that smell is a crucial factor in guiding elephants—and probably other herbivores—to the best food resources.",
      source: "2024年英语一",
      zh: "新的研究表明，气味是引导大象——可能还有其他食草动物——找到最佳食物资源的关键因素。"
    }
  },
  {
    id: "u02_071_manufacture",
    unit: 2,
    page: 34,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "manufacture",
    entries: [
      { phonetic: "[ˌmænjuˈfæktʃə(r)]", meaning: "v. 成批制造；编造 n. 批量生产；工业品" }
    ],
    memory: "manu（手）+ fact（制作）+ ure（名词后缀）→手工制作→成批制造",
    derivatives: "manufacturer [ˌmænjuˈfæktʃərə(r)] n. 制造商  manufacturing [ˌmænjuˈfæktʃərɪŋ] n. 制造业",
    phrases: "manufacture the class of plastics 生产塑料制品  the manufacture of cars 汽车制造  silk manufactures 丝织品",
    synonyms: "produce 制造",
    exam: {
      en: "Like other human beings, he encounters moral issues even in the everyday performance of his routine duties—he is not supposed to cook his experiments, manufacture evidence, or doctor his reports.",
      source: "2006年",
      zh: "像其他人一样，科学家即使在行使日常职责时也会遇到道德问题——他不应该篡改实验，编造证据，或修改报告。"
    }
  },
  {
    id: "u02_072_artefact_artifact",
    unit: 2,
    page: 34,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "artefact/artifact",
    entries: [
      { phonetic: "[ˈɑːtɪfækt]", meaning: "n. 人工制品；手工艺品" }
    ],
    memory: "arte/arti（=art，技艺）+ fact（制作）→用技艺制造的东西→人工制品",
    derivatives: "",
    phrases: "digital artifacts 数字人工制品  the real value of artifacts 手工艺品的真正价值",
    synonyms: "",
    exam: {
      en: "Hard work should be done to preserve artifacts.",
      source: "2025年英语一",
      zh: "应当努力保存人工制品。"
    }
  },
  {
    id: "u02_073_satisfaction",
    unit: 2,
    page: 35,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "satisfaction",
    entries: [
      { phonetic: "[ˌsætɪsˈfækʃn]", meaning: "n. 满足；满意" }
    ],
    memory: "satis（足够）+ fact（做）+ ion（名词后缀）→做到足够→满足",
    derivatives: "satisfy [ˈsætɪsfaɪ] v. 满足；使满意；使确信  satisfied [ˈsætɪsfaɪd] a. 满意的",
    phrases: "emotional satisfaction 情感上的满足感",
    synonyms: "fulfilment 满足感",
    exam: {
      en: "Yet satisfaction with these material purchases wears off fairly quickly.",
      source: "2014年英语二",
      zh: "然而，这些物质消费带来的满足感很快就会消失。"
    }
  },
  {
    id: "u02_074_affect",
    unit: 2,
    page: 35,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "affect",
    entries: [
      { phonetic: "[əˈfekt]", meaning: "v. 影响；（疾病）侵袭" }
    ],
    memory: "af（来）+ fect（做）→来到某人面前做动作→影响",
    derivatives: "",
    phrases: "be affected with high fever 发高烧",
    synonyms: "influence/impact 影响",
    exam: {
      en: "Such programs do not have to negatively affect the environment, though.",
      source: "2021年英语一",
      zh: "不过，这类计划不一定会对环境产生负面影响。"
    }
  },
  {
    id: "u02_075_effect",
    unit: 2,
    page: 35,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "effect",
    entries: [
      { phonetic: "[ɪˈfekt]", meaning: "n. 效应；影响；结果 v. 引起；实现" }
    ],
    memory: "ef（出）+ fect（做）→事情做完后出来的结果→结果",
    derivatives: "",
    phrases: "a cyclical effect 循环效应  have much/little effect on 对……有很大/几乎没什么影响  cause and effect 因果关系  effect a cure/change/recovery 产生疗效；引起变化；实现复苏",
    synonyms: "impact/influence 影响  result 结果  cause/give rise to 引起",
    exam: {
      en: "Some worry that this is having a destructive effect on society, but Sparrow sees an upside.",
      source: "2023年英语二",
      zh: "有些人担心这一过程正在对社会产生破坏性的影响，但斯帕罗看到了其积极的一面。"
    }
  },
  {
    id: "u02_076_effective",
    unit: 2,
    page: 35,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "effective",
    entries: [
      { phonetic: "[ɪˈfektɪv]", meaning: "a. 有效的；生效的；实际的" }
    ],
    memory: "",
    derivatives: "effectiveness [ɪˈfektɪvnəs] n. 有效性",
    phrases: "effective ways 有效措施  effective date 生效日期  effective wages 实际工资",
    synonyms: "valid 有效的  practical 实际的",
    exam: {
      en: "An effective Washington operator, Hayden sensed that he could capitalize on the expedition’s stunning visuals.",
      source: "2023年英语一",
      zh: "作为华盛顿的一名干才，海登意识到他可以充分利用探险途中收集到的令人惊叹的视觉资料。"
    }
  },
  {
    id: "u02_077_beneficial",
    unit: 2,
    page: 35,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "beneficial",
    entries: [
      { phonetic: "[ˌbenɪˈfɪʃl]", meaning: "a. 有利的；有用的" }
    ],
    memory: "bene（好）+ fic（做）+ ial（形容词后缀）→做了能带来好处的→有利的",
    derivatives: "benefit [ˈbenɪfɪt] n. 益处；福利费 v. 使收益；得益于",
    phrases: "be beneficial to 有利于；对……有益",
    synonyms: "favourable/advantageous 有利的  useful/helpful 有用的",
    exam: {
      en: "Extracurricular activities related to the college major declared on a college application are beneficial, experts suggest.",
      source: "2024年英语二",
      zh: "专家认为，大学申请时申报与专业相关的课外活动是有益的。"
    }
  },
  {
    id: "u02_078_deficiency",
    unit: 2,
    page: 35,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "deficiency",
    entries: [
      { phonetic: "[dɪˈfɪʃnsi]", meaning: "n. 缺乏；不足；缺点" }
    ],
    memory: "de（不）+ fic（做）+ i + ency（名词后缀）→做得不够→不足",
    derivatives: "",
    phrases: "vitamin deficiency 缺乏维生素  mental deficiency 智力缺陷",
    synonyms: "lack/shortage 缺乏；不足  defect/disadvantage/shortcoming/weakness/fault 缺点",
    exam: {
      en: "For example, heavier women are less likely to develop calcium deficiency than thin women.",
      source: "2014年英语二",
      zh: "例如，与苗条的女性相比，较重的女性更不容易缺钙。"
    }
  },
  {
    id: "u02_079_efficiency",
    unit: 2,
    page: 36,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "efficiency",
    entries: [
      { phonetic: "[ɪˈfɪʃnsi]", meaning: "n. 效率；功效" }
    ],
    memory: "ef（出）+ fic（做）+ i + ency（名词后缀）→高效产出→效率",
    derivatives: "",
    phrases: "energy efficiency 能源效率  improve efficiency 提高效率",
    synonyms: "",
    exam: {
      en: "Digital technologies should be used to raise overall work efficiency.",
      source: "2024年英语二",
      zh: "数字技术应该用于提高整体工作效率。"
    }
  },
  {
    id: "u02_080_efficient",
    unit: 2,
    page: 36,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "efficient",
    entries: [
      { phonetic: "[ɪˈfɪʃnt]", meaning: "a. 效率高的；有能力的" }
    ],
    memory: "ef（出）+ fic（做）+ i + ent（形容词后缀）→能高效产出的→效率高的",
    derivatives: "inefficient [ˌɪnɪˈfɪʃnt] a. 低效的  efficiently [ɪˈfɪʃntli] ad. 高效地",
    phrases: "efficient management 高效管理  an efficient secretary 有能力的秘书",
    synonyms: "competent 有能力的",
    exam: {
      en: "However, the long-term effects of the changes will be more comfortable and energy-efficient homes, adds Andrew Mellor, of PRP architects.",
      source: "2023年英语二",
      zh: "但是，PRP建筑设计事务所的安德鲁·梅勒补充道，从长远影响来看，（建筑法规的）变动将提升房屋的舒适度和能效。"
    }
  },
  {
    id: "u02_081_magnificent",
    unit: 2,
    page: 36,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "magnificent",
    entries: [
      { phonetic: "[mæɡˈnɪfɪsnt]", meaning: "a. 壮丽的；华丽的" }
    ],
    memory: "magni（大）+ fic（做）+ ent（形容词后缀）→产生宏大的效果→壮丽的",
    derivatives: "magnificence [mæɡˈnɪfɪsns] n. 壮丽",
    phrases: "magnificent uniforms 华丽的制服",
    synonyms: "splendid 壮丽的",
    exam: {
      en: "When visiting the Baltimore Museum of Art, I came across a magnificent 15th-century Chinese sculpture.",
      source: "2024年英语一",
      zh: "在参观巴尔的摩艺术博物馆时，我看到了一件精美的15世纪的中国雕塑。"
    }
  },
  {
    id: "u02_082_qualification",
    unit: 2,
    page: 36,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "qualification",
    entries: [
      { phonetic: "[ˌkwɒlɪfɪˈkeɪʃn]", meaning: "n. 限定条件；资格；合格" }
    ],
    memory: "qual（性质）+ i + fic（做）+ ation（名词后缀）→具备做某事的性质→资格；合格",
    derivatives: "qualify [ˈkwɒlɪfaɪ] v. 取得资格（或学历）；使具备资格；符合  qualified [ˈkwɒlɪfaɪd] a. 具备……资历（或学历）的；有资格的",
    phrases: "meet the qualifications 符合条件  professional qualifications 职业资格；专业资格",
    synonyms: "",
    exam: {
      en: "Requiring companies to make gender the primary qualification for board membership will inevitably lead to less experienced private sector boards.",
      source: "2020年英语一",
      zh: "要求公司将性别作为加入董事会的首要条件将不可避免地导致私营领域董事会阅历不足。"
    }
  },
  {
    id: "u02_083_sacrifice",
    unit: 2,
    page: 36,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "sacrifice",
    entries: [
      { phonetic: "[ˈsækrɪfaɪs]", meaning: "v. 牺牲；献出 n. 牺牲；祭品" }
    ],
    memory: "sacr（神圣）+ i + fic（做）+ e→为神圣目的做出的举动→牺牲",
    derivatives: "",
    phrases: "sacrifice one’s interests to do sth. 牺牲某人利益做某事  make sacrifices 作出牺牲  animal sacrifices 动物祭品",
    synonyms: "",
    exam: {
      en: "If ambition is to be well regarded, the rewards of ambition—wealth, distinction, control over one’s destiny—must be deemed worthy of the sacrifices made on ambition’s behalf.",
      source: "2000年",
      zh: "如果雄心要得到人们的重视，那么它带来的回报——财富、荣誉、对自身命运的掌控——就必须被认定能抵得上为（实现）雄心壮志所作出的牺牲。"
    }
  },
  {
    id: "u02_084_sufficient",
    unit: 2,
    page: 37,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "sufficient",
    entries: [
      { phonetic: "[səˈfɪʃnt]", meaning: "a. 足够的；充足的" }
    ],
    memory: "suf（下）+ fic（做）+ i + ent（形容词后缀）→下方做好了支撑→足够的；充足的",
    derivatives: "sufficiently [səˈfɪʃntli] ad. 足够；充分  sufficiency [səˈfɪʃnsi] n. 足量",
    phrases: "sufficient labor force 足够的劳动力  far from sufficient 远远不够",
    synonyms: "enough/adequate 足够的  plenty 充足的",
    exam: {
      en: "What makes the problem thornier is that the usual time-management techniques don’t seem sufficient.",
      source: "2016年英语二",
      zh: "更棘手的是，那些常规的时间管理技巧似乎并不够用。"
    }
  },
  {
    id: "u02_085_figure",
    unit: 2,
    page: 37,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "figure",
    entries: [
      { phonetic: "[ˈfɪɡə(r)]", meaning: "n. 数字；人物；身材；图形 v. 想" }
    ],
    memory: "fig（制作）+ ure（名词后缀）→人物",
    derivatives: "figurative [ˈfɪɡərətɪv] a. 比喻的；形象的",
    phrases: "growth figures 增长值  a national figure 全国知名人物  a good figure 体态秀美  a solid figure 立体图形  figures of speech 修辞手法",
    synonyms: "number 数字  character 人物",
    exam: {
      en: "“There is a coalition growing within artist industries to figure out how to tackle or mitigate this,” says Ortiz.",
      source: "2024年英语一",
      zh: "“艺术家行业内部正在形成联盟，以共同探讨如何化解或缓和这一问题。”奥尔蒂斯说。"
    }
  },
  {
    id: "u02_086_fabric",
    unit: 2,
    page: 37,
    category: "常考词",
    rootGroup: "-fac-/-fact-/-fect-/-fic-/-fig-/-fabric-: 做，制作",
    word: "fabric",
    entries: [
      { phonetic: "[ˈfæbrɪk]", meaning: "n. 织物；结构" }
    ],
    memory: "",
    derivatives: "fabricate [ˈfæbrɪkeɪt] v. 制造；捏造",
    phrases: "cotton fabric 棉织物",
    synonyms: "",
    exam: {
      en: "We will have to wait and see exactly how these hard times will reshape our social fabric.",
      source: "2012年英语二",
      zh: "我们只能拭目以待，看看这些艰难时期会如何重塑我们的社会结构。"
    }
  },
  {
    id: "u02_087_confine",
    unit: 2,
    page: 37,
    category: "常考词",
    rootGroup: "-fin-: 结束；范围",
    word: "confine",
    entries: [
      { phonetic: "[kənˈfaɪn]", meaning: "v. 限制 n. 界限" }
    ],
    memory: "con（加强）+ fin（范围）+ e→必须在划定范围内→限制",
    derivatives: "",
    phrases: "beyond the traditional confines of the studio and gallery 超越了传统画室和画廊的局限",
    synonyms: "limit/restrict 限制  boundary 界限",
    exam: {
      en: "The significance of hot spots is not confined to their role as a frame of reference.",
      source: "1998年",
      zh: "热点的意义并不局限于作为参照系。"
    }
  },
  {
    id: "u02_088_define",
    unit: 2,
    page: 38,
    category: "常考词",
    rootGroup: "-fin-: 结束；范围",
    word: "define",
    entries: [
      { phonetic: "[dɪˈfaɪn]", meaning: "v. 给……下定义；明确；界定" }
    ],
    memory: "de（加强）+ fin（范围）+ e→明确/划定界限→给……下定义；界定",
    derivatives: "",
    phrases: "define the norms of academic life 确立了学术生活准则",
    synonyms: "",
    exam: {
      en: "Your social life is defined as ‘the activities you do with other people, for pleasure, when you are not working’.",
      source: "2024年英语二",
      zh: "你的社交生活被定义为“在工作之余，为了快乐而与他人一起进行的活动”。"
    }
  },
  {
    id: "u02_089_definite",
    unit: 2,
    page: 38,
    category: "常考词",
    rootGroup: "-fin-: 结束；范围",
    word: "definite",
    entries: [
      { phonetic: "[ˈdefɪnət]", meaning: "a. 明确的；确切的" }
    ],
    memory: "",
    derivatives: "definitely [ˈdefɪnətli] ad. 肯定；确切地",
    phrases: "definite plans 明确的计划  a definite answer 确定的答复  definite proof 确凿的证据",
    synonyms: "specific/explicit/clear 明确的",
    exam: null
  },
  {
    id: "u02_090_definition",
    unit: 2,
    page: 38,
    category: "常考词",
    rootGroup: "-fin-: 结束；范围",
    word: "definition",
    entries: [
      { phonetic: "[ˌdefɪˈnɪʃn]", meaning: "n. 定义；解释；清晰度" }
    ],
    memory: "",
    derivatives: "",
    phrases: "by definition 根据定义  high definition 高清",
    synonyms: "explanation 解释",
    exam: {
      en: "We need to look beyond strict definitions of legal and illegal.",
      source: "2013年英语二",
      zh: "我们需要超越对合法和非法的严格定义来看待问题。"
    }
  },
  {
    id: "u02_091_finance",
    unit: 2,
    page: 38,
    category: "常考词",
    rootGroup: "-fin-: 结束；范围",
    word: "finance",
    entries: [
      { phonetic: "[ˈfaɪnæns]", meaning: "v. 提供资金 n. 财政；金融；资金" }
    ],
    memory: "fin（结束）+ ance（名词后缀）→资金周转的终点→金融",
    derivatives: "",
    phrases: "finance more research and development 资助更多的研发  pre-marital finance 婚前财务状况",
    synonyms: "fund 提供资金  money/capital 资金",
    exam: {
      en: "It’s not just about finances.",
      source: "2022年英语二",
      zh: "它不仅关乎财务状况。"
    }
  },
  {
    id: "u02_092_financial",
    unit: 2,
    page: 38,
    category: "常考词",
    rootGroup: "-fin-: 结束；范围",
    word: "financial",
    entries: [
      { phonetic: "[faɪˈnænʃl]", meaning: "a. 财政的；金融的" }
    ],
    memory: "",
    derivatives: "financially [faɪˈnænʃəli] ad. 财政上",
    phrases: "financial restrictions 资金限制  financial burdens 财政负担",
    synonyms: "",
    exam: {
      en: "He suggested that pre-retirees should speak with a financial advisor to set long-term financial goals.",
      source: "2022年英语二",
      zh: "他建议即将退休的人应该咨询财务顾问，以制订长期的财务目标。"
    }
  },
  {
    id: "u02_093_finite",
    unit: 2,
    page: 38,
    category: "常考词",
    rootGroup: "-fin-: 结束；范围",
    word: "finite",
    entries: [
      { phonetic: "[ˈfaɪnaɪt]", meaning: "a. 有限的" }
    ],
    memory: "fin（范围）+ ite（形容词后缀）→有范围的→有限的",
    derivatives: "infinite [ˈɪnfɪnət] a. 无限的；无穷尽的；极大的",
    phrases: "finite resources 有限资源",
    synonyms: "limited 有限的",
    exam: {
      en: "Time is finite.",
      source: "2022年英语二",
      zh: "时间是有限的。"
    }
  }
];
