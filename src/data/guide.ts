export type GuideMode = "strategy" | "counter";
export type StrategyTab =
  | "overview"
  | "early"
  | "mid"
  | "late"
  | "items"
  | "summary";

export const strategyTabs: Array<{
  id: StrategyTab;
  label: string;
  caption: string;
}> = [
  { id: "overview", label: "总览", caption: "核心逻辑" },
  { id: "early", label: "前期", caption: "1–5 回合" },
  { id: "mid", label: "中期", caption: "6–11 回合" },
  { id: "late", label: "后期", caption: "12 回合+" },
  { id: "items", label: "装备", caption: "精准分配" },
  { id: "summary", label: "口诀", caption: "快速记忆" },
];

export const burningFormula = [
  {
    label: "前期",
    title: "稳血保节奏",
    detail: "开局觉醒三选一，资源集中给大哥，弈星留手不上场。",
  },
  {
    label: "中期",
    title: "冲 6 本拉上限",
    detail: "最快解锁月之特调，找齐三个大哥，持续用传承转移等级。",
  },
  {
    label: "后期",
    title: "博弈变阵吃鸡",
    detail: "盯对手阵容，动态调整主副 C、装备和决赛圈博弈卡。",
  },
];

export const ultimateSources = [
  {
    kind: "被动获取",
    threshold: "50 / 150 / 375",
    title: "全场等级送大招",
    detail: "全场英雄等级达到三档阈值，各送一张大招，一局最多 3 张。",
  },
  {
    kind: "主动获取",
    threshold: "每 65 级",
    title: "月之特调循环",
    detail: "6 本解锁后，小兔每为场上英雄累计提升 65 级，再送一张大招，无上限。",
  },
];

export const openingChoices = [
  {
    hero: "苏烈",
    tags: ["优质前排", "40 级复活", "牺牲加速"],
    detail: "牺牲词条加速全场等级，快速拿第一个大招，适合稳定起手。",
  },
  {
    hero: "狂铁",
    tags: ["战力高", "保血强", "日落海低阶"],
    detail: "前期战力高、保血能力强，压力大时可以直接启动。",
  },
  {
    hero: "孙膑",
    tags: ["优质前排", "圣杯 + 贤者之书"],
    detail: "需要装备到位才好用，适合已有圣杯与贤者之书的开局。",
  },
];

export const earlySteps = [
  {
    title: "开局觉醒三选一",
    detail: "苏烈 / 狂铁 / 孙膑，根据来牌与前排质量决定。",
  },
  {
    title: "抓到弈星，留在手上",
    detail: "弈星绝对不上场，留到第 5 回合配合升本。",
  },
  {
    title: "第 5 回合标准操作",
    detail: "单大哥 → 打完小兔 → 上弈星 → 连升 2 本。",
  },
  {
    title: "有经济就提前冲本",
    detail: "锦囊或升本天赋拿到经济，第 6 回合直接冲 4 本，卖掉弈星再打小兔。",
  },
];

export const earlyMusts = [
  "不浪费任何一次免费刷新",
  "不浪费任何一块钱",
  "小兔助力全部集中给大哥，绝不分散",
];

export const midGoals = [
  "血量健康的前提下，最快速度冲到 6 本，解锁月之特调。",
  "找齐 3 个大哥启动嫦小娥大招；姜子牙必拿，并根据对手选择核心。",
  "堆高全场等级，拿下 50 / 150 被动大招，同时攒钱冲 6 本。",
  "传承、遗志见到必拿，把苏烈或狂铁的高等级转给后期核心。",
];

export const talentTiers = [
  {
    tier: "第一梯队",
    title: "经济类天赋",
    detail: "优先拿，提速升本。",
    examples: ["经济类"],
  },
  {
    tier: "第二梯队",
    title: "大哥启动天赋",
    detail: "拿到就能直接启动阵容。",
    examples: ["兄妹", "逐星", "起舞", "巨像", "毒奶", "红豆之托"],
  },
  {
    tier: "第三梯队",
    title: "保血续航天赋",
    detail: "增加对局轮次，为冲 6 本争取时间。",
    examples: ["续航", "保血"],
  },
];

export const latePriorities = [
  "全力提升场上英雄总等级。",
  "优先搜索克制对手的装备，多看其他玩家阵容。",
  "博弈神卡见到必拿：海月、太乙、钟馗、武装分解、移花接木。",
  "主副 C 必须对位克制对手，不合适就用传承、遗志快速变阵。",
];

export const lateGameCards = [
  "海月",
  "太乙",
  "钟馗",
  "武装分解",
  "移花接木",
  "传承",
  "遗志",
];

export const standardComposition = [
  "前排坦克",
  "辅助",
  "主 C",
  "副 C",
  "功能工具卡",
  "功能工具卡",
  "功能工具卡",
];

export const standardNotes = [
  "前排首选海月。",
  "辅助首选瑶妹。",
  "后期灵活使用传承、遗志完成变阵。",
];

export const itemRows = [
  { hero: "苏烈", items: ["红莲斗篷", "反伤刺甲"] },
  { hero: "孙膑", items: ["圣杯", "贤者之书"] },
  { hero: "狂铁", items: ["逐风", "聚灵水晶"] },
];

export const burningSummary = [
  "前期抓觉醒，弈星留手上，资源不瞎浪。",
  "中期冲六本，拿好传承卡，等级往上爬。",
  "后期看对手，装备对位卡，博弈定吃鸡。",
];

export const counterPrinciples = [
  {
    title: "近战主 C",
    answer: "艾琳遛狗",
    detail: "艾琳 + 瑶妹，装备炽热、寒霜袭侵、末世，克制反甲与拉扯型近战。",
  },
  {
    title: "远程主 C",
    answer: "海月定点爆破",
    detail: "高等级海月直接带走核心；找不到海月时用高等级吕布或反甲。",
  },
  {
    title: "群体阵容",
    answer: "姜子牙 / 吕布清场",
    detail: "全屏伤害清理低阶棋子；姜子牙带名刀、贤者之书、炽热。",
  },
  {
    title: "决赛圈",
    answer: "留博弈卡",
    detail: "太乙、钟馗、海月、武装分解、武装重构、传承、遗志全部留在手上。",
  },
];

export type CounterLine = {
  comp: string;
  primary: string;
  detail: string;
  tags: string[];
};

export type CounterMaster = {
  id: string;
  name: string;
  aliases: string[];
  group: number;
  summary: string;
  lines: CounterLine[];
};

export const counterGroups = [
  "妲己 · 瑶妹 · 阿离",
  "镜 · 乔汐 · 嫦小娥",
  "庄小鱼 · 马可 · 白歌",
  "杨玉环 · 昭君 · 班叔",
  "弈星 · 孙小宾 · 明先生",
  "闹闹 · 姜导 · 嬴律",
  "香香 · 安琪拉 · 武凤",
];

export const counterMasters: CounterMaster[] = [
  {
    id: "daji",
    name: "小妲己",
    aliases: ["妲己"],
    group: 1,
    summary: "雷霆战机优先海月，日落海倒转靠海月与全屏清场。",
    lines: [
      {
        comp: "嬴政雷霆战机",
        primary: "高等级海月直接吊打",
        detail: "没有海月时，用反甲或高等级吕布勉强克制。",
        tags: ["海月", "反甲", "吕布"],
      },
      {
        comp: "日落海倒转",
        primary: "高等级海月 + 姜子牙 / 吕布",
        detail: "用全场伤害高的英雄完成清场。",
        tags: ["海月", "姜子牙", "吕布"],
      },
    ],
  },
  {
    id: "yaomei",
    name: "瑶妹",
    aliases: [],
    group: 1,
    summary: "李信牺牲流优先艾琳或高等级韩信，东皇太一可完美克制。",
    lines: [
      {
        comp: "牺牲流 999 李信",
        primary: "艾琳 / 高等级韩信",
        detail: "两者都带瑶妹与末世；高等级东皇太一可以完美克制。",
        tags: ["艾琳", "韩信", "瑶妹", "末世", "东皇太一"],
      },
      {
        comp: "其他阵容",
        primary: "四驱兄弟成型后可打",
        detail: "多数阵容强度一般，四人核心成型后正面能力足够。",
        tags: ["四驱兄弟"],
      },
    ],
  },
  {
    id: "ali",
    name: "阿离",
    aliases: [],
    group: 1,
    summary: "单核大哥看海月 + 太乙；伞芈月用姜子牙和制裁。",
    lines: [
      {
        comp: "单核大哥",
        primary: "高等级海月 + 太乙",
        detail: "海月与太乙组合完克；对面是高等级伞海月时，改用花木兰或高等级 1 阶孙膑。",
        tags: ["海月", "太乙", "花木兰", "孙膑"],
      },
      {
        comp: "伞芈月",
        primary: "高等级姜子牙爆发",
        detail: "直接秒杀，同时准备制裁之刃或红莲斗篷克制回血。",
        tags: ["姜子牙", "制裁之刃", "红莲斗篷"],
      },
    ],
  },
  {
    id: "jing",
    name: "镜",
    aliases: [],
    group: 2,
    summary: "三分倒转用姜子牙 + 太乙或艾琳；四小只看等级与站位。",
    lines: [
      {
        comp: "三分倒转",
        primary: "高等级姜子牙站中心 + 太乙",
        detail: "姜子牙带名刀、贤者之书、炽热；也可用艾琳 + 瑶妹，或高等级吕布。",
        tags: ["姜子牙", "太乙", "艾琳", "瑶妹", "吕布"],
      },
      {
        comp: "无阵营四小只",
        primary: "等级够高即可打",
        detail: "前排放底部、输出放中间；其他阵容强度一般。",
        tags: ["前排站位", "等级"],
      },
    ],
  },
  {
    id: "qiaoxi",
    name: "乔汐",
    aliases: [],
    group: 2,
    summary: "日落海 999 司空震先处理核心，再清其余棋子。",
    lines: [
      {
        comp: "绑定司空震 / 日落海 999 司空震",
        primary: "高等级海月带走司空震",
        detail: "海月先点掉核心，再用姜子牙或吕布全屏清理剩余日落海棋子。",
        tags: ["海月", "姜子牙", "吕布"],
      },
      {
        comp: "其他流派",
        primary: "四驱兄弟可打",
        detail: "除司空震体系外整体强度不高。",
        tags: ["四驱兄弟"],
      },
    ],
  },
  {
    id: "changxiaoe",
    name: "嫦小娥",
    aliases: ["常小娥"],
    group: 2,
    summary: "内战抢海月与姜子牙，比拼 6 本速度与全场等级。",
    lines: [
      {
        comp: "嫦小娥内战",
        primary: "海月必抢 + 姜子牙必抢",
        detail: "比谁发育更好、谁更早到 6 本、谁的全场等级更高。",
        tags: ["海月", "姜子牙", "6 本", "全场等级"],
      },
    ],
  },
  {
    id: "zhuangxiaoyu",
    name: "庄小鱼",
    aliases: [],
    group: 3,
    summary: "近战主 C 用艾琳或韩信；无阵营阵容用高等级姜子牙。",
    lines: [
      {
        comp: "河洛花木兰 / 牺牲李信",
        primary: "艾琳 + 瑶妹 / 韩信 + 瑶妹",
        detail: "两个组合都能处理近战主 C。",
        tags: ["艾琳", "韩信", "瑶妹"],
      },
      {
        comp: "无阵营阵容",
        primary: "集中等级给姜子牙",
        detail: "成型难度大；等级够高可打，同时留意对方的海月、姜子牙和刺客。",
        tags: ["姜子牙", "等级", "海月", "刺客"],
      },
    ],
  },
  {
    id: "make",
    name: "马可",
    aliases: ["马克"],
    group: 3,
    summary: "999 猪或近战吕布优先艾琳；没有艾琳再转韩信、马超。",
    lines: [
      {
        comp: "999 猪",
        primary: "艾琳 + 瑶妹",
        detail: "装备炽热、寒霜、末世；没有艾琳时，用韩信或马超 + 瑶妹 + 自然法杖。",
        tags: ["艾琳", "瑶妹", "韩信", "马超", "自然法杖"],
      },
      {
        comp: "养镜 / 三分转 999 吕布",
        primary: "艾琳 + 瑶妹 / 姜子牙 + 艾琳",
        detail: "艾琳体系带炽热、寒霜、制裁；也可以让姜子牙配合艾琳处理。",
        tags: ["艾琳", "姜子牙", "制裁"],
      },
    ],
  },
  {
    id: "baige",
    name: "白歌",
    aliases: [],
    group: 3,
    summary: "三分倒转用姜子牙或艾琳，雷霆战机用海月、吕布。",
    lines: [
      {
        comp: "三分倒转",
        primary: "姜子牙 + 瑶妹 / 艾琳遛狗",
        detail: "姜子牙带名刀、贤者、炽热；艾琳带炽热、寒霜、末世。",
        tags: ["姜子牙", "瑶妹", "艾琳"],
      },
      {
        comp: "嬴政雷霆战机",
        primary: "高等级海月 / 吕布",
        detail: "找不到海月或吕布时，用反甲勉强处理。",
        tags: ["海月", "吕布", "反甲"],
      },
    ],
  },
  {
    id: "yuhuan",
    name: "杨玉环",
    aliases: [],
    group: 4,
    summary: "999 司空震日落海先点核心，其余交给全屏清场。",
    lines: [
      {
        comp: "999 司空震日落海",
        primary: "高等级海月带走司空震",
        detail: "再用姜子牙或吕布清理其他日落海棋子。",
        tags: ["海月", "姜子牙", "吕布"],
      },
      {
        comp: "其他阵容",
        primary: "四驱兄弟可打",
        detail: "除最强 999 司空震体系外，其他阵容强度不高。",
        tags: ["四驱兄弟"],
      },
    ],
  },
  {
    id: "zhaojun",
    name: "昭君",
    aliases: ["王昭君"],
    group: 4,
    summary: "大河龙蛇先爆破敖隐，再清图腾和其他棋子。",
    lines: [
      {
        comp: "最强大河龙蛇",
        primary: "海月定点爆破敖隐",
        detail: "再用姜子牙或吕布清理其他大河棋子和图腾。",
        tags: ["海月", "敖隐", "姜子牙", "吕布"],
      },
      {
        comp: "其他阵容",
        primary: "四驱兄弟可打",
        detail: "整体强度不高。",
        tags: ["四驱兄弟"],
      },
    ],
  },
  {
    id: "banshu",
    name: "班叔",
    aliases: [],
    group: 4,
    summary: "奶瓶流用持续输出和减疗；李信用艾琳或韩信。",
    lines: [
      {
        comp: "奶瓶流",
        primary: "吕布 / 杨玉环 / 艾琳",
        detail: "瑶妹给队友发魔女斗篷；准备 2–3 个大哥，防止被 3 级弹簧弹走。",
        tags: ["吕布", "杨玉环", "艾琳", "瑶妹", "魔女斗篷"],
      },
      {
        comp: "牺牲流李信",
        primary: "艾琳 + 瑶妹 / 韩信 + 瑶妹",
        detail: "两套组合都能处理李信牺牲体系。",
        tags: ["艾琳", "韩信", "瑶妹"],
      },
    ],
  },
  {
    id: "yixing",
    name: "弈星",
    aliases: [],
    group: 5,
    summary: "出现率低、经济弱，按庄小鱼的克制思路处理。",
    lines: [
      {
        comp: "小偷型棋手",
        primary: "参考庄小鱼",
        detail: "目前强度很低，遇到时不需要单独准备针对阵容。",
        tags: ["低强度"],
      },
    ],
  },
  {
    id: "sunxiaobin",
    name: "孙小宾",
    aliases: [],
    group: 5,
    summary: "三分倒转用姜子牙或艾琳，雷霆战机用海月、吕布。",
    lines: [
      {
        comp: "三分倒转",
        primary: "姜子牙 + 瑶妹 / 艾琳遛狗",
        detail: "姜子牙带名刀、贤者、炽热；艾琳带炽热、寒霜、末世。",
        tags: ["姜子牙", "瑶妹", "艾琳"],
      },
      {
        comp: "嬴政雷霆战机",
        primary: "高等级海月 / 吕布",
        detail: "找不到时用反甲；其他阵容强度不高。",
        tags: ["海月", "吕布", "反甲"],
      },
    ],
  },
  {
    id: "mingxiansheng",
    name: "明先生",
    aliases: [],
    group: 5,
    summary: "雷霆看海月，复活木兰看艾琳/韩信，山鬼用全屏清场。",
    lines: [
      {
        comp: "嬴政雷霆战机",
        primary: "高等级海月 / 吕布",
        detail: "找不到时用反甲处理。",
        tags: ["海月", "吕布", "反甲"],
      },
      {
        comp: "河洛 10 次复活花木兰",
        primary: "艾琳 + 瑶妹 / 韩信 + 瑶妹",
        detail: "按炽热、寒霜、末世的输出配置处理。",
        tags: ["艾琳", "韩信", "瑶妹"],
      },
      {
        comp: "999 山鬼流",
        primary: "姜子牙 / 吕布清场 + 艾琳遛狗",
        detail: "艾琳必须带寒霜与炽热。",
        tags: ["姜子牙", "吕布", "艾琳", "寒霜", "炽热"],
      },
    ],
  },
  {
    id: "naonao",
    name: "闹闹",
    aliases: [],
    group: 6,
    summary: "日落海先清场，遇到司空震再补海月定点。",
    lines: [
      {
        comp: "日落海",
        primary: "姜子牙 / 吕布 / 杨玉环全屏",
        detail: "等级够高即可正面打；对方带司空震时，再用海月定点爆破。",
        tags: ["姜子牙", "吕布", "杨玉环", "海月"],
      },
      {
        comp: "嬴政雷霆战机",
        primary: "高等级海月 / 吕布",
        detail: "找不到时用反甲。",
        tags: ["海月", "吕布", "反甲"],
      },
    ],
  },
  {
    id: "jiangdao",
    name: "姜导",
    aliases: [],
    group: 6,
    summary: "单核阵容被海月克制，主流韩信用艾琳寒霜。",
    lines: [
      {
        comp: "任意养单核",
        primary: "海月完克",
        detail: "直接针对最高等级核心。",
        tags: ["海月"],
      },
      {
        comp: "主流养韩信",
        primary: "艾琳 + 寒霜袭侵",
        detail: "用艾琳遛狗处理韩信。",
        tags: ["艾琳", "寒霜袭侵"],
      },
    ],
  },
  {
    id: "yinglv",
    name: "嬴律",
    aliases: ["赢律"],
    group: 6,
    summary: "雷霆看海月/吕布，复活木兰用艾琳或韩信。",
    lines: [
      {
        comp: "嬴政雷霆战机",
        primary: "高等级海月 / 吕布",
        detail: "两者都能吊打；都没有时用反甲勉强克制。",
        tags: ["海月", "吕布", "反甲"],
      },
      {
        comp: "10 次复活花木兰",
        primary: "艾琳 + 瑶妹 / 韩信 + 瑶妹",
        detail: "按炽热、寒霜、末世的输出配置处理。",
        tags: ["艾琳", "韩信", "瑶妹"],
      },
    ],
  },
  {
    id: "xiangxiang",
    name: "香香",
    aliases: [],
    group: 7,
    summary: "先点掉公孙离或龙人，再清低阶棋子。",
    lines: [
      {
        comp: "大河开团射",
        primary: "海月带走公孙离 + 姜子牙 / 吕布",
        detail: "不要上 1 级棋子，否则会浪费香香的输出时间。",
        tags: ["海月", "公孙离", "姜子牙", "吕布"],
      },
      {
        comp: "大河龙蛇",
        primary: "海月定点爆破小龙人",
        detail: "再用姜子牙或吕布清理其他棋子。",
        tags: ["海月", "姜子牙", "吕布"],
      },
    ],
  },
  {
    id: "anqila",
    name: "安琪拉",
    aliases: [],
    group: 7,
    summary: "炸盾廉颇用艾琳；自爆海月用高等级前排反制。",
    lines: [
      {
        comp: "炸盾廉颇",
        primary: "艾琳 + 瑶妹",
        detail: "艾琳带寒霜、炽热、末世。",
        tags: ["艾琳", "瑶妹", "寒霜", "炽热", "末世"],
      },
      {
        comp: "自爆海月",
        primary: "高等级前排承接",
        detail: "对方海月等级较低时，让四驱兄弟等级平均、前排坦克等级最高，使其牺牲带走错误目标。",
        tags: ["四驱兄弟", "前排等级"],
      },
    ],
  },
  {
    id: "wufeng",
    name: "武凤",
    aliases: [],
    group: 7,
    summary: "三分倒装看姜子牙/艾琳，河洛木兰看东皇。",
    lines: [
      {
        comp: "三分倒装",
        primary: "姜子牙 + 瑶妹 / 艾琳 + 瑶妹",
        detail: "全队等级约 400 时，可以正面挑战 999 三分。",
        tags: ["姜子牙", "艾琳", "瑶妹", "400 级"],
      },
      {
        comp: "河洛花木兰",
        primary: "东皇太一 + 瑶妹 / 艾琳 + 瑶妹",
        detail: "看到武凤时，务必多卡露娜。",
        tags: ["东皇太一", "艾琳", "瑶妹", "露娜"],
      },
    ],
  },
];
