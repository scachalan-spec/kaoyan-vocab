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
  }
];
