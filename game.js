/**
 * 《网红模拟器》NETstar - 核心游戏引擎
 * 
 * 模块结构：
 * 1. GameState - 游戏状态管理
 * 2. CardDeck - 抽卡逻辑
 * 3. UIController - 界面渲染
 * 4. InputHandler - 输入处理
 * 5. CutsceneManager - 过场动画管理
 * 6. Game - 主控制器
 */

// ============================================
// 1. GameState - 游戏状态管理
// ============================================

// ============================================
// 1. GameState - 游戏状态管理
// ============================================

class GameState {
    constructor() {
        // usedCards 只初始化一次，后续 reset 不再重置
        this.usedCards = new Set();
        // 尝试从 localStorage 恢复
        try {
            const saved = localStorage.getItem('usedCards');
            if (saved) {
                JSON.parse(saved).forEach(id => this.usedCards.add(Number(id)));
            }
        } catch(e) {}
        this.reset();
    }
    
    /**
     * 重置游戏状态到初始值
     */
    reset() {
        // 回合计数
        this.turn = 1;
        // 四维核心数值，初始值50，范围0-100
        this.stats = {
            traffic: 50,   // 🔥 流量
            persona: 50,   // 🎭 人设
            wealth: 50,    // 💰 财富
            sanity: 50     // 🧠 心态
        };
        // 剧情标记集合（用于非线性叙事）
        this.flags = new Set();
        // 强连锁卡牌队列（优先级最高）
        this.cardBuffer = [];
        // 只初始化一次 usedCards，reset 时不再重置
        // 上一张卡牌ID（防止日常卡连续重复）
        this.lastCardId = null;
        // 最近10回合抽到的日常卡牌ID（防止10回合内重复）
        this.recentCards = [];
        // 游戏是否结束
        this.isGameOver = false;
        // 当前结局ID
        this.endingId = null;
        // 是否显示checkpoint结局
        this.showCheckpoint = false;
    }
    
    /**
     * 应用数值变化（含弹簧机制）
     * 弹簧机制：数值偏离中心值越远，回归力越强
     * 
     * @param {string} statName - 数值名称
     * @param {number} delta - 原始变化量
     * @returns {number} 实际变化量
     */
    applyStat(statName, delta) {
        if (delta === 0) return 0;
        
        const current = this.stats[statName];
        const deviation = current - 50; // 偏离中心值的距离
        
        // 弹簧系数计算：偏离越远，系数越小
        // 当 deviation = 0 时，springFactor = 1（无修正）
        // 当 deviation = ±50 时，springFactor = 0.75（削弱25%）
        const springFactor = 1 - Math.abs(deviation) / 200;
        
        let adjustedDelta = delta;
        
        // 判断变化方向与偏离方向的关系
        const sameDirection = (delta > 0 && deviation > 0) || (delta < 0 && deviation < 0);
        
        if (sameDirection) {
            // 变化方向与偏离方向相同：继续远离中心，削弱效果
            adjustedDelta = Math.round(delta * springFactor);
        } else {
            // 变化方向与偏离方向相反：回归中心，增强效果
            adjustedDelta = Math.round(delta * (2 - springFactor));
        }
        
        // 确保至少有1点变化（如果原始delta非零）
        if (adjustedDelta === 0 && delta !== 0) {
            adjustedDelta = delta > 0 ? 1 : -1;
        }
        
        // 应用变化并限制范围
        const newValue = Math.max(0, Math.min(100, current + adjustedDelta));
        const actualDelta = newValue - current;
        
        this.stats[statName] = newValue;
        
        return actualDelta;
    }
    
    /**
     * 批量应用效果
     * @param {Object} effect - 效果对象
     * @returns {Object} 实际变化量
     */
    applyEffect(effect) {
        if (!effect) return {};
        
        const actualChanges = {};
        
        // 应用数值变化
        const statNames = ['traffic', 'persona', 'wealth', 'sanity'];
        statNames.forEach(stat => {
            if (effect[stat] && effect[stat] !== 0) {
                actualChanges[stat] = this.applyStat(stat, effect[stat]);
            }
        });
        
        // 设置标记
        if (effect.setFlag) {
            this.flags.add(effect.setFlag);
        }
        
        // 清除标记
        if (effect.clearFlag) {
            this.flags.delete(effect.clearFlag);
        }
        
        // 强连锁：将下一张卡加入队列
        if (effect.nextCard) {
            this.cardBuffer.push(effect.nextCard);
        }
        
        // 检查是否触发剧情结局
        if (effect.gameOver) {
            this.triggerEnding(effect.gameOver);
        }
        
        return actualChanges;
    }
    
    /**
     * 检查数值是否触发结局
     * @returns {number|null} 结局ID或null
     */
    checkStatEnding() {
        const statNames = ['traffic', 'persona', 'wealth', 'sanity'];
        
        for (const stat of statNames) {
            const value = this.stats[stat];
            
            if (value <= 0) {
                return getStatEndingId(stat, 'zero');
            }
            if (value >= 100) {
                return getStatEndingId(stat, 'max');
            }
        }
        
        return null;
    }
    
    /**
     * 触发结局
     * @param {number} endingId - 结局ID
     */
    triggerEnding(endingId) {
        const ending = ENDINGS[endingId];
        this.endingId = endingId;
        
        if (ending.type === 'gameOver') {
            this.isGameOver = true;
        } else if (ending.type === 'checkpoint') {
            // checkpoint 类型：显示交代后继续游戏
            this.showCheckpoint = true;
        }
    }
    
    /**
     * 推进回合
     */
    advanceTurn() {
        this.turn++;
        // 添加当前卡牌到最近卡牌列表
        if (this.lastCardId !== null) {
            this.recentCards.push(this.lastCardId);
            if (this.recentCards.length > 10) {
                this.recentCards.shift();
            }
        }
    }
    
    /**
     * 标记卡牌为已使用并激活
     * @param {number} cardId - 卡牌ID
     */
    markCardUsed(cardId) {
        this.usedCards.add(cardId);
        this.lastCardId = cardId;
        // 持久化到 localStorage
        try {
            localStorage.setItem('usedCards', JSON.stringify(Array.from(this.usedCards)));
        } catch(e) {}
    }
        // 新增：重置存档（可选，供调试/重新开始用）
        clearUsedCards() {
            this.usedCards.clear();
            try { localStorage.removeItem('usedCards'); } catch(e) {}
        }
    
    /**
     * 检查是否有某个标记
     * @param {string} flag - 标记名称
     * @returns {boolean}
     */
    hasFlag(flag) {
        return this.flags.has(flag);
    }
}


// ============================================
// 2. CardDeck - 抽卡逻辑
// ============================================

class CardDeck {
    constructor(gameState) {
        this.gameState = gameState;
        
        // 按类型和阶段分类卡牌
        this.storyCards = CARDS.filter(c => c.type === 'story');
        this.dailyCards = CARDS.filter(c => c.type === 'daily');
    }
    
    /**
     * 核心抽卡算法（3层优先级）
     * 
     * 优先级1: 强连锁 - cardBuffer队列中的卡牌
     * 优先级2: 剧情卡 - 满足条件的story卡牌
     * 优先级3: 日常卡 - 当前阶段的daily卡牌
     * 
     * @returns {Object|null} 卡牌对象或null
     */
    drawCard() {
        const state = this.gameState;
        
        // ===== 优先级1: 强连锁 =====
        // 如果cardBuffer中有卡牌，直接弹出，无视任何条件
        if (state.cardBuffer.length > 0) {
            const nextCardId = state.cardBuffer.shift();
            const card = this.getCardById(nextCardId);
            
            if (card) {
                console.log(`[抽卡] 强连锁触发: ${card.id}`);
                return card;
            }
        }
        
        // ===== 优先级2: 剧情卡 =====
        const eligibleStoryCards = this.storyCards.filter(card => {
            return this.checkCardConditions(card);
        });
        
        if (eligibleStoryCards.length > 0) {
            const card = this.weightedRandom(eligibleStoryCards);
            console.log(`[抽卡] 剧情卡触发: ${card.id}`);
            return card;
        }
        
        // ===== 优先级3: 日常卡 =====
        let eligibleDailyCards = this.dailyCards.filter(card => {
            // 避免连续重复
            if (card.id === state.lastCardId) return false;
            
            // 避免10回合内重复
            if (state.recentCards.includes(card.id)) return false;
            
            // 检查其他条件
            return this.checkCardConditions(card);
        });
        
        // 如果没有可选日常卡，且是由于lastCardId或recentCards导致的，允许重复
        if (eligibleDailyCards.length === 0 && (state.lastCardId || state.recentCards.length > 0)) {
            eligibleDailyCards = this.dailyCards.filter(card => {
                return this.checkCardConditions(card);
            });
            console.log('[抽卡] 允许重复日常卡以避免卡牌池为空');
        }
        
        if (eligibleDailyCards.length > 0) {
            const card = this.weightedRandom(eligibleDailyCards);
            console.log(`[抽卡] 日常卡抽取: ${card.id}`);
            return card;
        }
        
        // 兜底：如果没有可用卡牌，返回null
        console.warn('[抽卡] 无可用卡牌！');
        return null;
    }
    
    /**
     * 检查卡牌是否满足触发条件
     * @param {Object} card - 卡牌对象
     * @returns {boolean}
     */
    checkCardConditions(card) {
        const state = this.gameState;
        const req = card.requirements;
        
        // 检查 unique 卡是否已使用
        if (card.unique && state.usedCards.has(card.id)) {
            return false;
        }
        
        // 检查最小回合数
        if (req.turn && state.turn < req.turn) {
            return false;
        }
        
        // 检查最大回合数
        if (req.maxTurn && state.turn > req.maxTurn) {
            return false;
        }
        
        // 检查必须有的标记 (兼容旧格式 req 和新格式 flags.req)
        const requiredFlags = req.req || (req.flags && req.flags.req) || [];
        if (requiredFlags.length > 0) {
            for (const flag of requiredFlags) {
                if (!state.hasFlag(flag)) {
                    return false;
                }
            }
        }
        
        // 检查不能有的标记 (兼容旧格式和新格式)
        const bannedFlags = req.ban || (req.flags && req.flags.ban) || [];
        if (bannedFlags.length > 0) {
            for (const flag of bannedFlags) {
                if (state.hasFlag(flag)) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
    /**
     * 根据权重随机选择卡牌
     * @param {Array} cards - 卡牌数组
     * @returns {Object} 选中的卡牌
     */
    weightedRandom(cards) {
        if (cards.length === 0) return null;
        if (cards.length === 1) return cards[0];
        
        // 计算总权重
        const totalWeight = cards.reduce((sum, card) => sum + (card.weight || 100), 0);
        
        // 生成随机数
        let random = Math.random() * totalWeight;
        
        // 根据权重选择
        for (const card of cards) {
            random -= (card.weight || 100);
            if (random <= 0) {
                return card;
            }
        }
        
        // 兜底返回最后一张
        return cards[cards.length - 1];
    }
    
    /**
     * 根据ID获取卡牌
     * @param {string} cardId - 卡牌ID
     * @returns {Object|null}
     */
    getCardById(cardId) {
        return CARDS.find(c => c.id === cardId) || null;
    }
}


// ============================================
// 3. UIController - 界面渲染
// ============================================

class UIController {
    constructor(game) {
        this.game = game;
        
        // 缓存DOM元素
        this.elements = {
            // 数值栏
            statsBar: document.getElementById('stats-bar'),
            statTraffic: document.getElementById('stat-traffic'),
            statPersona: document.getElementById('stat-persona'),
            statWealth: document.getElementById('stat-wealth'),
            statSanity: document.getElementById('stat-sanity'),
            statPreviewTraffic: document.getElementById('stat-preview-traffic'),
            statPreviewPersona: document.getElementById('stat-preview-persona'),
            statPreviewWealth: document.getElementById('stat-preview-wealth'),
            statPreviewSanity: document.getElementById('stat-preview-sanity'),
            statTooltipTraffic: document.getElementById('stat-tooltip-traffic'),
            statTooltipPersona: document.getElementById('stat-tooltip-persona'),
            statTooltipWealth: document.getElementById('stat-tooltip-wealth'),
            statTooltipSanity: document.getElementById('stat-tooltip-sanity'),
            
            // 卡牌容器
            cardContainer: document.getElementById('card-container'),
            card: document.getElementById('card'),
            cardImage: document.getElementById('card-image'),
            cardEmoji: document.getElementById('card-emoji'),
            cardTitle: document.getElementById('card-title'),
            cardDesc: document.getElementById('card-desc'),
            optionLeft: document.getElementById('option-left'),
            optionRight: document.getElementById('option-right'),
            
            // 按钮
            btnLeft: document.getElementById('btn-left'),
            btnRight: document.getElementById('btn-right'),
            
            // 预览提示
            previewLeft: document.getElementById('preview-left'),
            previewRight: document.getElementById('preview-right'),
            
            // 结局层
            endingOverlay: document.getElementById('ending-overlay'),
            endingEmoji: document.getElementById('ending-emoji'),
            endingTitle: document.getElementById('ending-title'),
            endingDesc: document.getElementById('ending-desc'),
            endingRestartBtn: document.getElementById('ending-restart-btn'),
            endingTurns: document.getElementById('ending-turns'),
            endingMaxTurns: document.getElementById('ending-max-turns'),
            
            // 回合显示
            turnCounter: document.getElementById('turn-counter')
            ,
            // 提示框
            hintBox: document.getElementById('hint-box')
        };
        
        // 初始化tooltip点击事件
        this.initTooltips();
    }
    
    /**
     * 初始化数值tooltip点击事件
     */
    initTooltips() {
        const statItems = ['traffic', 'persona', 'wealth', 'sanity'];
        
        statItems.forEach(stat => {
            const icon = this.elements[`stat${stat.charAt(0).toUpperCase() + stat.slice(1)}`].querySelector('.stat-icon');
            const tooltip = this.elements[`statTooltip${stat.charAt(0).toUpperCase() + stat.slice(1)}`];
            
            if (icon && tooltip) {
                icon.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.showTooltip(stat, tooltip);
                });
            }
        });
        
        // 点击其他地方隐藏tooltip
        document.addEventListener('click', () => {
            this.hideAllTooltips();
        });
    }
    
    /**
     * 显示数值状态tooltip
     * @param {string} statName - 数值名称
     * @param {HTMLElement} tooltip - tooltip元素
     */
    showTooltip(statName, tooltip) {
        // 隐藏其他tooltip
        this.hideAllTooltips();
        
        // 获取当前数值
        const currentValue = this.game.state.stats[statName];
        
        // 设置tooltip内容
        tooltip.textContent = this.getStatDescription(statName, currentValue);
        
        // 显示tooltip
        tooltip.classList.add('visible');
        
        // 3秒后自动隐藏
        setTimeout(() => {
            tooltip.classList.remove('visible');
        }, 3000);
    }
    
    /**
     * 隐藏所有tooltip
     */
    hideAllTooltips() {
        const tooltips = [
            this.elements.statTooltipTraffic,
            this.elements.statTooltipPersona,
            this.elements.statTooltipWealth,
            this.elements.statTooltipSanity
        ];
        
        tooltips.forEach(tooltip => {
            if (tooltip) tooltip.classList.remove('visible');
        });
    }
    
    /**
     * 获取数值状态描述
     * @param {string} statName - 数值名称
     * @param {number} value - 当前数值
     * @returns {string} 描述文本
     */
    getStatDescription(statName, value) {
        const descriptions = {
            traffic: {
                0: '流量归零被遗忘，流量超高会遭到反噬',
                20: '流量归零被遗忘，流量超高会遭到反噬',
                40: '流量归零被遗忘，流量超高会遭到反噬',
                60: '流量归零被遗忘，流量超高会遭到反噬',
                80: '流量归零被遗忘，流量超高会遭到反噬',
                100: '流量归零被遗忘，流量超高会遭到反噬',
            },
            persona: {
                0: '人设归零会崩塌，人设超高会被私生饭纠缠',
                20: '人设归零会崩塌，人设超高会被私生饭纠缠',
                40: '人设归零会崩塌，人设超高会被私生饭纠缠',
                60: '人设归零会崩塌，人设超高会被私生饭纠缠',
                80: '人设归零会崩塌，人设超高会被私生饭纠缠',
                100: '人设归零会崩塌，人设超高会被私生饭纠缠',
            },
            wealth: {
                0: '没钱没饭吃，太多钱会被查税送进去',
                20:'没钱没饭吃，太多钱会被查税送进去',
                40:'没钱没饭吃，太多钱会被查税送进去',
                60:'没钱没饭吃，太多钱会被查税送进去',
                80:'没钱没饭吃，太多钱会被查税送进去',
                100: '没钱没饭吃，太多钱会被查税送进去',
            },
            sanity: {
                0: '心态归零抑郁自闭，心态爆表亢奋症发作',
                20: '心态归零抑郁自闭，心态爆表亢奋症发作',
                40: '心态归零抑郁自闭，心态爆表亢奋症发作',
                60: '心态归零抑郁自闭，心态爆表亢奋症发作',
                80: '心态归零抑郁自闭，心态爆表亢奋症发作',
                100: '心态归零抑郁自闭，心态爆表亢奋症发作'
            }
        };
        
        const ranges = [0, 20, 40, 60, 80, 100];
        for (let i = ranges.length - 1; i >= 0; i--) {
            if (value >= ranges[i]) {
                return descriptions[statName][ranges[i]];
            }
        }
        
        return descriptions[statName][0];
    }
    
    /**
     * 渲染卡牌
     * @param {Object} card - 卡牌数据
     */
    renderCard(card) {
        if (!card) return;
        
        const { cardImage, cardEmoji, cardTitle, cardDesc, optionLeft, optionRight, card: cardEl } = this.elements;
        
        // 重置卡牌位置和样式
        this.resetCardPosition();
        
        // 设置卡牌类型样式
        cardEl.className = 'card';
        cardEl.classList.add(card.type === 'story' ? 'card-story' : 'card-daily');
        cardEl.setAttribute('data-type', card.type);
        
        // 图片容错逻辑：优先加载图片，失败则显示emoji
        if (card.visual?.cardImg) {
            cardImage.src = card.visual.cardImg;
            cardImage.style.display = 'block';
            cardEmoji.style.display = 'none';
            
            // 图片加载失败时回退到emoji
            cardImage.onerror = () => {
                cardImage.style.display = 'none';
                cardEmoji.style.display = 'flex';
                cardEmoji.textContent = card.visual?.emoji || '❓';
            };
        } else {
            // 无图片路径，直接显示emoji
            cardImage.style.display = 'none';
            cardEmoji.style.display = 'flex';
            cardEmoji.textContent = card.visual?.emoji || '❓';
        }
        
        // 设置文案
        cardTitle.textContent = card.title || '未知事件';
        cardDesc.textContent = card.desc || '';
        optionLeft.textContent = card.leftBtn || '拒绝';
        optionRight.textContent = card.rightBtn || '接受';
        
        // 淡入动画
        cardEl.classList.add('card-enter');
        setTimeout(() => cardEl.classList.remove('card-enter'), 300);
    }
    
    /**
     * 更新数值栏显示
     * @param {Object} stats - 当前数值
     * @param {Object} changes - 变化量（可选，用于闪烁动画）
     */
    updateStats(stats, changes = {}) {
        const statMapping = {
            traffic: this.elements.statTraffic,
            persona: this.elements.statPersona,
            wealth: this.elements.statWealth,
            sanity: this.elements.statSanity
        };
        
        Object.entries(statMapping).forEach(([statName, element]) => {
            if (!element) return;
            
            const value = stats[statName];
            const bar = element.querySelector('.stat-bar-fill');
            const valueDisplay = element.querySelector('.stat-value');
            
            // 更新进度条
            if (bar) {
                bar.style.width = `${value}%`;
                
                // 根据数值设置颜色：20-80绿色（安全），其他红色（危险）
                if (value >= 20 && value <= 80) {
                    bar.classList.remove('stat-danger');
                    bar.classList.add('stat-safe');
                    bar.style.background = 'linear-gradient(90deg, #39ff14, #00cc11)';
                    bar.style.boxShadow = '0 0 8px #39ff14';
                    console.log(`${statName} value ${value}: adding stat-safe`);
                } else {
                    bar.classList.remove('stat-safe');
                    bar.classList.add('stat-danger');
                    bar.style.background = 'linear-gradient(90deg, #ff2d95, #ff6b6b)';
                    bar.style.boxShadow = '0 0 8px #ff2d95';
                    console.log(`${statName} value ${value}: adding stat-danger`);
                }
            }
            
            // 更新数值文本
            if (valueDisplay) {
                valueDisplay.textContent = value;
            }
            
            // 变化闪烁动画
            if (changes[statName]) {
                element.classList.add('stat-flash');
                element.classList.add(changes[statName] > 0 ? 'stat-up' : 'stat-down');
                
                setTimeout(() => {
                    element.classList.remove('stat-flash', 'stat-up', 'stat-down');
                }, 500);
            }
        });
    }
    
    /**
     * 显示数值变化预览
     * @param {Object} effect - 效果对象
     * @param {string} direction - 'left' 或 'right'
     */
    showPreview(effect, direction) {
        if (!effect) return;
        
        const previewEl = direction === 'left' ? this.elements.previewLeft : this.elements.previewRight;
        if (!previewEl) return;
        
        const previews = [];
        const statEmojis = {
            traffic: '🔥',
            persona: '🎭',
            wealth: '💰',
            sanity: '🧠'
        };
        
        ['traffic', 'persona', 'wealth', 'sanity'].forEach(stat => {
            const delta = effect[stat];
            if (delta && delta !== 0) {
                const emoji = statEmojis[stat];
                const indicator = this.getDeltaIndicator(delta);
                previews.push(`${emoji}${indicator}`);
            }
        });
        
        previewEl.innerHTML = previews.join(' ');
        previewEl.classList.add('preview-visible');
    }
    
    /**
     * 隐藏预览
     */
    hidePreview() {
        if (this.elements.previewLeft) {
            this.elements.previewLeft.classList.remove('preview-visible');
        }
        if (this.elements.previewRight) {
            this.elements.previewRight.classList.remove('preview-visible');
        }
        
        // 隐藏数值预览箭头
        this.hideStatPreview();
    }
    
    /**
     * 显示数值预览箭头
     * @param {Object} effect - 效果对象
     */
    showStatPreview(effect) {
        if (!effect) {
            this.hideStatPreview();
            return;
        }
        
        const previewMapping = {
            traffic: this.elements.statPreviewTraffic,
            persona: this.elements.statPreviewPersona,
            wealth: this.elements.statPreviewWealth,
            sanity: this.elements.statPreviewSanity
        };
        
        Object.entries(previewMapping).forEach(([statName, element]) => {
            if (!element) return;
            
            const delta = effect[statName];
            if (delta && delta !== 0) {
                const arrowClass = this.getArrowClass(delta);
                element.textContent = this.getArrowSymbol(delta);
                element.className = `stat-preview visible ${arrowClass}`;
            } else {
                element.classList.remove('visible');
            }
        });
    }
    
    /**
     * 隐藏数值预览箭头
     */
    hideStatPreview() {
        const previews = [
            this.elements.statPreviewTraffic,
            this.elements.statPreviewPersona,
            this.elements.statPreviewWealth,
            this.elements.statPreviewSanity
        ];
        
        previews.forEach(preview => {
            if (preview) {
                preview.classList.remove('visible');
            }
        });
    }
    
    /**
     * 获取箭头符号
     * @param {number} delta - 变化量
     * @returns {string} 箭头符号
     */
    getArrowSymbol(delta) {
        if (delta >= 15) return '⬆⬆';
        if (delta >= 5) return '⬆';
        if (delta > -5) return '→';
        if (delta > -15) return '⬇';
        return '⬇⬇';
    }
    
    /**
     * 获取箭头样式类
     * @param {number} delta - 变化量
     * @returns {string} CSS类名
     */
    getArrowClass(delta) {
        if (delta >= 15) return 'up-strong';
        if (delta >= 5) return 'up';
        if (delta > -5) return 'neutral';
        if (delta > -15) return 'down';
        return 'down-strong';
    }
    
    /**
     * 获取数值变化指示符
     * @param {number} delta - 变化量
     * @returns {string} 指示符
     */
    getDeltaIndicator(delta) {
        if (delta >= 15) return '⬆⬆';
        if (delta >= 5) return '⬆';
        if (delta > -5) return '—';
        if (delta > -15) return '⬇';
        return '⬇⬇';
    }
    
    /**
     * 更新卡牌位置（跟手滑动）
     * @param {number} deltaX - X轴偏移量
     * @param {number} progress - 滑动进度 (0-1)
     */
    updateCardPosition(deltaX, progress) {
        const card = this.elements.card;
        if (!card) return;
        
        const maxRotate = 15; // 最大旋转角度
        const direction = Math.sign(deltaX);
        
        card.style.transform = `
            translateX(${deltaX * 0.6}px)
            rotate(${direction * progress * maxRotate}deg)
        `;
        
        // 根据滑动方向设置透明度提示
        card.style.opacity = 1 - progress * 0.2;
        
        // 根据滑动方向高亮选项
        if (progress > 0.3) {
            if (direction < 0) {
                card.classList.add('swiping-left');
                card.classList.remove('swiping-right');
            } else {
                card.classList.add('swiping-right');
                card.classList.remove('swiping-left');
            }
        } else {
            card.classList.remove('swiping-left', 'swiping-right');
        }
    }
    
    /**
     * 重置卡牌位置
     */
    resetCardPosition() {
        const card = this.elements.card;
        if (!card) return;
        
        card.style.transform = '';
        card.style.opacity = '';
        // 移除选项高亮
        card.classList.remove('swiping-left', 'swiping-right');
    }
    
    /**
     * 卡牌飞出动画
     * @param {string} direction - 'left' 或 'right'
     * @returns {Promise}
     */
    animateCardExit(direction) {
        return new Promise(resolve => {
            const card = this.elements.card;
            if (!card) {
                resolve();
                return;
            }
            
            const exitX = direction === 'left' ? -400 : 400;
            const exitRotate = direction === 'left' ? -30 : 30;
            
            card.style.transition = 'transform 0.3s ease-out, opacity 0.3s ease-out';
            card.style.transform = `translateX(${exitX}px) rotate(${exitRotate}deg)`;
            card.style.opacity = '0';
            
            setTimeout(() => {
                card.style.transition = '';
                resolve();
            }, 300);
        });
    }
    
    /**
     * 显示结局界面
     * @param {number} endingId - 结局ID
     */
    showEnding(endingId) {
        const ending = ENDINGS[endingId];
        if (!ending) {
            console.error(`[UI] 未找到结局: ${endingId}`);
            return;
        }
        
        const { endingOverlay, endingEmoji, endingTitle, endingDesc, endingTurns, endingMaxTurns } = this.elements;
        
        if (endingEmoji) endingEmoji.textContent = ending.emoji || '🎬';
        if (endingTitle) endingTitle.textContent = ending.title || '游戏结束';
        if (endingDesc) endingDesc.textContent = ending.desc || '';
        if (endingTurns) endingTurns.textContent = this.game.state.turn;
        if (endingMaxTurns) endingMaxTurns.textContent = this.game.maxTurn;
        
        // 根据结局类型设置不同的显示样式
        if (ending.type === 'checkpoint') {
            // checkpoint: 浅色提示框样式
            endingOverlay.classList.add('checkpoint');
            endingOverlay.classList.remove('game-over');
        } else {
            // gameOver: 深色全屏样式
            endingOverlay.classList.add('game-over');
            endingOverlay.classList.remove('checkpoint');
        }
        
        // 设置结局颜色
        if (endingOverlay && ending.color) {
            endingOverlay.style.setProperty('--ending-color', ending.color);
        }
        
        // 显示结局层
        if (endingOverlay) {
            endingOverlay.classList.add('visible');
        }
    }
    
    /**
     * 隐藏结局界面
     */
    hideEnding() {
        if (this.elements.endingOverlay) {
            this.elements.endingOverlay.classList.remove('visible');
        }
    }
    
    /**
     * 更新回合计数显示
     * @param {number} turn - 当前回合
     */
    updateTurn(turn) {
        if (this.elements.turnCounter) {
            this.elements.turnCounter.textContent = `回合 ${turn}`;
        }
    }

    /**
     * 显示提示框（由 hints.json 驱动）
     * @param {Object} hint - hint 配置对象
     */
    showHint(hint) {
        if (!hint || !this.elements.hintBox) return;

        // 清理之前的定时器
        if (this._hintTimer) {
            clearTimeout(this._hintTimer);
            this._hintTimer = null;
        }

        const box = this.elements.hintBox;
        box.innerHTML = hint.text || '';
        box.classList.remove('hidden');
        // 强制重绘以触发动画（保险）
        void box.offsetWidth;
        box.classList.add('show');

        const duration = hint.duration || 4000;
        this._hintTimer = setTimeout(() => {
            this.hideHint();
            this._hintTimer = null;
        }, duration);
    }

    /**
     * 隐藏提示框
     */
    hideHint() {
        const box = this.elements.hintBox;
        if (!box) return;
        box.classList.remove('show');
        box.classList.add('hidden');
        if (this._hintTimer) {
            clearTimeout(this._hintTimer);
            this._hintTimer = null;
        }
    }
}


// ============================================
// 4. InputHandler - 输入处理
// ============================================

class InputHandler {
    constructor(game) {
        this.game = game;
        
        // 触摸状态
        this.startX = 0;
        this.startY = 0;
        this.currentX = 0;
        this.isDragging = false;
        
        // 配置
        this.threshold = 100; // 触发阈值（像素）
        this.enabled = true;
        
        this.bindEvents();
    }
    
    /**
     * 绑定事件监听
     */
    bindEvents() {
        const cardContainer = document.getElementById('card-container');
        if (!cardContainer) return;
        
        // 触摸事件
        cardContainer.addEventListener('touchstart', this.onTouchStart.bind(this), { passive: true });
        cardContainer.addEventListener('touchmove', this.onTouchMove.bind(this), { passive: false });
        cardContainer.addEventListener('touchend', this.onTouchEnd.bind(this));
        
        // 鼠标事件（PC端调试）
        cardContainer.addEventListener('mousedown', this.onMouseDown.bind(this));
        document.addEventListener('mousemove', this.onMouseMove.bind(this));
        document.addEventListener('mouseup', this.onMouseUp.bind(this));
        
        // 按钮点击（已移除）
        // const btnLeft = document.getElementById('btn-left');
        // const btnRight = document.getElementById('btn-right');
        
        // btnLeft?.addEventListener('click', () => this.triggerChoice('left'));
        // btnRight?.addEventListener('click', () => this.triggerChoice('right'));
        
        // 重新开始按钮
        const restartBtn = document.getElementById('ending-restart-btn');
        restartBtn?.addEventListener('click', () => this.game.restart());
    }
    
    /**
     * 触摸开始
     */
    onTouchStart(e) {
        if (!this.enabled) return;
        
        this.isDragging = true;
        this.startX = e.touches[0].clientX;
        this.startY = e.touches[0].clientY;
        this.currentX = this.startX;
    }
    
    /**
     * 触摸移动
     */
    onTouchMove(e) {
        if (!this.isDragging || !this.enabled) return;
        
        this.currentX = e.touches[0].clientX;
        const deltaX = this.currentX - this.startX;
        const deltaY = e.touches[0].clientY - this.startY;
        
        // 如果垂直滑动大于水平滑动，不处理
        if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaX) < 30) {
            return;
        }
        
        // 阻止页面滚动
        e.preventDefault();
        
        this.handleDrag(deltaX);
    }
    
    /**
     * 触摸结束
     */
    onTouchEnd() {
        if (!this.isDragging || !this.enabled) return;
        
        const deltaX = this.currentX - this.startX;
        this.handleDragEnd(deltaX);
        
        this.isDragging = false;
    }
    
    /**
     * 鼠标按下（PC端）
     */
    onMouseDown(e) {
        if (!this.enabled) return;
        
        this.isDragging = true;
        this.startX = e.clientX;
        this.currentX = this.startX;
    }
    
    /**
     * 鼠标移动（PC端）
     */
    onMouseMove(e) {
        if (!this.isDragging || !this.enabled) return;
        
        this.currentX = e.clientX;
        const deltaX = this.currentX - this.startX;
        
        this.handleDrag(deltaX);
    }
    
    /**
     * 鼠标抬起（PC端）
     */
    onMouseUp() {
        if (!this.isDragging || !this.enabled) return;
        
        const deltaX = this.currentX - this.startX;
        this.handleDragEnd(deltaX);
        
        this.isDragging = false;
    }
    
    /**
     * 处理拖动过程
     * @param {number} deltaX - X轴偏移量
     */
    handleDrag(deltaX) {
        const progress = Math.min(Math.abs(deltaX) / this.threshold, 1);
        
        // 更新卡牌位置
        this.game.ui.updateCardPosition(deltaX, progress);
        
        // 显示预览
        if (Math.abs(deltaX) > 30) {
            const direction = deltaX < 0 ? 'left' : 'right';
            const effect = direction === 'left' 
                ? this.game.currentCard?.leftEffect 
                : this.game.currentCard?.rightEffect;
            this.game.ui.showPreview(effect, direction);
            this.game.ui.showStatPreview(effect);
        } else {
            this.game.ui.hidePreview();
        }
    }
    
    /**
     * 处理拖动结束
     * @param {number} deltaX - 最终X轴偏移量
     */
    handleDragEnd(deltaX) {
        this.game.ui.hidePreview();
        
        if (Math.abs(deltaX) >= this.threshold) {
            // 超过阈值，触发选择
            const direction = deltaX < 0 ? 'left' : 'right';
            this.triggerChoice(direction);
        } else {
            // 未超过阈值，回弹
            this.game.ui.resetCardPosition();
        }
    }
    
    /**
     * 触发选择
     * @param {string} direction - 'left' 或 'right'
     */
    triggerChoice(direction) {
        if (!this.enabled) return;
        
        // 临时禁用输入，防止重复触发
        this.enabled = false;
        
        this.game.makeChoice(direction).then(() => {
            this.enabled = true;
        });
    }
}


// ============================================
// 5. CutsceneManager - 过场动画管理
// ============================================

class CutsceneManager {
    constructor() {
        this.cutscenes = [];
        this.isPlaying = false;
    }
    
    /**
     * 加载过场动画数据
     */
    async loadCutscenes() {
        try {
            const response = await fetch('cutscenes.json');
            const data = await response.json();
            // 规范化 cutscene 中的 cardId 和 turnNumber 为数字（若可转换）
            if (Array.isArray(data)) {
                this.cutscenes = data.map(c => {
                    const cc = Object.assign({}, c);
                    if (cc.cardId != null) {
                        const n = Number(cc.cardId);
                        cc.cardId = Number.isNaN(n) ? cc.cardId : n;
                    }
                    if (cc.turnNumber != null) {
                        const tn = Number(cc.turnNumber);
                        cc.turnNumber = Number.isNaN(tn) ? cc.turnNumber : tn;
                    }
                    return cc;
                });
                console.log('[过场] 加载并规范化完成，共', this.cutscenes.length, '个过场');
            } else {
                this.cutscenes = [];
                console.warn('[过场] cutscenes.json 格式错误，期望数组');
            }
        } catch (error) {
            console.error('[过场] 加载失败:', error);
        }
    }
    
    /**
     * 检查触发条件
     * @param {string} type - 触发类型
     * @param {any} param - 参数
     * @returns {object|null} 匹配的过场数据
     */
    checkTrigger(type, param) {
        for (const cutscene of this.cutscenes) {
            if (cutscene.trigger === type) {
                switch (type) {
                    case 'onTurn':
                        if (param === cutscene.turnNumber) return cutscene;
                        break;
                    case 'onCard':
                        if (param === cutscene.cardId) return cutscene;
                        break;
                }
            }
        }
        return null;
    }
    
    /**
     * 播放过场动画
     * @param {string} id - 过场ID
     * @returns {Promise}
     */
    async playCutscene(id) {
        if (this.isPlaying) return;
        
        const cutscene = this.cutscenes.find(c => c.id === id);
        if (!cutscene) {
            console.warn('[过场] 未找到过场:', id);
            return;
        }
        
        this.isPlaying = true;
        console.log('[过场] 开始播放:', id);
        
        // 创建overlay
        const overlay = this.createOverlay();
        
        // 逐场景播放
        for (const scene of cutscene.scenes) {
            await this.animateScene(scene, overlay);
        }
        
        // 清理
        overlay.remove();
        this.isPlaying = false;
        console.log('[过场] 播放完成:', id);
    }
    
    /**
     * 创建全屏overlay
     */
    createOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'cutscene-overlay';
        overlay.innerHTML = `
            <img class="cutscene-image" src="" alt="过场图片" style="display: none;">
            <div class="cutscene-text"></div>
        `;
        document.body.appendChild(overlay);
        return overlay;
    }
    
    /**
     * 播放单个场景
     * @param {object} scene - 场景数据
     * @param {HTMLElement} overlay - overlay元素
     */
    animateScene(scene, overlay) {
        return new Promise(resolve => {
            const imageEl = overlay.querySelector('.cutscene-image');
            const textEl = overlay.querySelector('.cutscene-text');
            
            // 设置图片
            if (scene.image) {
                console.log('[过场] 设置图片:', scene.image);
                imageEl.src = scene.image;
                imageEl.style.display = 'block';
                imageEl.onerror = () => {
                    console.error('[过场] 图片加载失败:', scene.image);
                    imageEl.style.display = 'none';
                };
            } else {
                imageEl.style.display = 'none';
            }
            
            // 设置文字
            textEl.textContent = scene.text;
            textEl.className = `cutscene-text cutscene-text-${scene.textPosition}`;
            
            // 显示
            overlay.style.opacity = '1';
            
            // 等待duration后开始fadeOut
            setTimeout(() => {
                overlay.style.opacity = '0';
                
                // fadeOut完成后resolve
                setTimeout(resolve, scene.fadeOut);
            }, scene.duration);
        });
    }
}

// ============================================
// 6. Game - 主控制器
// ============================================

// 简单的 HTML 转义，防止日志中出现意外的标签
function escapeHtml(input) {
    if (input == null) return '';
    return String(input).replace(/[&<>"']/g, function(s) {
        return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[s];
    });
}

class Game {
    constructor() {
        this.state = new GameState();
        this.deck = new CardDeck(this.state);
        this.ui = new UIController(this);
        this.input = new InputHandler(this);
        this.cutsceneManager = new CutsceneManager();
        
        this.currentCard = null;
        this.maxTurn = parseInt(localStorage.getItem('maxTurn')) || 0;
        
        // hints 配置与已展示集合
        this.hints = [];
        this.shownHints = new Set();
    }
    
    /**
     * 初始化游戏
     */
    async init() {
        console.log('[游戏] 初始化...');
        
        // 重置状态
        this.state.reset();
        
        // 隐藏结局界面
        this.ui.hideEnding();
        
        // 更新UI
        this.ui.updateStats(this.state.stats);
        this.ui.updateTurn(this.state.turn);
        
        // 抽第一张卡
        await this.drawNextCard();
        
        console.log('[游戏] 初始化完成');
    }

    /**
     * 加载 hints.json 配置
     */
    async loadHints() {
        try {
            const res = await fetch('hints.json');
            const data = await res.json();
            if (Array.isArray(data)) {
                // 规范化：尝试将 id 和 trigger.cardId 转为数字，以便全项目使用数字 id
                this.hints = data.map(h => {
                    const hint = Object.assign({}, h);
                    const nId = Number(hint.id);
                    hint.id = Number.isNaN(nId) ? hint.id : nId;
                    if (hint.trigger && hint.trigger.cardId != null) {
                        const nCard = Number(hint.trigger.cardId);
                        hint.trigger.cardId = Number.isNaN(nCard) ? hint.trigger.cardId : nCard;
                    }
                    return hint;
                });
                console.log('[hints] 加载并规范化完成，条数：', this.hints.length);
            } else {
                console.warn('[hints] 配置格式错误，期望数组');
                this.hints = [];
            }
        } catch (err) {
            console.warn('[hints] 加载失败：', err);
            this.hints = [];
        }
    }

    /**
     * 检查并触发回合类提示
     * @param {number} round
     */
    checkHintsOnRound(round) {
        if (!this.hints || this.hints.length === 0) return;

        for (const hint of this.hints) {
            if (!hint || !hint.trigger) continue;
            if (hint.trigger.type !== 'round') continue;
            if (hint.trigger.round !== round) continue;

            if (hint.once && this.shownHints.has(hint.id)) continue;

            // 显示并记录（如果只显示一次）
            this.ui.showHint(hint);
            if (hint.once) this.shownHints.add(hint.id);

            // 仅展示第一个匹配项
            break;
        }
    }

    /**
     * 检查并触发卡牌类提示
     * @param {string} cardId
     */
    checkHintsOnCard(cardId) {
        if (!this.hints || this.hints.length === 0) return;

        for (const hint of this.hints) {
            if (!hint || !hint.trigger) continue;
            if (hint.trigger.type !== 'card') continue;
            if (hint.trigger.cardId !== cardId) continue;

            if (hint.once && this.shownHints.has(hint.id)) continue;

            this.ui.showHint(hint);
            if (hint.once) this.shownHints.add(hint.id);

            break;
        }
    }

    /**
     * 处理底部 tab 切换
     * @param {string} tabId - 'home' | 'logs' | 'gallery' | 'about'
     */
    onTabSelect(tabId) {
        const panelsContainer = document.getElementById('tab-panels');
        const tabs = document.querySelectorAll('#bottom-tabs .tab');
        tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabId));

        if (!panelsContainer) return;

        if (tabId === 'home') {
            panelsContainer.style.display = 'none';
            return;
        }

        // 显示面板容器并切换指定面板
        panelsContainer.style.display = 'block';
        const panels = document.querySelectorAll('.tab-panel');
        panels.forEach(p => p.classList.remove('visible'));

        if (tabId === 'logs') {
            const panel = document.getElementById('panel-logs');
            if (panel) {
                panel.classList.add('visible');
                this.renderLogs();
            }
        } else if (tabId === 'gallery') {
            // 切换到故事tab前，强制刷新 usedCards 并重新渲染
            if (window.game && window.game.state && window.game.state.usedCards) {
                window.game.state.usedCards = new Set(Array.from(window.game.state.usedCards)); // 强制引用刷新
            }
            const panel = document.getElementById('panel-gallery');
            if (panel) {
                panel.classList.add('visible');
                if (typeof renderStoriesPanel === 'function') {
                    renderStoriesPanel();
                } else {
                    this.renderGallery();
                }
            }
        } else if (tabId === 'about') {
            const panel = document.getElementById('panel-about');
            if (panel) {
                panel.classList.add('visible');
                this.renderAbout();
            }
        }
    }

    /**
     * 渲染日志面板（从 localStorage 读取）
     */
    renderLogs() {
        const panel = document.getElementById('panel-logs');
        if (!panel) return;
        let logs = [];
        try {
            logs = JSON.parse(localStorage.getItem('gameLogs') || '[]');
        } catch (e) { logs = []; }

        if (!Array.isArray(logs) || logs.length === 0) {
            panel.innerHTML = '<div class="tab-panel-empty">暂无日志</div>';
            return;
        }

        try {
            const endingsCount = logs.filter(it => it && (it.type === 'ending' || it.endingId != null)).length;
            console.log('[debug] total logs:', logs.length, 'ending entries:', endingsCount);
        } catch (e) {}

        console.log('[debug] renderLogs called, entries:', logs.length);
        try {
            console.log('[debug] raw logs sample (latest 3):', JSON.stringify(logs.slice(-3), null, 2));
        } catch (e) {
            console.log('[debug] raw logs sample (latest 3):', logs.slice(-3));
        }

        const items = logs.slice().reverse().map((l, idx) => {
            const dt = new Date(l.time || Date.now());
            const hh = String(dt.getHours()).padStart(2, '0');
            const mi = String(dt.getMinutes()).padStart(2, '0');
            const timeStr = `${hh}:${mi}`;

            const turnStr = l.turn != null ? `回合${l.turn}` : '';

            const cardsSource = (typeof CARDS !== 'undefined' && Array.isArray(CARDS)) ? CARDS : (window.CARDS && Array.isArray(window.CARDS) ? window.CARDS : null);

            const isEnding = (l && (l.type === 'ending' || l.endingId != null));
            let desc = '';
            if (isEnding) {
                // 结局日志优先用 desc 长描述
                const eId = l.endingId != null ? l.endingId : null;
                const endingObj = (typeof ENDINGS !== 'undefined' && ENDINGS[eId]) ? ENDINGS[eId] : (window.ENDINGS && window.ENDINGS[eId] ? window.ENDINGS[eId] : null);
                if (endingObj && endingObj.desc) {
                    desc = endingObj.desc;
                } else if (l.endingTitle) {
                    desc = l.endingTitle;
                } else if (endingObj && endingObj.title) {
                    desc = endingObj.title;
                } else {
                    desc = `结局 ${eId}`;
                }
            } else {
                const cardIdVal = l.cardId != null ? l.cardId : null;
                if (cardIdVal != null && cardsSource) {
                    const cardObj = cardsSource.find(c => c.id === cardIdVal || String(c.id) === String(cardIdVal));
                    if (cardObj) desc = cardObj.desc || cardObj.title || `卡牌 ${cardObj.id}`;
                }
                if (!desc) desc = cardIdVal != null ? `卡牌 ${cardIdVal}` : '';
            }

            const choiceText = l.choiceText || l.choice || '';

            const line = `${timeStr}_${turnStr}_${desc}_${choiceText}`;
            if (idx < 3) console.log('[debug] renderLogs line sample:', line);
            const cls = isEnding ? 'logs-item ending' : 'logs-item';
            return `<li class="${cls}">${escapeHtml(line)}</li>`;
        }).join('');

        console.log('[debug] renderLogs html preview:', items.slice(0,3));
        panel.innerHTML = `<ul class="logs-list">${items}</ul>`;
    }

    /**
     * 渲染图鉴（根据 CARDS 与 state.usedCards 判断是否解锁）
     */
    renderGallery() {
        const panel = document.getElementById('panel-gallery');
        if (!panel) return;

        if (!window.CARDS || !Array.isArray(window.CARDS)) {
            panel.innerHTML = '<div class="tab-panel-empty">无卡牌数据</div>';
            return;
        }

        const used = this.state.usedCards || new Set();
        const cardsSource = (typeof CARDS !== 'undefined' && Array.isArray(CARDS)) ? CARDS : (window.CARDS && Array.isArray(window.CARDS) ? window.CARDS : []);
        const items = cardsSource.map(card => {
            const unlocked = used.has(card.id);
            const visual = card.visual?.cardImg ? `<img src="${card.visual.cardImg}" alt="${card.title}">` : `<div class="emoji">${card.visual?.emoji || '❓'}</div>`;
            const cls = `gallery-item ${unlocked ? '' : 'locked'}`;
            const title = unlocked ? card.title : '未解锁';
            return `<div class="${cls}">${visual}<div class="gallery-title">${title}</div></div>`;
        }).join('');

        panel.innerHTML = `<div class="gallery-grid">${items}</div>`;
    }

    /**
     * 渲染关于面板
     */
    renderAbout() {
        const panel = document.getElementById('panel-about');
        if (!panel) return;
        panel.innerHTML = `
            <h3>关于 本作</h3>
            <p>网红模拟器 NETstar - 简易演示版</p>
            <p>开发记录：基础玩法、数值系统、过场与事件管理。</p>
            <p>版本：1.0</p>
        `;
    }
    
    /**
     * 重新开始游戏
     */
    restart() {
        console.log('[游戏] 重新开始');
        this.init();
    }
    
    /**
     * 抽取下一张卡牌
     */
    async drawNextCard() {
        // 回合触发（先检查 hints，再检查过场）
        try {
            this.checkHintsOnRound(this.state.turn);
        } catch (e) {
            console.warn('[hints] checkHintsOnRound error', e);
        }

        const turnCutscene = this.cutsceneManager.checkTrigger('onTurn', this.state.turn);
        if (turnCutscene) {
            await this.cutsceneManager.playCutscene(turnCutscene.id);
        }

        this.currentCard = this.deck.drawCard();

        if (!this.currentCard) {
            console.error('[游戏] 无法抽取卡牌！');
            return;
        }


        // 渲染卡牌
        this.ui.renderCard(this.currentCard);

        // 只要抽到就标记为已解锁（无论类型/选项）
        try {
            this.state.markCardUsed(this.currentCard.id);
            console.log('[debug] 已解锁卡牌ID:', Array.from(this.state.usedCards));
        } catch(e) {
            console.error('[debug] markCardUsed error:', e);
        }

        // 卡牌触发 hints
        try {
            this.checkHintsOnCard(this.currentCard.id);
        } catch (e) {
            console.warn('[hints] checkHintsOnCard error', e);
        }

        // 检查卡牌过场
        const cardCutscene = this.cutsceneManager.checkTrigger('onCard', this.currentCard.id);
        if (cardCutscene) {
            await this.cutsceneManager.playCutscene(cardCutscene.id);
        }

        console.log(`[游戏] 当前卡牌: ${this.currentCard.id} (${this.currentCard.type})`);
    }
    
    /**
     * 做出选择
     * @param {string} direction - 'left' 或 'right'
     * @returns {Promise}
     */
    async makeChoice(direction) {
        if (!this.currentCard || this.state.isGameOver) return;
        
        console.log(`[游戏] 选择: ${direction}`);
        
        // 获取效果
        const effect = direction === 'left' 
            ? this.currentCard.leftEffect 
            : this.currentCard.rightEffect;
        
        // 播放卡牌飞出动画
        await this.ui.animateCardExit(direction);
        
        // 应用效果
        const changes = this.state.applyEffect(effect);
        
        // 标记卡牌已使用
        if (this.currentCard.unique) {
            this.state.markCardUsed(this.currentCard.id);
        }
        this.state.lastCardId = this.currentCard.id;

        // 记录日志到 localStorage（不影响主流程）
        try {
            const logs = JSON.parse(localStorage.getItem('gameLogs') || '[]');
            logs.push({
                time: Date.now(),
                turn: this.state.turn,
                cardId: this.currentCard.id,
                choice: direction,
                choiceText: direction === 'left' ? this.currentCard.leftBtn : this.currentCard.rightBtn
            });
            localStorage.setItem('gameLogs', JSON.stringify(logs));
        } catch (e) {
            console.warn('[logs] save error', e);
        }
        
        // 推进回合
        this.state.advanceTurn();
        
        // 更新UI
        this.ui.updateStats(this.state.stats, changes);
        this.ui.updateTurn(this.state.turn);
        
        // 检查游戏结束
        if (this.state.isGameOver) {
            // 剧情结局（由 effect.gameOver 触发）
            this.endGame(this.state.endingId);
            return;
        }
        
        // 检查数值结局
        const statEnding = this.state.checkStatEnding();
        if (statEnding) {
            this.state.triggerEnding(statEnding);
            this.endGame(statEnding);
            return;
        }
        
        // 检查checkpoint结局
        if (this.state.showCheckpoint && this.state.endingId) {
            this.showCheckpoint(this.state.endingId);
            return;
        }
        
        // 继续游戏，抽取下一张卡
        this.drawNextCard();
    }
    
    /**
     * 结束游戏
     * @param {number} endingId - 结局ID
     */
    endGame(endingId) {
        console.log(`[游戏] 游戏结束，结局: ${endingId}`);
        
        // 更新最高回合数
        if (this.state.turn > this.maxTurn) {
            this.maxTurn = this.state.turn;
            localStorage.setItem('maxTurn', this.maxTurn);
        }
        
        // 记录结局到日志（与选择日志格式保持一致）
        try {
            const logs = JSON.parse(localStorage.getItem('gameLogs') || '[]');
            const endingTitle = (typeof ENDINGS !== 'undefined' && ENDINGS[endingId]) ? (ENDINGS[endingId].title || '') : (window.ENDINGS && window.ENDINGS[endingId] ? window.ENDINGS[endingId].title || '' : '结局');
            console.log('[logs] writing ending log:', endingId, endingTitle);
            logs.push({
                time: Date.now(),
                turn: this.state.turn,
                endingId: endingId,
                endingTitle: endingTitle,
                type: 'ending'
            });
            localStorage.setItem('gameLogs', JSON.stringify(logs));
            console.log('[logs] ending written, total logs now:', logs.length);
        } catch (e) {
            console.warn('[logs] save ending error', e);
        }

        // 禁用输入
        this.input.enabled = false;
        
        // 显示结局
        setTimeout(() => {
            this.ui.showEnding(endingId);
            this.input.enabled = true; // 重新启用以便点击重新开始
        }, 500);
    }
    
    /**
     * 显示checkpoint结局（阶段性交代）
     * @param {number} endingId - 结局ID
     */
    async showCheckpoint(endingId) {
        console.log(`[游戏] 显示checkpoint: ${endingId}`);
        
        // 禁用输入
        this.input.enabled = false;
        
        // 显示checkpoint结局
        this.ui.showEnding(endingId);
        
        // 3秒后自动隐藏并继续游戏
        setTimeout(async () => {
            this.ui.hideEnding();
            this.state.showCheckpoint = false;
            this.state.endingId = null;
            this.input.enabled = true;
            
            // 继续抽取下一张卡
            await this.drawNextCard();
        }, 3000);
    }
}


// ============================================
// 7. 启动游戏
// ============================================

// 全局游戏实例
let game;

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', async () => {
        game = new Game();
        window.game = game; // 保证全局唯一实例，彻底同步 usedCards
        // 强制覆盖 renderGallery 方法，修复故事tab无法加载 stories.json
        game.renderGallery = function(){
            if (typeof renderStoriesPanel === 'function') {
                renderStoriesPanel();
            } else {
                // 兜底：原始逻辑
                const panel = document.getElementById('panel-gallery');
                if (panel) panel.innerHTML = '<div class="tab-panel-empty">无法加载故事</div>';
            }
        };
    
    // 绑定底部 tab 点击（轻量交互）
    const bottom = document.getElementById('bottom-tabs');
    if (bottom) {
        bottom.addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-tab]');
            if (!btn) return;
            const tab = btn.dataset.tab;
            game.onTabSelect(tab);
        });
    }

    // 加载过场动画
    await game.cutsceneManager.loadCutscenes();
    
    // 播放开局过场（id 已从字符串改为数字）
    await game.cutsceneManager.playCutscene(1);

    // 加载提示配置并初始化游戏
    await game.loadHints();
    await game.init();
});