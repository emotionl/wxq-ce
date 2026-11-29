const phaseMeta = {
  early: {
    index: "01",
    title: "先把等级种子种下",
    pathTitle: "定起手",
    kicker: "STAGE 01 · 定起手",
    rounds: "1–3 回合",
    lead: "这阶段不追求阵容成型，只需要让少数几张牌吃满小菟，并保住血线。",
    metrics: [
      ["1–2 人", "建议上场"],
      ["1 → 3 级", "棋手等级"],
      ["每回合", "小菟必丢"],
    ],
    heroes: ["苏烈", "狂铁", "孙膑", "干将莫邪", "大乔"],
  },
  mid: {
    index: "02",
    title: "核心牌决定方向",
    pathTitle: "定主 C",
    kicker: "STAGE 02 · 定主 C",
    lead: "进入拍卖与四阶卡池后，先认主 C，再决定还要不要补人口。别让随机加级继续平均撒出去。",
    rounds: "4–7 回合",
    metrics: [
      ["4–5 人", "阵容骨架"],
      ["3 → 5 级", "棋手等级"],
      ["主 C 关键装", "优先级最高"],
    ],
    heroes: ["司空震", "马超", "艾琳", "韩信", "李信", "诸葛亮", "孙膑"],
  },
  late: {
    index: "03",
    title: "把等级滚成上限",
    pathTitle: "定终局",
    kicker: "STAGE 03 · 定终局",
    lead: "6 级、375 总等级与关键觉醒先后到达。此时要做的不是铺更多牌，而是把资源收束到一个能收割的核心。",
    rounds: "8 回合后",
    metrics: [
      ["4–7 人", "按体系收束"],
      ["6 级 / 375 级", "关键门槛"],
      ["补觉醒与保命", "最后两拍"],
    ],
    heroes: ["司空震", "马超", "艾琳", "韩信", "李信", "诸葛亮", "孙膑"],
  },
};

const lineups = [
  {
    id: "hailukong",
    name: "海陆空",
    subtitle: "司空震四小只",
    tier: "T0 / T1",
    difficulty: "低",
    size: "4 人",
    accent: "#78c6aa",
    roles: [
      ["司空震", "主 C", "全场雷击，100 级后持续变身"],
      ["裴擒虎", "等级泵", "复制高等级队友，喂给司空震"],
      ["苏烈", "前排", "前 3 回合独吃小菟，牺牲成长"],
      ["海月", "副坦", "控住敌方最高等级并打真伤"],
    ],
    equipment: [
      ["金色圣剑", "司空震", "第一件；普攻触发闪电链，没有会少一档输出"],
      ["炽热支配者", "司空震", "第二件；防钟馗与眩晕打断雷鼓"],
      ["虚无法杖 / 贤者之书", "司空震", "第三件按对手法防或战斗时长选择"],
      ["护盾 / 生命装", "海月", "护盾转最大生命，牺牲真伤同步变高"],
    ],
    avoid:
      "中期 4 人扛不住时先补一个承伤位，不要为了“纯 4 人”把血线打穿；司空震没免控时也不要站最远角。",
    phase: {
      early: {
        heroes: ["苏烈"],
        headline: "只让苏烈一个人吃等级，先把血线稳住。",
        steps: [
          "1–3 回合只买苏烈，争取 3 张觉醒；其他牌不拿。",
          "每回合先丢小菟，升 2 级优先经验与等级类天赋。",
          "不刷新，基础肉装先给苏烈，攒能量往 5 级走。",
        ],
        next: "第 4 轮拍卖看到裴擒虎可以先拿，第 8 轮全力拍司空震。",
      },
      mid: {
        heroes: ["司空震", "裴擒虎"],
        headline: "司空震到场就锁 4 人，第一件只做金色圣剑。",
        steps: [
          "场上固定苏烈、司空震、裴擒虎；海月没来先用能扛的过渡。",
          "大棒只留给金色圣剑，第二件开始准备炽热支配者。",
          "别急着追 5 阶海月，先在 6 级解锁月之特调。",
        ],
        next: "海月到位后 4 人成型；优先觉醒司空震，再补裴擒虎与苏烈。",
      },
      late: {
        heroes: ["司空震"],
        headline: "目标只有一件事：把司空震推到 100 级。",
        steps: [
          "金色圣剑 → 炽热 → 法穿 / 贤者三选一，不要把驱雷穿在司空震身上。",
          "老虎复制高等级队友，司空震照单吸收；有传承优先点老虎。",
          "司空震蹲后排角落，面对钟馗时必须准备炽热或改站位。",
        ],
        next: "决赛圈用遗志把苏烈等级交给司空震，海月继续补护盾与生命。",
      },
    },
  },
  {
    id: "mayao",
    name: "马瑶变猪",
    subtitle: "马超无限戳",
    tier: "T1 / T2",
    difficulty: "低",
    size: "4 人",
    accent: "#e0b76e",
    roles: [
      ["马超", "主 C", "控制回蓝，反复突袭最远敌人"],
      ["瑶", "保 C", "40 级附身眩晕，和自然法杖组成循环"],
      ["刘禅", "副坦", "施法给临时等级，也提供眩晕"],
      ["吕布", "吸血", "开团给三分英雄双吸血"],
    ],
    equipment: [
      ["自然法杖", "马超", "第一件；变猪就是控制，也是回蓝循环的起点"],
      ["魔律之刃", "马超", "第二件；提高重放概率，技能越放越密"],
      ["炽热 / 无尽巨剑", "马超", "先保免控，再补暴击输出"],
      ["破茧 / 制裁", "瑶", "首件装备会分享给三人，优先做团队可用的装备"],
    ],
    avoid:
      "遇到免控单核，变猪会失效，只能靠瑶 40 级眩晕、刘禅与吕布的控制续循环；中期 4 人守不住时先留苏烈。",
    phase: {
      early: {
        heroes: ["苏烈", "干将莫邪"],
        headline: "苏烈扛线、干将送装备，别提前开搜马超。",
        steps: [
          "第 1 回合苏烈上场，干将或弈星有就拿，前两回合不刷新。",
          "每回合丢兔，优先让苏烈吃等级，尽量 3 张觉醒。",
          "基础防装先穿苏烈，第 4 轮拍卖再决定拿马超还是瑶。",
        ],
        next: "第 4 轮优先马超 > 瑶 > 刘禅；4 人齐之前先别交送福。",
      },
      mid: {
        heroes: ["马超", "瑶"],
        headline: "马超拿到自然法杖才算启动，瑶先冲 40 级。",
        steps: [
          "马超第一件自然法杖，没有变猪不要先做无尽；第二件接魔律之刃。",
          "瑶站马超正后方，保证附身与 40 级眩晕都给马超。",
          "刘禅补临时等级与眩晕；吕布没来先用苏烈顶前排。",
        ],
        next: "第 8 轮拍卖补吕布；马瑶刘禅吕布四人齐后再交送福。",
      },
      late: {
        heroes: ["马超", "瑶"],
        headline: "用控制—回蓝—变猪的闭环，把马超滚成无限戳。",
        steps: [
          "马超补炽热与无尽；对面回复多就让瑶首件做制裁分享。",
          "苏烈卖前先传承或遗志，把等级交给马超。",
          "瑶旁边不要站别人，避免附身错人。",
        ],
        next: "决赛圈优先补暴击与保命，不扩到 7 人。",
      },
    },
  },
  {
    id: "ailin-two",
    name: "艾琳 · 二保一",
    subtitle: "四人极简轮椅",
    tier: "T0 / T1",
    difficulty: "低",
    size: "4 人",
    accent: "#92b6dc",
    roles: [
      ["艾琳", "主 C", "等级转攻速，40 级与 100 级两次质变"],
      ["明世隐", "等级转化", "每回合把艾琳临时等级转成永久"],
      ["瑶", "保 C", "附身给盾与属性，40 级附带眩晕"],
      ["海月", "前排", "限制敌方最高等级，没来先用狂铁"],
    ],
    equipment: [
      ["攻速 / 法强装", "艾琳", "第一优先；等级越高，开团攻速收益越大"],
      ["保命装", "艾琳", "防钟馗与闪现刺客，主 C 倒了体系就停"],
      ["生命 / 回蓝装", "明世隐", "保证持续存活并把临时等级转永久"],
      ["生命 / 护盾装", "瑶、海月", "瑶 100 级会按自身属性分享给艾琳"],
    ],
    avoid:
      "中期只有两三个人能扛，先苟血线；明世隐旁边不能有比艾琳更近的队友，否则等级会转错人。",
    phase: {
      early: {
        heroes: ["狂铁"],
        headline: "狂铁单挂吃兔，弈星补经验，尽快到 4 级见艾琳。",
        steps: [
          "1–3 回合狂铁单挂；狂铁没来就用苏烈，有弈星可以补经验。",
          "每回合丢兔，优先经验与等级类天赋，目标是尽快升 4。",
          "不搜牌，先保血；第 4 轮拍卖才开始补核心。",
        ],
        next: "第 4 轮后见艾琳就锁方向；顺手留意明世隐与瑶。",
      },
      mid: {
        heroes: ["艾琳"],
        headline: "艾琳到场后固定 4 人，先把明世隐贴紧她。",
        steps: [
          "第 8 轮后固定艾琳、明世隐、瑶、海月；海月没来先留狂铁。",
          "艾琳先冲 40 级，输出装优先；明世隐必须离她最近。",
          "瑶贴艾琳，海月在前排吃伤害并限制敌方最高等级。",
        ],
        next: "优先觉醒艾琳；4 人阵不要为了凑星级硬塞第五人。",
      },
      late: {
        heroes: ["艾琳"],
        headline: "100 级艾琳绕场飞行，才是这套真正的收割线。",
        steps: [
          "用明世隐持续把临时等级转永久，艾琳等级越滚越高。",
          "瑶补生命与属性，100 级分享 30% 主要属性给艾琳。",
          "防钟馗与刺客；主 C 被钩走时再高的攻速也打不出来。",
        ],
        next: "决赛圈先保艾琳，再用传承或遗志收束功能位等级。",
      },
    },
  },
  {
    id: "ailin-sunset",
    name: "艾琳 · 日落海",
    subtitle: "核心整备高上限",
    tier: "T0 / T1",
    difficulty: "中",
    size: "4–7 人",
    accent: "#83cbd0",
    roles: [
      ["艾琳", "主 C", "吃阿科米亚核心等级，转成开团攻速"],
      ["朵莉亚", "等级泵", "每次整备后给队友和核心加级"],
      ["狂铁", "整备源", "1 阶好凑，反复触发核心成长"],
      ["雅典娜", "前排", "开团二次触发日落海整备"],
    ],
    equipment: [
      ["攻速 / 法强装", "艾琳", "40 级与 100 级是两段明显质变"],
      ["争取最多装备件数", "艾琳", "定向传输会把核心等级优先给装备最多的日落海英雄"],
      ["生命 / 护盾装", "雅典娜", "站前排，保证开团与二次整备"],
      ["回蓝 / 生存装", "朵莉亚", "活到释放水域，整备链才不断"],
    ],
    avoid:
      "中期只有两三个人能扛，先苟住再加到 7 人；盲目扩人口会让小菟分散，艾琳反而更晚到关键等级。",
    phase: {
      early: {
        heroes: ["狂铁"],
        headline: "同样从狂铁起步，但中期要改吃日落海整备。",
        steps: [
          "1–3 回合狂铁单挂，有弈星就补经验，尽量保住血量。",
          "每回合丢兔，狂铁优先级高于其他过渡牌。",
          "第 4 轮开始留意朵莉亚与雅典娜，别只盯艾琳。",
        ],
        next: "第 8 轮拍卖后确认是否走日落海：核心牌齐就转，不齐退回二保一。",
      },
      mid: {
        heroes: ["艾琳"],
        headline: "艾琳拿装备，朵莉亚和雅典娜负责把核心推高。",
        steps: [
          "补朵莉亚、雅典娜、安琪拉或米莱狄，狂铁继续做整备源。",
          "让艾琳成为全队装备最多的日落海英雄，吃定向传输。",
          "用整备堆阿科米亚核心，再通过核心把等级借给艾琳。",
        ],
        next: "4 人能扛就停手，扛不住再补第五人；先保核心链，不追求满人口。",
      },
      late: {
        heroes: ["艾琳"],
        headline: "核心等级越高，艾琳开团攻速越夸张。",
        steps: [
          "保持艾琳装备件数第一，避免核心等级分给其他日落海英雄。",
          "雅典娜开团触发多次整备，把核心再推一轮。",
          "对 AOE 与刺客分散站位，别让艾琳和朵莉亚站在一起被一起清掉。",
        ],
        next: "决赛圈只补能提高核心链稳定性的牌，不再无脑扩人口。",
      },
    },
  },
  {
    id: "hanxin",
    name: "国士无双韩信",
    subtitle: "开团计数闪现刺",
    tier: "T1 / T2",
    difficulty: "低",
    size: "4–7 人",
    accent: "#d6a184",
    roles: [
      ["韩信", "主 C", "每次开团或整备永久加级，跳后排连续挑飞"],
      ["云中君", "等级引擎", "按全队装备件数给英雄永久加级"],
      ["瑶", "保 C", "附身韩信，开团分享首件装备"],
      ["海月", "前排", "牺牲控住敌方最高等级并打真伤"],
    ],
    equipment: [
      ["铸梦·逐风", "韩信", "第一件；开战与周期性四连击，提高击飞频率"],
      ["自然法杖", "韩信", "第二件；蓝耗触发变猪，形成额外控制"],
      ["炽热支配者", "韩信", "第三件；跳后排被控就失去意义"],
      ["反伤重甲", "韩信", "对面有嬴政时优先，飞剑锁人非常致命"],
    ],
    avoid:
      "不要拆装备换资源，云中君是按件数给等级；韩信第一件也不是无尽，没有逐风与变猪，他只是一个很脆的近战。",
    phase: {
      early: {
        heroes: ["干将莫邪"],
        headline: "干将开局白送装备，尽快到 4 级找韩信。",
        steps: [
          "干将 + 弈星开局，干将先穿双剑，前期靠他打输出。",
          "每回合丢兔，前两回合不刷新，尽快升 4。",
          "第 4 轮拍卖优先云中君或瑶，基础装备全部穿上。",
        ],
        next: "第 6 回合前后开始找韩信；4 级搜到就直接启动。",
      },
      mid: {
        heroes: ["韩信"],
        headline: "韩信、云中君、瑶到位后，装备件数就是等级。",
        steps: [
          "4 人版成型：韩信、云中君、瑶、海月；没海月先留虞姬过渡。",
          "所有人把基础装备穿满，云中君每场按件数给永久等级。",
          "韩信第一件铸梦逐风，第二件自然法杖；瑶只贴韩信。",
        ],
        next: "第 8 轮拍卖补韩信第二张，其次海月或太乙。",
      },
      late: {
        heroes: ["韩信"],
        headline: "让韩信越过前排直接切后排，靠击飞让对面落不了地。",
        steps: [
          "4 人版继续集中养韩信；7 人版再补张良、虞姬、鬼谷子、太乙。",
          "太乙贴韩信给复生，海月放前排尽早触发牺牲。",
          "对面嬴政时做反伤重甲；控制多时炽热不能省。",
        ],
        next: "决赛圈把等级牌都给韩信，先用众星拱月，再考虑换保命装。",
      },
    },
  },
  {
    id: "lixin",
    name: "李信牺牲流",
    subtitle: "越死越强的决赛核弹",
    tier: "T1",
    difficulty: "中",
    size: "4–7 人",
    accent: "#d38178",
    roles: [
      ["李信", "主 C", "队友牺牲时获得临时等级，40 级三道剑气"],
      ["苏烈", "牺牲源", "前排成长，40 级后还能复生再死一次"],
      ["铠", "牺牲源", "牺牲给河洛英雄等级，觉醒后完美复生"],
      ["海月 / 花木兰", "第 4 人", "继续提供牺牲、控制或复生次数"],
    ],
    equipment: [
      ["无尽巨剑 / 影牙", "李信", "第一件；剑气吃暴击或攻速"],
      ["魔律之刃", "李信", "第二件；临时等级破百后重放概率极高"],
      ["炽热支配者", "李信", "第三件；技能免控不代表普攻期间不会被控"],
      ["近卫 / 霸者 / 不死鸟", "苏烈、铠、海月", "前排拖得越久，牺牲链越完整"],
    ],
    avoid:
      "李信前中期没伤害是正常的，别急着把资源转走；遗志传苏烈太早会少一个牺牲源，通常留到最后一两回合。",
    phase: {
      early: {
        heroes: ["苏烈"],
        headline: "苏烈单挂吃满等级，前期输几场是这套的正常成本。",
        steps: [
          "1–3 回合只上苏烈，优先 3 张觉醒，有弈星可补经验。",
          "小菟全丢苏烈，他等级越高，后面越能拖出多次牺牲。",
          "不搜卡，靠白嫖过渡；第 4 轮拍卖优先拿铠。",
        ],
        next: "第 8 轮拍卖优先李信；没有就补海月或花木兰兜底。",
      },
      mid: {
        heroes: ["李信"],
        headline: "铠先觉醒，李信站第二排，等前排开始连续阵亡。",
        steps: [
          "4 人骨架：李信、苏烈、铠、海月或花木兰。",
          "铠站李信正前方，近卫荣耀同时保护两侧前排。",
          "李信第一件无尽或影牙，第二件魔律；别站最后排最远角。",
        ],
        next: "第 8 轮拿到李信后直接交送福；先觉醒李信，再补第 4 人。",
      },
      late: {
        heroes: ["李信"],
        headline: "队友每死一次，李信就高一截；决赛圈伤害才真正上线。",
        steps: [
          "补太乙、钟馗、明世隐；太乙可给李信保命，也可让前排多死一次。",
          "苏烈、铠、海月依次牺牲，复生后再死，李信连续吃临时等级。",
          "李信 40 级三道剑气，100 级阵亡后还能狂暴复生。",
        ],
        next: "决赛圈先看李信会不会被钟馗钩，再决定太乙的复生目标。",
      },
    },
  },
  {
    id: "three-kingdoms",
    name: "三分快速施法",
    subtitle: "诸葛亮元气弹循环",
    tier: "T1",
    difficulty: "中",
    size: "7 人",
    accent: "#9d92d0",
    roles: [
      ["诸葛亮", "主 C", "队友每次施法都回蓝、加临时等级"],
      ["大乔", "施法引擎", "法力上限压到 10，频繁击飞与控制"],
      ["马超", "控制收益", "大乔控制时回蓝，跟着突袭"],
      ["刘禅", "等级引擎", "全队每次施法都给施法者临时等级"],
    ],
    equipment: [
      ["贤者之书", "诸葛亮", "第一件；减蓝并叠加法强"],
      ["自然法杖", "诸葛亮", "第二件；变猪补控制，也让马超回蓝"],
      ["魔律之刃", "诸葛亮", "第三件；提高元气弹重放概率"],
      ["炽热支配者", "大乔", "大乔被控一次，整个循环都会停摆"],
    ],
    avoid:
      "诸葛亮战斗中的几百级很多是临时等级，战后会清零；真正的永久等级来自蔡文姬、小菟与换帅，别被面板骗了。",
    phase: {
      early: {
        heroes: ["大乔"],
        headline: "大乔越早上场越好，登场牌都在给她的法力上限减负。",
        steps: [
          "孙尚香 + 弈星起手，见到大乔直接上场开始永久减蓝。",
          "打出的每张三分牌都会喂蔡文姬，登场牌则给大乔减蓝。",
          "前两回合不刷新，第 4 轮优先马超与刘禅。",
        ],
        next: "第 4 轮开始每回合把手里三分牌尽量打光，别攒着。",
      },
      mid: {
        heroes: ["诸葛亮"],
        headline: "诸葛亮到场后，所有资源都服务于“队友多放技能”。",
        steps: [
          "核心板子：诸葛亮、大乔、马超、刘禅，再补蔡文姬与太乙。",
          "大乔压到 10 蓝，诸葛亮带贤者之书与自然法杖。",
          "大乔优先炽热；她被控时，诸葛亮跟着断粮。",
        ],
        next: "第 8 轮拍卖看到诸葛亮不惜代价，其次太乙与吕布。",
      },
      late: {
        heroes: ["诸葛亮"],
        headline: "开局狂飙给大乔，15 秒无限施法会带诸葛亮一起起飞。",
        steps: [
          "7 人成型：诸葛亮、大乔、马超、刘禅、蔡文姬、吕布、太乙。",
          "开局狂飙优先给大乔；她一场放得越多，诸葛亮收益越大。",
          "决赛圈用换帅、传承把功能位等级收束给诸葛亮。",
        ],
        next: "面对刺客分散站位；面对沉默与钟馗，炽热优先给诸葛亮和大乔。",
      },
    },
  },
  {
    id: "sunbin",
    name: "超级核弹孙膑",
    subtitle: "低费施法永动机",
    tier: "T2",
    difficulty: "低",
    size: "5 人",
    accent: "#c7b37d",
    roles: [
      ["孙膑", "主 C", "每 3 次施法永久加级，40 级三连炸"],
      ["西施", "减蓝机", "推演战术降低孙膑法力上限"],
      ["刘禅", "临时等级", "每次施法给施法者临时等级"],
      ["明世隐", "转永久", "每回合把孙膑 4 级临时转永久"],
    ],
    equipment: [
      ["法源之杯", "孙膑", "第一件；回蓝速度就是等级速度"],
      ["炽热支配者", "孙膑", "第二件；站桩法师被控一下就断循环"],
      ["魔律之刃", "孙膑", "第三件；重放技能也算一次施法"],
      ["贤者之书", "孙膑", "第四件；继续减蓝并叠法强"],
    ],
    avoid:
      "孙膑 1 阶牌必须在 3 级前尽量觉醒，晚了概率会断崖；阵容 5 人就够，扩到 7 人只会稀释小菟。",
    phase: {
      early: {
        heroes: ["孙膑"],
        headline: "1 阶孙膑见一张买一张，3 级前觉醒就是最大优势。",
        steps: [
          "第 1 回合孙膑上场，有弈星或牛魔可补经验与前排。",
          "前两回合不刷新，优先把孙膑凑到 3 张觉醒。",
          "每回合丢兔，第一件开始攒法源之杯。",
        ],
        next: "第 4 轮拍卖优先西施，其次明世隐与刘禅。",
      },
      mid: {
        heroes: ["孙膑"],
        headline: "把孙膑压到十蓝左右，让他几秒就扔一颗炸弹。",
        steps: [
          "西施每回合给孙膑推演战术，刘禅补临时等级。",
          "明世隐站孙膑最近的位置，把临时等级转永久。",
          "第一件法源之杯，第二件炽热；别先做纯输出。",
        ],
        next: "第 6 回合升 4 找太乙，后期用它给孙膑复生。",
      },
      late: {
        heroes: ["孙膑"],
        headline: "40 级三连炸、100 级沉默炸弹，稳定压制而非追求极限吃鸡。",
        steps: [
          "5 人齐后缩角站位，刘禅顶在最前，太乙与明世隐贴孙膑。",
          "开局狂飙给孙膑，15 秒无限施法会转化成大量永久等级。",
          "对面 AOE 多时不要缩角，拉成一列减少同时被覆盖。",
        ],
        next: "决赛圈优先破境之证与一线生机，目标稳定前三。",
      },
    },
  },
];

const state = {
  stage: "early",
  hero: "苏烈",
  lineupId: "hailukong",
};

const stageButtons = [...document.querySelectorAll(".stage-button")];
const heroChips = document.getElementById("heroChips");
const lineupList = document.getElementById("lineupList");
const detailPanel = document.getElementById("detailPanel");
const resultCount = document.getElementById("resultCount");
const stageKicker = document.getElementById("stageKicker");
const stageRounds = document.getElementById("stageRounds");
const stageTitle = document.getElementById("stageTitle");
const stageLead = document.getElementById("stageLead");
const stageMetrics = document.getElementById("stageMetrics");
const rulesDialog = document.getElementById("rulesDialog");
const toast = document.getElementById("toast");

const escapeHTML = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const firstCharacter = (name) => [...name][0];

function currentPhase() {
  return phaseMeta[state.stage];
}

function compatibleLineups() {
  return lineups.filter((lineup) => {
    const phase = lineup.phase[state.stage];
    return !state.hero || phase.heroes.includes(state.hero);
  });
}

function activeLineup() {
  return lineups.find((lineup) => lineup.id === state.lineupId) || null;
}

function heroCount(hero) {
  return lineups.filter((lineup) =>
    lineup.phase[state.stage].heroes.includes(hero)
  ).length;
}

function ensureSelections() {
  const meta = currentPhase();
  if (state.hero && !meta.heroes.includes(state.hero)) {
    state.hero = meta.heroes[0] || null;
  }
  const matches = compatibleLineups();
  if (!matches.some((lineup) => lineup.id === state.lineupId)) {
    state.lineupId = matches[0]?.id || null;
  }
}

function renderStageHeader() {
  const meta = currentPhase();
  stageKicker.textContent = meta.kicker;
  stageRounds.textContent = meta.rounds;
  stageTitle.textContent = meta.title;
  stageLead.textContent = meta.lead;
  stageMetrics.innerHTML = meta.metrics
    .map(
      ([value, label]) => `
        <div class="metric">
          <strong>${escapeHTML(value)}</strong>
          <span>${escapeHTML(label)}</span>
        </div>
      `
    )
    .join("");

  stageButtons.forEach((button) => {
    const isActive = button.dataset.stage === state.stage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderHeroChips() {
  const meta = currentPhase();
  const allCount = lineups.length;
  heroChips.innerHTML = [
    `
      <button
        class="hero-chip ${state.hero ? "" : "is-active"}"
        type="button"
        data-hero=""
        aria-pressed="${String(!state.hero)}"
      >
        <span class="hero-orb" aria-hidden="true">全</span>
        <span class="hero-chip-label">看全部</span>
        <span class="hero-chip-count">${allCount}</span>
      </button>
    `,
    ...meta.heroes.map((hero) => {
      const isActive = state.hero === hero;
      return `
        <button
          class="hero-chip ${isActive ? "is-active" : ""}"
          type="button"
          data-hero="${escapeHTML(hero)}"
          aria-pressed="${String(isActive)}"
        >
          <span class="hero-orb" aria-hidden="true">${escapeHTML(firstCharacter(hero))}</span>
          <span class="hero-chip-label">${escapeHTML(hero)}</span>
          <span class="hero-chip-count">${heroCount(hero)}</span>
        </button>
      `;
    }),
  ].join("");
}

function renderLineupList() {
  const matches = compatibleLineups();
  resultCount.textContent = state.hero
    ? `${state.hero}可走 ${matches.length} 条`
    : `共 ${matches.length} 条路线`;

  if (!matches.length) {
    lineupList.innerHTML = `
      <div class="empty-state">
        这张牌在当前阶段没有直接对应的成型路线。<br />
        可以点“看全部”，或切到中期查看它作为过渡牌的去向。
      </div>
    `;
    return;
  }

  lineupList.innerHTML = matches
    .map((lineup, index) => {
      const phase = lineup.phase[state.stage];
      const party = lineup.roles.slice(0, 4);
      const extra = Math.max(0, lineup.roles.length - 4);
      return `
        <div class="lineup-item" role="listitem">
          <button
            class="lineup-card ${lineup.id === state.lineupId ? "is-active" : ""}"
            type="button"
            data-lineup="${lineup.id}"
            aria-pressed="${String(lineup.id === state.lineupId)}"
            style="--route-accent: ${lineup.accent}"
          >
            <div class="lineup-card-top">
              <span class="route-number">${String(index + 1).padStart(2, "0")}</span>
              <div class="route-title-group">
                <h4>${escapeHTML(lineup.name)} <span>${escapeHTML(lineup.subtitle)}</span></h4>
              </div>
              <span class="mini-tier">${escapeHTML(lineup.tier)}</span>
            </div>
            <p>${escapeHTML(phase.headline)}</p>
            <div class="lineup-card-bottom">
              <div class="mini-party" aria-label="阵容核心">
                ${party
                  .map(
                    ([hero]) =>
                      `<span class="mini-avatar" aria-hidden="true">${escapeHTML(firstCharacter(hero))}</span>`
                  )
                  .join("")}
                ${extra ? `<span class="mini-party-more">+${extra}</span>` : ""}
              </div>
              <div class="card-meta">
                <span><b>${escapeHTML(lineup.size)}</b></span>
                <span>难度 ${escapeHTML(lineup.difficulty)}</span>
                <span class="card-arrow" aria-hidden="true">↗</span>
              </div>
            </div>
          </button>
        </div>
      `;
    })
    .join("");
}

function phasePathMarkup() {
  const order = ["early", "mid", "late"];
  const activeIndex = order.indexOf(state.stage);
  return `
    <div class="phase-path" aria-label="整局阶段">
      ${order
        .map((key, index) => {
          const meta = phaseMeta[key];
          const classes = [
            "phase-node",
            index < activeIndex ? "is-done" : "",
            index === activeIndex ? "is-active" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return `
            <div class="${classes}">
              <strong>${escapeHTML(meta.index)} · ${escapeHTML(meta.pathTitle)}</strong>
              <span>${escapeHTML(meta.rounds.replace(" 回合", ""))}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderDetail() {
  const lineup = activeLineup();
  if (!lineup) {
    detailPanel.style.setProperty("--route-accent", "#dcb97e");
    detailPanel.innerHTML = `
      <div class="detail-header">
        <div class="detail-badges">
          <span class="detail-badge accent">等待选择</span>
        </div>
        <h2 class="detail-title" id="detailTitle">先选一条匹配路线</h2>
        <p class="detail-subtitle">点击左侧阵容卡，查看该阶段的具体打法。</p>
      </div>
      <div class="detail-body">
        <div class="empty-state">当前筛选下没有可直接展开的阵容。</div>
      </div>
    `;
    return;
  }

  const phase = lineup.phase[state.stage];
  const meta = currentPhase();
  detailPanel.style.setProperty("--route-accent", lineup.accent);
  detailPanel.innerHTML = `
    <div class="detail-header">
      <div class="detail-badges">
        <span class="detail-badge accent">${escapeHTML(meta.index)} · ${escapeHTML(meta.rounds)}</span>
        <span class="detail-badge">${escapeHTML(lineup.tier)}</span>
        <span class="detail-badge">${escapeHTML(lineup.size)}</span>
        <span class="detail-badge">难度 ${escapeHTML(lineup.difficulty)}</span>
      </div>
      <h2 class="detail-title" id="detailTitle">${escapeHTML(lineup.name)}</h2>
      <p class="detail-subtitle">${escapeHTML(lineup.subtitle)}</p>
    </div>
    <div class="detail-body">
      ${phasePathMarkup()}

      <section class="detail-section">
        <div class="section-label">
          <span>THIS STAGE</span>
          <small>${escapeHTML(meta.rounds)}</small>
        </div>
        <p class="stage-summary">${escapeHTML(phase.headline)}</p>
        <ol class="step-list">
          ${phase.steps
            .map(
              (step, index) => `
                <li class="step-item">
                  <span>${String(index + 1).padStart(2, "0")}</span>
                  <div>${escapeHTML(step)}</div>
                </li>
              `
            )
            .join("")}
        </ol>
        <div class="next-move">
          <b>下一手</b>
          <span>${escapeHTML(phase.next)}</span>
        </div>
      </section>

      <section class="detail-section">
        <div class="section-label">
          <span>ROLE MAP</span>
          <small>谁吃等级，谁是工具位</small>
        </div>
        <div class="role-grid">
          ${lineup.roles
            .map(
              ([hero, role, note]) => `
                <div class="role-row">
                  <span class="role-avatar" aria-hidden="true">${escapeHTML(firstCharacter(hero))}</span>
                  <div class="role-copy">
                    <strong>${escapeHTML(hero)} · ${escapeHTML(role)}</strong>
                    <span>${escapeHTML(note)}</span>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      </section>

      <section class="detail-section">
        <div class="section-label">
          <span>ITEM PRIORITY</span>
          <small>先做哪件，给谁</small>
        </div>
        <div class="equipment-list">
          ${lineup.equipment
            .map(
              ([item, owner, note]) => `
                <div class="equipment-row">
                  <strong>${escapeHTML(item)}</strong>
                  <b>${escapeHTML(owner)}</b>
                  <span>${escapeHTML(note)}</span>
                </div>
              `
            )
            .join("")}
        </div>
        <p class="avoid-note"><b>别踩这个坑：</b>${escapeHTML(lineup.avoid)}</p>
      </section>

      <div class="detail-actions">
        <button class="primary-button copy-route" id="copyRoute" type="button">
          复制这条阶段路线
        </button>
      </div>
    </div>
  `;

  document.getElementById("copyRoute").addEventListener("click", copyCurrentRoute);
}

function render() {
  ensureSelections();
  renderStageHeader();
  renderHeroChips();
  renderLineupList();
  renderDetail();
}

function setStage(stage) {
  if (!phaseMeta[stage] || stage === state.stage) return;
  state.stage = stage;
  const heroes = phaseMeta[stage].heroes;
  state.hero = heroes[0] || null;
  const matches = lineups.filter((lineup) =>
    !state.hero ? true : lineup.phase[stage].heroes.includes(state.hero)
  );
  state.lineupId = matches[0]?.id || null;
  render();
}

function setHero(hero) {
  state.hero = hero || null;
  const matches = compatibleLineups();
  if (!matches.some((lineup) => lineup.id === state.lineupId)) {
    state.lineupId = matches[0]?.id || null;
  }
  render();
}

function setLineup(id) {
  if (!lineups.some((lineup) => lineup.id === id)) return;
  state.lineupId = id;
  render();
  if (window.matchMedia("(max-width: 840px)").matches) {
    detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function currentRouteText() {
  const lineup = activeLineup();
  if (!lineup) return "";
  const meta = currentPhase();
  const phase = lineup.phase[state.stage];
  return [
    `${lineup.name}｜${meta.rounds}｜${lineup.size}｜难度${lineup.difficulty}`,
    phase.headline,
    ...phase.steps.map((step, index) => `${index + 1}. ${step}`),
    `下一手：${phase.next}`,
    `装备：${lineup.equipment.map(([item, owner]) => `${item}→${owner}`).join("；")}`,
    `注意：${lineup.avoid}`,
  ].join("\n");
}

async function copyCurrentRoute() {
  const text = currentRouteText();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast("阶段路线已复制");
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast("阶段路线已复制");
    } catch {
      showToast("复制失败，请手动选择文本");
    }
    textarea.remove();
  }
}

let toastTimer;
function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1900);
}

stageButtons.forEach((button) => {
  button.addEventListener("click", () => setStage(button.dataset.stage));
});

heroChips.addEventListener("click", (event) => {
  const button = event.target.closest("[data-hero]");
  if (!button) return;
  setHero(button.dataset.hero);
});

lineupList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lineup]");
  if (!button) return;
  setLineup(button.dataset.lineup);
});

document.getElementById("openRules").addEventListener("click", () => {
  rulesDialog.showModal();
});

document.getElementById("closeRules").addEventListener("click", () => {
  rulesDialog.close();
});

document.getElementById("startChoosing").addEventListener("click", () => {
  rulesDialog.close();
});

rulesDialog.addEventListener("click", (event) => {
  const rect = rulesDialog.getBoundingClientRect();
  const clickedOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;
  if (clickedOutside) rulesDialog.close();
});

render();
