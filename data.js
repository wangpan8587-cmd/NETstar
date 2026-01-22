const CARDS =

[
    {
        "id": 1,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🕘"
        },
        "title": "视频发布时间",
        "desc": "本周的视频已经剪好了。运营建议晚上8点发，那是流量高峰；但你觉得下午3点发，自己能有时间看评论互动。",
        "leftBtn": "听运营的",
        "rightBtn": "按自己习惯",
        "leftEffect": {
            "traffic": 10,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -10,
            "persona": 0,
            "wealth": 0,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 2,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "💬"
        },
        "title": "评论区风向",
        "desc": "新视频下有条评论说得挺在理，但也有点尖锐。是认真回复解释一下，还是点个赞就过去？",
        "leftBtn": "认真回复",
        "rightBtn": "点赞略过",
        "leftEffect": {
            "traffic": 0,
            "persona": 10,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": -10,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 3,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📦"
        },
        "title": "小品牌寄样品",
        "desc": "一个不太知名的国货品牌寄来了新品试用，包装挺用心，附了手写信。合作费用不高，但东西看着还行。",
        "leftBtn": "接下试试",
        "rightBtn": "礼貌拒绝",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 9,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 8,
            "wealth": -8,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 4,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📅"
        },
        "title": "周更还是双周更",
        "desc": "粉丝催更了，但你觉得保持质量压力很大。运营说可以改成两周一次深度内容，但担心流量下滑。",
        "leftBtn": "保持周更",
        "rightBtn": "改成双周",
        "leftEffect": {
            "traffic": 11,
            "persona": 0,
            "wealth": 0,
            "sanity": -12,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -10,
            "persona": 0,
            "wealth": 0,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 5,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "✂️"
        },
        "title": "剪辑风格微调",
        "desc": "最近流行的剪辑节奏更快了，你的剪辑师问要不要跟一下风，把转场和BGM都调得更“抖音味”一些。",
        "leftBtn": "跟潮流",
        "rightBtn": "保持原样",
        "leftEffect": {
            "traffic": 9,
            "persona": -9,
            "wealth": 0,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -9,
            "persona": 8,
            "wealth": 0,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 6,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🎙️"
        },
        "title": "直播背景音",
        "desc": "今晚直播时，有粉丝说喜欢听你那边键盘的打字声，觉得治愈；也有粉丝说有点吵，影响听你说话。",
        "leftBtn": "保留声音",
        "rightBtn": "用降噪麦克风",
        "leftEffect": {
            "traffic": 0,
            "persona": 10,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": -8,
            "wealth": 0,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 7,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🍵"
        },
        "title": "团队下午茶",
        "desc": "助理问今天要不要给大家点下午茶。点的话能提升士气，但又是一笔开销；不点的话，大家也没说什么。",
        "leftBtn": "点，犒劳一下",
        "rightBtn": "这周算了",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -10,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 9,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 8,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🔍"
        },
        "title": "竞品分析",
        "desc": "运营给你发了几个同类型博主的最新数据，建议你花时间研究一下。你觉得看多了容易焦虑，但不看又可能落伍。",
        "leftBtn": "研究一下",
        "rightBtn": "先不看",
        "leftEffect": {
            "traffic": 8,
            "persona": 0,
            "wealth": 0,
            "sanity": -12,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -10,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 9,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📝"
        },
        "title": "文案细节",
        "desc": "视频文案里有个词，你觉得用A词更准确，但运营说B词更吸睛、更容易被搜索到。",
        "leftBtn": "用准确的",
        "rightBtn": "用吸睛的",
        "leftEffect": {
            "traffic": -9,
            "persona": 10,
            "wealth": 0,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 10,
            "persona": -9,
            "wealth": 0,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 10,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🌙"
        },
        "title": "睡前刷手机",
        "desc": "忙完一天，睡前习惯性刷会儿同行和热搜。刷了会感到信息过载，还有点焦虑；但不刷又觉得少了点什么。",
        "leftBtn": "再刷十分钟",
        "rightBtn": "直接睡觉",
        "leftEffect": {
            "traffic": 8,
            "persona": 0,
            "wealth": 0,
            "sanity": -11,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -8,
            "persona": 0,
            "wealth": 0,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 11,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "☕"
        },
        "title": "早上喝什么",
        "desc": "今天第一件事是选早餐咖啡。美式提神但苦，拿铁好喝但容易犯困，可能影响上午的拍摄状态。",
        "leftBtn": "美式，清醒一点",
        "rightBtn": "拿铁，享受一下",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -8,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -9,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 12,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📹"
        },
        "title": "拍摄设备选择",
        "desc": "今天要拍室内视频，用专业相机画质更好但设置麻烦，用手机更方便快捷但画质略有损失。",
        "leftBtn": "用相机",
        "rightBtn": "用手机",
        "leftEffect": {
            "traffic": 9,
            "persona": 0,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -9,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 13,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "💻"
        },
        "title": "软件更新提示",
        "desc": "剪辑软件提示有重大更新，据说性能提升明显，但更新需要一小时，而且可能遇到兼容性问题。",
        "leftBtn": "立即更新",
        "rightBtn": "先不更新",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 14,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📨"
        },
        "title": "邮件整理",
        "desc": "商务邮箱又堆了上百封未读，大部分是推广和合作邀请。是花一小时快速筛选，还是交给助理处理？",
        "leftBtn": "自己处理",
        "rightBtn": "交给助理",
        "leftEffect": {
            "traffic": 0,
            "persona": 10,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": -8,
            "wealth": -8,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 15,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🎵"
        },
        "title": "背景音乐版权",
        "desc": "发现常用的免费音乐库更新了版权协议，有些曲子不能商用了。是花时间重新找音乐，还是付费购买商用授权？",
        "leftBtn": "重新找音乐",
        "rightBtn": "购买授权",
        "leftEffect": {
            "traffic": 0,
            "persona": 9,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -10,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 16,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🛒"
        },
        "title": "拍摄道具采购",
        "desc": "需要一些新道具来丰富视频场景。是去线下精品店挑选（更贵但能马上拿到），还是网购（便宜但要等几天）？",
        "leftBtn": "线下购买",
        "rightBtn": "网购",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -11,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 8,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 17,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📚"
        },
        "title": "行业报告阅读",
        "desc": "平台发布了最新的短视频趋势报告，长达50页。是粗略浏览要点，还是仔细阅读全文？",
        "leftBtn": "粗略浏览",
        "rightBtn": "仔细阅读",
        "leftEffect": {
            "traffic": -9,
            "persona": 0,
            "wealth": 0,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 10,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 18,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🧹"
        },
        "title": "工作室打扫",
        "desc": "拍摄区有点乱，背景杂物可能入镜。是自己花半小时整理，还是请保洁阿姨（需要额外费用）？",
        "leftBtn": "自己整理",
        "rightBtn": "请保洁",
        "leftEffect": {
            "traffic": 0,
            "persona": 9,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -10,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 19,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "💡"
        },
        "title": "灯泡坏了",
        "desc": "主补光灯的一个灯泡坏了，影响拍摄效果。有备用灯泡但更换需要时间，也可以调整拍摄计划用自然光。",
        "leftBtn": "更换灯泡",
        "rightBtn": "用自然光",
        "leftEffect": {
            "traffic": 9,
            "persona": 0,
            "wealth": -8,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -9,
            "persona": 0,
            "wealth": 8,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 20,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📋"
        },
        "title": "日程表同步",
        "desc": "需要把下周的拍摄计划同步给团队成员。是用共享文档（大家随时可看），还是开个短会（更清晰但耗时）？",
        "leftBtn": "共享文档",
        "rightBtn": "开会同步",
        "leftEffect": {
            "traffic": 0,
            "persona": -9,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 10,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 21,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🥗"
        },
        "title": "午餐选择",
        "desc": "中午点外卖，轻食健康但贵，普通快餐便宜但可能影响下午状态。",
        "leftBtn": "轻食",
        "rightBtn": "快餐",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -10,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 8,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 22,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📱"
        },
        "title": "手机存储空间",
        "desc": "手机提示存储空间不足，主要是视频素材占地方。是花时间整理删除，还是买云存储服务？",
        "leftBtn": "整理删除",
        "rightBtn": "买云存储",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 9,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -10,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 23,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🎨"
        },
        "title": "封面图设计",
        "desc": "新视频的封面图，是用模板快速制作，还是请设计师专门设计？",
        "leftBtn": "用模板",
        "rightBtn": "请设计",
        "leftEffect": {
            "traffic": -9,
            "persona": 0,
            "wealth": 8,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 10,
            "persona": 0,
            "wealth": -10,
            "sanity": 0,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 24,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📊"
        },
        "title": "数据分析深度",
        "desc": "每周的数据报告出来了，是只看关键指标，还是深入分析每个维度的细节？",
        "leftBtn": "看关键指标",
        "rightBtn": "深入分析",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 10,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 25,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🗂️"
        },
        "title": "文件归档方式",
        "desc": "这周积累的素材和文件需要归档，是按日期分类，还是按项目分类？",
        "leftBtn": "按日期",
        "rightBtn": "按项目",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 26,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📦"
        },
        "title": "快递包装",
        "desc": "收到粉丝寄来的礼物，包装很精致。是拆开拍个感谢视频，还是私下感谢就好？",
        "leftBtn": "拍感谢视频",
        "rightBtn": "私下感谢",
        "leftEffect": {
            "traffic": 9,
            "persona": 10,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -9,
            "persona": 0,
            "wealth": 0,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 27,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🪑"
        },
        "title": "椅子不舒服",
        "desc": "工作椅坐久了腰疼，是买一个便宜的腰靠凑合，还是投资一把人体工学椅？",
        "leftBtn": "买腰靠",
        "rightBtn": "换椅子",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 8,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -12,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 28,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🌧️"
        },
        "title": "下雨天拍摄",
        "desc": "原计划今天外拍，但突然下雨。是改成室内拍摄（场景受限），还是等雨停（可能耽误进度）？",
        "leftBtn": "改室内",
        "rightBtn": "等雨停",
        "leftEffect": {
            "traffic": -9,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 29,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🔋"
        },
        "title": "充电宝选择",
        "desc": "外出拍摄需要带充电宝，是带轻便但容量小的，还是带重一点但电量足的？",
        "leftBtn": "轻便的",
        "rightBtn": "电量足的",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 30,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📝"
        },
        "title": "笔记方式",
        "desc": "记录灵感时，是用纸笔（更有感觉但不易整理），还是用电子笔记（方便但可能分心）？",
        "leftBtn": "纸笔",
        "rightBtn": "电子笔记",
        "leftEffect": {
            "traffic": 0,
            "persona": 9,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": -9,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 31,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🎧"
        },
        "title": "耳机选择",
        "desc": "剪辑时需要听细节，是用入耳式耳机（更隔音），还是头戴式（更舒适但可能闷热）？",
        "leftBtn": "入耳式",
        "rightBtn": "头戴式",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 32,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🚗"
        },
        "title": "出行方式",
        "desc": "去附近场地拍摄，是打车（方便但贵），还是坐地铁（便宜但要换乘）？",
        "leftBtn": "打车",
        "rightBtn": "地铁",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -10,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 8,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 33,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📅"
        },
        "title": "假期安排",
        "desc": "下个月有个小长假，是提前安排拍摄存稿（轻松过节），还是正常更新（保持热度）？",
        "leftBtn": "存稿",
        "rightBtn": "正常更新",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 9,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 34,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📸"
        },
        "title": "自拍还是他拍",
        "desc": "需要一张生活照发社交媒体，是自己用三脚架自拍，还是请朋友帮忙拍？",
        "leftBtn": "自拍",
        "rightBtn": "请朋友拍",
        "leftEffect": {
            "traffic": 0,
            "persona": -9,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 10,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 35,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "☀️"
        },
        "title": "防晒霜选择",
        "desc": "今天外拍阳光强烈，是用清爽型防晒（肤感好但可能防护不足），还是高倍防晒（防护强但可能闷痘）？",
        "leftBtn": "清爽型",
        "rightBtn": "高倍防晒",
        "leftEffect": {
            "traffic": 0,
            "persona": 9,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": -9,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 36,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🍵"
        },
        "title": "饮品摄入",
        "desc": "今天已经喝了两杯咖啡，有点心悸。下午是喝提神饮料继续工作，还是改喝花草茶放松？",
        "leftBtn": "提神饮料",
        "rightBtn": "花草茶",
        "leftEffect": {
            "traffic": 9,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": -9,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 37,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📖"
        },
        "title": "读书时间",
        "desc": "想抽空读本行业相关的书，是读电子书（方便标注），还是纸质书（更有感觉）？",
        "leftBtn": "电子书",
        "rightBtn": "纸质书",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 8,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -9,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 38,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🖥️"
        },
        "title": "显示器清洁",
        "desc": "电脑屏幕上灰尘明显，影响观感。是用普通纸巾擦（可能留屑），还是买专用清洁工具？",
        "leftBtn": "纸巾擦",
        "rightBtn": "买清洁工具",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 9,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -10,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 39,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🎮"
        },
        "title": "休息时间",
        "desc": "工作间隙想放松一下，是玩一局手游（快速但可能上瘾），还是出门散步（健康但耗时）？",
        "leftBtn": "玩手游",
        "rightBtn": "出门散步",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 40,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📎"
        },
        "title": "文件格式",
        "desc": "给客户发送视频素材，是发压缩包（方便但可能画质损失），还是发网盘链接（原画质但可能下载慢）？",
        "leftBtn": "压缩包",
        "rightBtn": "网盘链接",
        "leftEffect": {
            "traffic": 0,
            "persona": -9,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 10,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 41,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🛌"
        },
        "title": "起床时间",
        "desc": "昨晚睡得晚，今早是再多睡半小时（精神好但可能耽误工作），还是按原计划起床？",
        "leftBtn": "多睡一会",
        "rightBtn": "按计划起床",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 9,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 42,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📦"
        },
        "title": "快递取件",
        "desc": "有个快递到了，是现在下楼取（打断工作节奏），还是晚点再说（可能错过）？",
        "leftBtn": "现在去取",
        "rightBtn": "晚点再说",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 43,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🎵"
        },
        "title": "工作时的音乐",
        "desc": "工作时想听点音乐，是听熟悉的歌单（不会分心），还是听新歌推荐（可能发现新灵感）？",
        "leftBtn": "熟悉歌单",
        "rightBtn": "新歌推荐",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 8,
            "persona": 0,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 44,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📌"
        },
        "title": "便签使用",
        "desc": "记临时事项，是用纸质便签（随手可写），还是用手机备忘录（不易丢失）？",
        "leftBtn": "纸质便签",
        "rightBtn": "手机备忘录",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 8,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -9,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 45,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "💧"
        },
        "title": "饮水提醒",
        "desc": "工作时总是忘记喝水，是设手机提醒（准时但可能打扰），还是放个大水杯在眼前（视觉提示）？",
        "leftBtn": "手机提醒",
        "rightBtn": "大水杯",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 46,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🔌"
        },
        "title": "插座不够用",
        "desc": "工作室插座不够，是买插线板（便宜但乱），还是请电工安装新插座（美观但贵）？",
        "leftBtn": "插线板",
        "rightBtn": "安装新插座",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 9,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -12,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 47,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🌡️"
        },
        "title": "室温调节",
        "desc": "工作室有点冷，是开空调（费电但快），还是多穿件衣服（省电但不便）？",
        "leftBtn": "开空调",
        "rightBtn": "多穿衣服",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": -10,
            "sanity": 9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 9,
            "sanity": -9,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 48,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🗑️"
        },
        "title": "垃圾清理",
        "desc": "垃圾桶满了，是现在去倒（打断工作），还是等下班再说（可能溢出来）？",
        "leftBtn": "现在去倒",
        "rightBtn": "下班再说",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": -8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 8,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 49,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "📱"
        },
        "title": "手机静音",
        "desc": "深度工作时，是把手机静音（专注但可能错过重要消息），还是保持响铃（可能被打扰）？",
        "leftBtn": "静音",
        "rightBtn": "保持响铃",
        "leftEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 9,
            "persona": 0,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    },
    {
        "id": 50,
        "type": "daily",
        "weight": 1,
        "unique": false,
        "requirements": {
            "turn": 1,
            "maxTurn": 99,
            "flags": { "req": [] }
        },
        "visual": {
            "cardImg": null,
            "emoji": "🌙"
        },
        "title": "睡前阅读",
        "desc": "睡前想放松一下，是看会儿书（助眠但可能越看越精神），还是听轻音乐（放松但可能无聊）？",
        "leftBtn": "看书",
        "rightBtn": "听音乐",
        "leftEffect": {
            "traffic": 0,
            "persona": 9,
            "wealth": 0,
            "sanity": -10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        },
        "rightEffect": {
            "traffic": 0,
            "persona": 0,
            "wealth": 0,
            "sanity": 10,
            "setFlag": null,
            "nextCard": null,
            "gameOver": null
        }
    }
]