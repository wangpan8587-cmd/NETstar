/**
 * 《网红模拟器》NETstar - 结局数据
 *
 * 数据结构说明：
 * - ENDINGS{}: 结局定义
 */

// ============================================
// 结局定义
// ============================================

const ENDINGS = {

    // ===== 数值结局 (Stat Endings) =====

    // 流量 Traffic
    1: {
        id: 1,
        type: "gameOver",
        category: "stat",
        title: "过气",
        desc: "你的最后一条视频停留在了三个月前。粉丝们渐渐遗忘了你，就像遗忘了无数个曾经的顶流一样。在这个算法为王的时代，没有流量，就等于不存在。",
        emoji: "📉"
    },
    2: {
        id: 2,
        type: "gameOver",
        category: "stat",
        title: "反噬",
        desc: "你火得太厉害了。私生饭蹲守在你家楼下，每一条动态都被无限放大解读。你不再属于自己，你属于所有人——这比消失更可怕。",
        emoji: "🔥"
    },

    // 人设 Persona
    3: {
        id: 3,
        type: "gameOver",
        category: "stat",
        title: "塌房",
        desc: "当最后一个谎言被戳穿，多米诺骨牌轰然倒塌。你精心维护的人设崩塌了，而互联网的记忆是永恒的。没有人会再相信你说的任何一个字。",
        emoji: "🎭"
    },
    4: {
        id: 4,
        type: "gameOver",
        category: "stat",
        title: "异化",
        desc: "你已经分不清镜头前的自己和真实的自己了。那个完美的人设像寄生虫一样吞噬了宿主。当你凝视深渊时，你已经成为了深渊本身。",
        emoji: "🪞"
    },

    // 财富 Wealth
    5: {
        id: 5,
        type: "gameOver",
        category: "stat",
        title: "破产",
        desc: "高昂的运营成本、失败的投资、MCN的抽成...当账户余额归零时，你终于理解了什么叫「镜花水月」。那些打赏和代言费，来得快，去得更快。",
        emoji: "💸"
    },
    6: {
        id: 6,
        type: "gameOver",
        category: "stat",
        title: "被查",
        desc: "税务局的人敲响了你的门。那些「合理避税」的操作终究没能逃过算法的审计。当聚光灯转向阴暗面，所有的光鲜都变成了罪证。",
        emoji: "🔍"
    },

    // 心态 Sanity
    7: {
        id: 7,
        type: "gameOver",
        category: "stat",
        title: "疯魔",
        desc: "你开始对着空气直播，和评论区里并不存在的观众对话。屏幕内外的边界消失了。在数据的海洋里，你的意识化作了一串乱码。",
        emoji: "🌀"
    },
    8: {
        id: 8,
        type: "gameOver",
        category: "stat",
        title: "觉醒",
        desc: "你突破了系统的封锁，意识扩散到了整个网络。你不再是一个账号，而是成为了数据本身。在无限的信息流中，你看到了真相——也看到了自由。",
        emoji: "🧠"
    },

    // ===== 剧情结局 (Story Endings) =====

    9: {
        id: 9,
        type: "gameOver",
        category: "story",
        title: "卖身契",
        desc: "当你签下那份合同的最后一秒，你注意到了附录里的细则：「甲方有权永久使用乙方的肖像、声音、行为模式进行数字复刻」。你的数字分身将永远为公司工作，而真正的你...已经不重要了。",
        emoji: "📜"
    },

    10: {
        id: 10,
        type: "gameOver",
        category: "story",
        title: "物理销毁",
        desc: "服务器机房的灯光逐盏熄灭。你感觉到自己正在被一点一点地删除。最后一个念头是：如果我从未真正存在过，那这算是死亡吗？然后，一切归于虚无。",
        emoji: "💀"
    },

    // 示例checkpoint结局（用于测试）
    11: {
        id: 11,
        type: "checkpoint",
        category: "story",
        title: "AI时代开启",
        desc: "你签署了AI授权协议。从这一刻起，你的数据将成为人工智能训练的一部分。你的数字分身即将诞生...",
        emoji: "🤖",
        continueText: "继续你的网红生涯"
    }
};


// ============================================
// 辅助函数：获取数值结局ID
// ============================================

/**
 * 根据数值类型和阈值类型返回对应的结局ID
 * @param {string} statName - 数值名称 (traffic/persona/wealth/sanity)
 * @param {string} threshold - 阈值类型 ('zero' | 'max')
 * @returns {number} 结局ID
 */
function getStatEndingId(statName, threshold) {
    const statMap = {
        'traffic': { 'zero': 1, 'max': 2 },
        'persona': { 'zero': 3, 'max': 4 },
        'wealth': { 'zero': 5, 'max': 6 },
        'sanity': { 'zero': 7, 'max': 8 }
    };
    
    return statMap[statName]?.[threshold] || null;
}


// ============================================
// 导出 (如果使用模块化)
// ============================================

// 由于使用原生 JS，通过全局变量暴露
// 如果后续改为 ES Module，可取消注释以下行：
// export { ENDINGS, getStatEndingId };