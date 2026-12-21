// 2.5D ?急??? - ?格??函??瑁???(?舀 file:/// ???湔暺??)
(() => {
'use strict';
// --- File: js\config.js ---
/**
 * js/config.js
 * 2.5D 末日生存遊戲全域常數、武器設定、物品清單與殭屍數值配置
 */
const ISO_CONFIG = Object.freeze({
    TILE_WIDTH: 48,             // 等角菱形寬度
    TILE_HEIGHT: 24,            // 等角菱形高度
    WALL_HEIGHT: 48,            // 2.5D 牆面拉伸高度
    MAP_COLS: 500,               // 500×700 世界地圖，南側延伸至海岸
    MAP_ROWS: 700
});
const SURVIVAL_CONFIG = Object.freeze({
    MAX_HEALTH: 100,
    MAX_HUNGER: 100,
    MAX_THIRST: 100,
    MAX_STAMINA: 160,
    MAX_BODY_TEMPERATURE: 100,
    
    // 消耗速度（每秒）- 適應 24 分鐘日夜長週期
    HUNGER_DRAIN_PER_SEC: 0.10,
    THIRST_DRAIN_PER_SEC: 0.16,
    THIRST_SPRINT_MULTIPLIER: 1.8,
    STAMINA_SPRINT_DRAIN_PER_SEC: 8,
    STAMINA_RECOVER_PER_SEC: 24,
    STAMINA_DODGE_COST: 30,

    // 飢渴懲罰（每秒損血）
    STARVATION_DAMAGE_PER_SEC: 2.5,
    DEHYDRATION_DAMAGE_PER_SEC: 4.0
});
const WEAPONS = Object.freeze({
    FISTS: {
        id: 'fists',
        name: '空手肉搏',
        type: 'melee',
        damage: 15,
        range: 1.2,
        cooldown: 0.4,
        knockback: 0.8,
        ammoType: null
    },
    CROWBAR: {
        id: 'crowbar',
        name: '物理學聖劍 (撬棍)',
        type: 'melee',
        damage: 38,
        range: 1.5,
        cooldown: 0.45,
        knockback: 1.4,
        ammoType: null
    },
    BASEBALL_BAT: {
        id: 'baseball_bat',
        name: '鐵釘棒球棍',
        type: 'melee',
        damage: 52,
        range: 1.6,
        cooldown: 0.55,
        knockback: 2.2,
        ammoType: null
    },
    KNIFE: {
        id: 'survival_knife', name: '求生小刀', type: 'melee',
        damage: 28, range: 1.35, cooldown: 0.32, knockback: 0.55, ammoType: null
    },
    PISTOL: {
        id: 'pistol',
        name: '廢土拼裝 9mm 手槍',
        type: 'ranged',
        damage: 35,
        range: 22,
        fireRate: 0.28,
        magSize: 12,
        reloadTime: 1.4,
        ammoType: 'pistol_ammo',
        noiseRadius: 9,
        bulletSpeed: 18,
        accuracy: 0.04
    },
    SHOTGUN: {
        id: 'shotgun',
        name: '短管廢土霰彈槍',
        type: 'ranged',
        damage: 22,               // 散彈每發單顆彈丸傷害 (共 6 顆)
        pellets: 6,
        range: 12,
        fireRate: 0.85,
        magSize: 6,
        reloadTime: 2.2,
        ammoType: 'shotgun_ammo',
        noiseRadius: 18,
        bulletSpeed: 16,
        spread: 0.22
    },
    RIFLE: {
        id: 'rifle',
        name: '廢料拼裝長槍',
        type: 'ranged',
        damage: 42,
        range: 30,
        fireRate: 0.12,
        magSize: 30,
        reloadTime: 1.8,
        ammoType: 'rifle_ammo',
        noiseRadius: 16,
        bulletSpeed: 22,
        accuracy: 0.06
    },
    CROSSBOW: {
        id: 'crossbow', name: '廢土反曲十字弓', type: 'ranged', damage: 68,
        range: 34, fireRate: 1.15, magSize: 1, reloadTime: 1.45,
        ammoType: 'arrow', noiseRadius: 2, bulletSpeed: 27, accuracy: 0.015
    }
});
const ITEMS = Object.freeze({
    canned_food: {
        id: 'canned_food',
        name: '軍用肉醬罐頭',
        icon: '🥫',
        category: 'food',
        healHunger: 40,
        healHealth: 5,
        maxStack: 10,
        desc: '富含高熱量蛋白質，可大幅補充飽食度。'
    },
    water_bottle: {
        id: 'water_bottle',
        name: '純淨礦泉水',
        icon: '💧',
        category: 'drink',
        healThirst: 50,
        maxStack: 10,
        desc: '末日中彌足珍貴的乾淨水源，迅速解渴。'
    },
    soda: {
        id: 'soda',
        name: '能量碳酸飲料',
        icon: '🥤',
        category: 'drink',
        healThirst: 30,
        healStamina: 40,
        maxStack: 10,
        desc: '補充水分並瞬間激發體力耐力。'
    },
    bandage: {
        id: 'bandage',
        name: '無菌止血繃帶',
        icon: '🩹',
        category: 'medical',
        healHealth: 30,
        maxStack: 10,
        desc: '包紮傷口止血，恢復部分生命值。'
    },
    medkit: {
        id: 'medkit',
        name: '軍用戰術急救箱',
        icon: '🧰',
        category: 'medical',
        healHealth: 75,
        maxStack: 5,
        desc: '包含抗生素與縫合用具，大幅恢復生命值。'
    },
    pistol_ammo: {
        id: 'pistol_ammo',
        name: '9mm 子彈盒',
        icon: '📦',
        category: 'ammo',
        amountPerBox: 24,
        maxStack: 120,
        desc: '適用於 9mm 警用手槍。'
    },
    shotgun_ammo: {
        id: 'shotgun_ammo',
        name: '散彈獵槍彈藥',
        icon: '🪓',
        category: 'ammo',
        amountPerBox: 12,
        maxStack: 60,
        desc: '適用於泵動式散彈槍。'
    },
    rifle_ammo: {
        id: 'rifle_ammo',
        name: '5.56mm 步槍彈匣',
        icon: '🪙',
        category: 'ammo',
        amountPerBox: 30,
        maxStack: 180,
        desc: '適用於突擊步槍。'
    },
    wood_plank: {
        id: 'wood_plank',
        name: '加固木板材',
        icon: '🪵',
        category: 'material',
        maxStack: 20,
        desc: '可用於在路口或門框建造防禦拒馬（需消耗 2 塊）。'
    },
    corn: {
        id: 'corn',
        name: '鮮採甜玉米',
        icon: '🌽',
        category: 'food',
        healHunger: 35,
        healHealth: 8,
        maxStack: 15,
        desc: '荒野農地採收的天然金黃玉米，甘甜飽足。'
    },
    pumpkin: {
        id: 'pumpkin',
        name: '田園大南瓜',
        icon: '🎃',
        category: 'food',
        healHunger: 50,
        healHealth: 15,
        maxStack: 5,
        desc: '農舍旁成熟的厚皮大南瓜，耐放且極具營養。'
    },
    fresh_water: {
        id: 'fresh_water',
        name: '深井甘泉水',
        icon: '🚰',
        category: 'drink',
        healThirst: 65,
        healHealth: 5,
        maxStack: 10,
        desc: '從農莊百年水井汲取的純淨泉水，甘甜解渴。'
    },
    wheat: {
        id: 'wheat',
        name: '金黃小麥穗',
        icon: '🌾',
        category: 'material',
        maxStack: 25,
        desc: '乾燥小麥穗，可當作應急粗糧或飼料。'
    },
    corn_seeds: {
        id: 'corn_seeds',
        name: '玉米種子包',
        icon: '🌱',
        category: 'seed',
        cropType: 'crop_corn',
        maxStack: 30,
        desc: '在已開墾土地上右鍵播種。草地需先用鋤頭開墾。'
    },
    pumpkin_seeds: {
        id: 'pumpkin_seeds',
        name: '南瓜種子包',
        icon: '🌰',
        category: 'seed',
        cropType: 'crop_pumpkin',
        maxStack: 20,
        desc: '在已開墾土地上右鍵播種。草地需先用鋤頭開墾。'
    },
    wheat_seeds: {
        id: 'wheat_seeds',
        name: '小麥種子包',
        icon: '🌾',
        category: 'seed',
        cropType: 'crops',
        maxStack: 30,
        desc: '在已開墾土地上右鍵播種。草地需先用鋤頭開墾。'
    },
    workbench: {
        id: 'workbench',
        name: '多功能木工工作台',
        icon: '🛠️',
        category: 'deployable',
        maxStack: 5,
        desc: '右鍵放置於游標指定方塊，可在工作台附近製作高階軍火與工具。'
    },
    metal_workbench: {
        id: 'metal_workbench',
        name: '金屬加工工作台',
        icon: '⚒️',
        category: 'deployable',
        maxStack: 3,
        desc: '右鍵放置於游標指定方塊，可在附近製作進階武器、彈藥與裝備。'
    },
    weapon_workbench: {
        id: 'weapon_workbench', name: '廢土武器製作台', icon: '🛠️', category: 'deployable', maxStack: 1,
        desc: '右鍵放置並開啟武器製作、配件改裝與實體預覽介面。'
    },
    wild_berries: {
        id: 'wild_berries',
        name: '野生莓果',
        icon: '🫐',
        category: 'food',
        healHunger: 18,
        healHealth: 2,
        maxStack: 20,
        desc: '森林灌木採集的酸甜果實，可以補充少量飽食度。'
    },
    raw_fish: {
        id: 'raw_fish', name: '湖魚', icon: '🐟', category: 'food',
        healHunger: 24, healHealth: 1, maxStack: 12,
        desc: '從湖中捕獲的新鮮魚類，可以補充飽食度。'
    },
    burnt_food: {
        id: 'burnt_food', name: '燒焦的食物', icon: '🪨', category: 'material', maxStack: 20,
        desc: '烤過頭的焦炭狀食物，不能食用。'
    },
    charcoal: {
        id: 'charcoal', name: '木炭', icon: '⬛', category: 'material', maxStack: 30,
        desc: '鐵桶乾餾木材的副產品。比木材燃燒更久、溫度更高。'
    },
    wood_gas: {
        id: 'wood_gas', name: '木煤氣', icon: '🫧', category: 'material', maxStack: 20,
        desc: '木材乾餾產生的可燃氣體；由管線收集後可作為能源材料。'
    },
    diesel_fuel: {
        id: 'diesel_fuel', name: '柴油', icon: '🛢️', category: 'material', maxStack: 10,
        desc: '可加入柴油發動機；每份可供發動機運轉三分鐘。'
    },
    diesel_engine: {
        id: 'diesel_engine', name: '柴油發動機', icon: '⚙️', category: 'deployable', maxStack: 2,
        desc: '只輸出機械動力；須連接發電機才能供電，也可裝入報廢汽車作為引擎。'
    },
    vehicle_engine: {
        id: 'vehicle_engine', name: '可用汽車引擎', icon: '🧰', category: 'material', maxStack: 2,
        desc: '從車況尚可的報廢車拆下，可安裝到另一台車上。'
    },
    tire: {
        id: 'tire', name: '完好輪胎', icon: '🛞', category: 'material', maxStack: 8,
        desc: '從報廢車拆下的可用輪胎；車輛需要四個完好輪胎才能行駛。'
    },
    vehicle_battery: {
        id: 'vehicle_battery', name: '汽車電瓶', icon: '🔋', category: 'material', maxStack: 2,
        desc: '汽車用電瓶，可從車況尚可的報廢車拆取。'
    },
    vehicle_upgrade: {
        id: 'vehicle_upgrade', name: '車輛改裝模組', icon: '🧩', category: 'material', maxStack: 6,
        desc: '可裝進車輛的通用設備模組，支援加掛、加固與功能改裝。'
    },
    vehicle_headlights: {
        id: 'vehicle_headlights', name: '車載探照燈組', icon: '🔦', category: 'material', maxStack: 2,
        desc: '車輛行駛時照亮車頭前方，供夜間駕駛使用。'
    },
    vehicle_turret: {
        id: 'vehicle_turret', name: '簡易車載砲塔', icon: '🔫', category: 'material', maxStack: 1,
        desc: '需要運轉中的車輛與汽車電瓶，消耗步槍彈自動攻擊附近殭屍。'
    },
    vehicle_ram: {
        id: 'vehicle_ram', name: '加固撞擊前裝甲', icon: '🛡️', category: 'material', maxStack: 1,
        desc: '加固車頭；高速撞上殭屍時造成傷害。'
    },
    scrap_metal: {
        id: 'scrap_metal',
        name: '金屬廢鐵零件',
        icon: '🔩',
        category: 'material',
        maxStack: 20,
        desc: '用於強化防禦工事與修復武器。'
    },
    coal: {
        id: 'coal', name: '煤炭', icon: '🪨', category: 'material', maxStack: 30,
        desc: '從北境煤礦採出的燃料，可供未來的工業與能源設施使用。'
    },
    generator_parts: {
        id: 'generator_parts', name: '發電機零件', icon: '⚙️', category: 'material', maxStack: 20,
        desc: '從報廢發電機拆下的轉子、線圈與控制零件，可在金屬工作台修復設備。'
    },
    broken_welding_torch: {
        id: 'broken_welding_torch', name: '故障電焊槍', icon: '🧯', category: 'material', maxStack: 1,
        desc: '需要在金屬工作台修復後才能使用；還需附近有運轉中的發電機供電。'
    },
    fan_blades: {
        id: 'fan_blades', name: '發電機扇葉', icon: '🌀', category: 'material', maxStack: 10,
        desc: '在木工工作台製作，修復發電機時用作風力扇葉。'
    },
    stone: {
        id: 'stone',
        name: '粗鑿石塊',
        icon: '🪨',
        category: 'material',
        maxStack: 30,
        desc: '從地面或荒野岩石拾取；可用於基礎建設，也能長按右鍵蓄力後投擲。'
    },
    axe: {
        id: 'axe', name: '伐木斧', icon: '🪓', category: 'tool', toolType: 'axe',
        harvestSpeed: 1.5, maxStack: 1, desc: '砍伐樹木並採集木板。採集效率 1.5×。'
    },
    pickaxe: {
        id: 'pickaxe', name: '石工鎬', icon: '⛏️', category: 'tool', toolType: 'pickaxe',
        harvestSpeed: 1.5, maxStack: 1, desc: '敲碎岩石並採集石塊。採集效率 1.5×。'
    },
    saw: {
        id: 'saw', name: '手鋸', icon: '🪚', category: 'tool', toolType: 'saw',
        maxStack: 1, desc: '伐木場用手鋸，可從木料區回收木材。'
    },
    crowbar: {
        id: 'crowbar', name: '撬棍', icon: '🪛', category: 'tool', toolType: 'prybar',
        maxStack: 1, desc: '用來撬開港口上鎖的貨櫃。'
    },
    hoe: {
        id: 'hoe', name: '農用鋤頭', icon: '🪏', category: 'tool', toolType: 'hoe',
        farmSpeed: 1.3, maxStack: 1, desc: '整理草原土地並播種。農作物可徒手採收。'
    },
    wrench: {
        id: 'wrench', name: '末日板手', icon: '🔧', category: 'tool', toolType: 'wrench',
        harvestSpeed: 1.25, maxStack: 1, desc: '拆解報廢車輛與工業機械，回收廢金屬。'
    },
    welding_torch: {
        id: 'welding_torch', name: '電焊槍', icon: '🔥', category: 'tool', toolType: 'welding_torch',
        harvestSpeed: 1.65, maxStack: 1, desc: '切割並拆解報廢機械，效率高於板手。'
    },
    storage_box: {
        id: 'storage_box', name: '木製儲物箱', icon: '🧰', category: 'deployable', maxStack: 5,
        desc: '右鍵放置後，瞄準並右鍵開啟，可存放多達 24 組物品。'
    },
    bed_roll: {
        id: 'bed_roll', name: '簡易行軍床', icon: '🛏️', category: 'deployable', maxStack: 1,
        desc: '右鍵放置後可設為重生點；夜間右鍵休息至早晨。'
    },
    wind_generator: {
        id: 'wind_generator', name: '發電機主機', icon: '⚙️', category: 'deployable', maxStack: 2,
        desc: '右鍵部署後依玩家朝向設置轉軸；需另外安裝風扇或水車模組才能發電。'
    },
    power_wire: {
        id: 'power_wire', name: '電線', icon: '〰️', category: 'deployable', maxStack: 20,
        desc: '手持電線右鍵選取發電機或蓄電池，再到另一端右鍵完成連接。'
    },
    battery: {
        id: 'battery', name: '蓄電池', icon: '🔋', category: 'deployable', maxStack: 5,
        desc: '右鍵放置並接上電網，可儲存電力；發電機停止供電後可維持電網運作。'
    },
    survival_knife: {
        id: 'survival_knife', name: '求生小刀', icon: '🔪', category: 'weapon', maxStack: 1,
        weaponDef: WEAPONS.KNIFE, desc: '可用於近戰攻擊，輕巧耐用的基本生存工具。'
    },
    survival_guide: {
        id: 'survival_guide', name: '生存手冊', icon: '📘', category: 'tool', maxStack: 1,
        desc: '生存指南：WASD 移動、Shift 衝刺、左鍵攻擊；E 搜刮或開啟背包。右鍵長按使用食物和水。先找安全住所，留意飢餓、口渴、體力與體溫，再收集材料製作工具。雪地會使人失溫，沙塵暴會阻礙視線和移動。'
    },
    dry_weeds: {
        id: 'dry_weeds', name: '乾枯雜草', icon: '🌾', category: 'material', maxStack: 30,
        desc: '可在草原採集，能編成草繩或製作引火物。'
    },
    rope: {
        id: 'rope', name: '草繩', icon: '🪢', category: 'material', maxStack: 20,
        desc: '由乾枯雜草編成的繩索，可用於野外建設與製作。'
    },
    fire_starter: {
        id: 'fire_starter', name: '草束引火物', icon: '🔥', category: 'material', maxStack: 10,
        desc: '乾雜草與木片製成的引火束，可供生火設備使用。'
    },
    torch: {
        id: 'torch', name: '火把', icon: '🔥', category: 'tool', toolType: 'torch', maxStack: 1,
        desc: '夜間照亮周圍半徑 6 格。'
    },
    flashlight: {
        id: 'flashlight', name: '手電筒', icon: '🔦', category: 'tool', toolType: 'flashlight', maxStack: 1,
        desc: '照亮鼠標指向的前方光束。'
    },
    camp_lantern: {
        id: 'camp_lantern', name: '露營燈', icon: '🏮', category: 'deployable', maxStack: 3,
        desc: '放置後照亮周圍半徑 12 格。'
    },
    campfire: {
        id: 'campfire', name: '營火', icon: '🔥', category: 'deployable', maxStack: 5,
        desc: '放置後可生火、照明、烹煮食物及煮沸汙水。'
    },
    iron_bucket: {
        id: 'iron_bucket', name: '鐵桶乾餾器', icon: '🛢️', category: 'deployable', maxStack: 2,
        desc: '放置後以木材乾餾，產生木炭與木煤氣；旁邊放置管線可收集木煤氣。'
    },
    gas_pipe: {
        id: 'gas_pipe', name: '木煤氣管線', icon: '〰️', category: 'deployable', maxStack: 10,
        desc: '放在鐵桶乾餾器旁連接管線，收集乾餾產生的木煤氣。'
    },
    flint: {
        id: 'flint', name: '打火石', icon: '🪨', category: 'tool', toolType: 'flint', maxStack: 1,
        desc: '配合引火物點燃營火，快速且省體力。'
    },
    lighter: {
        id: 'lighter', name: '打火機', icon: '🔥', category: 'tool', toolType: 'lighter', maxStack: 1,
        desc: '配合引火物點燃營火，速度最快。'
    },
    fire_drill: {
        id: 'fire_drill', name: '鑽木取火組', icon: '🪵', category: 'tool', toolType: 'fire_drill', maxStack: 1,
        desc: '自製摩擦生火工具，耗時較久且消耗體力。'
    },
    dirty_water: {
        id: 'dirty_water', name: '汙染水瓶', icon: '🧪', category: 'material', maxStack: 10,
        desc: '需在營火煮沸後才能安全飲用。'
    },
    copper_wire: {
        id: 'copper_wire', name: '銅線', icon: '🧵', category: 'material', maxStack: 30,
        desc: '可用於修復電線與精密裝置。'
    },
    rabbit_meat: {
        id: 'rabbit_meat', name: '生兔肉', icon: '🥩', category: 'material', maxStack: 10,
        desc: '野兔肉；先在營火烤熟再食用。'
    },
    raw_game_meat: {
        id: 'raw_game_meat', name: '生野味', icon: '🥩', category: 'material', maxStack: 10,
        desc: '林地獵物的生肉，需在營火烤熟。'
    },
    cooked_game_meat: {
        id: 'cooked_game_meat', name: '烤野味', icon: '🍖', category: 'food', healHunger: 52, healHealth: 10, maxStack: 10,
        desc: '營火烤熟的野味。'
    },
    raw_lizard: {
        id: 'raw_lizard', name: '生蜥蜴肉', icon: '🦎', category: 'material', maxStack: 10,
        desc: '沙漠小型獵物，需在營火烤熟。'
    },
    cooked_lizard: {
        id: 'cooked_lizard', name: '烤蜥蜴肉', icon: '🍢', category: 'food', healHunger: 28, healHealth: 4, maxStack: 10,
        desc: '營火烤熟的沙漠獵物。'
    },
    cooked_rabbit: {
        id: 'cooked_rabbit', name: '烤兔肉', icon: '🍖', category: 'food', healHunger: 42, healHealth: 8, maxStack: 10,
        desc: '營火烤熟的兔肉。'
    },
    cooked_fish: {
        id: 'cooked_fish', name: '烤魚', icon: '🐟', category: 'food', healHunger: 36, healHealth: 6, maxStack: 12,
        desc: '營火烤熟的湖魚。'
    },
    generator_fan: {
        id: 'generator_fan', name: '發電機風扇模組', icon: '🌀', category: 'deployable', maxStack: 3,
        desc: '可裝在發電機轉軸端，提供風力輸入。'
    },
    waterwheel: {
        id: 'waterwheel', name: '水車模組', icon: '☸️', category: 'deployable', maxStack: 3,
        desc: '可裝在靠近河流的發電機轉軸端，利用水流輸入。'
    },
    rabbit_trap: {
        id: 'rabbit_trap', name: '野兔陷阱', icon: '🪤', category: 'deployable', maxStack: 5,
        desc: '放在草原野兔附近，可等待自動捕獲。'
    },
    spear: {
        id: 'spear', name: '自製長矛', icon: '🗡️', category: 'tool', toolType: 'spear', maxStack: 3,
        desc: '長按右鍵蓄力後投擲；蓄力越久，距離與傷害越高。'
    },
    bow: {
        id: 'bow', name: '簡易弓', icon: '🏹', category: 'tool', toolType: 'bow', maxStack: 1,
        desc: '長按右鍵蓄力，放開射箭；蓄力越久，距離與傷害越高。'
    },
    arrow: {
        id: 'arrow', name: '簡易箭矢', icon: '➶', category: 'material', maxStack: 30,
        desc: '簡易弓使用的箭矢。'
    }
});
const ZOMBIE_TYPES = Object.freeze({
    WALKER: {
        type: 'walker',
        name: '蹣跚喪屍',
        health: 70,
        speed: 1.4,
        attackDamage: 12,
        attackCooldown: 1.0,
        attackRange: 0.85,
        color: '#4d7c0f',
        radius: 0.38,
        score: 50
    },
    RUNNER: {
        type: 'runner',
        name: '狂暴疾行者',
        health: 50,
        speed: 3.2,
        attackDamage: 18,
        attackCooldown: 0.7,
        attackRange: 0.9,
        color: '#b91c1c',
        radius: 0.35,
        score: 100
    },
    BRUTE: {
        type: 'brute',
        name: '巨型突變體 (Tank)',
        health: 260,
        speed: 1.1,
        attackDamage: 32,
        attackCooldown: 1.5,
        attackRange: 1.2,
        color: '#1e293b',
        radius: 0.65,
        score: 300
    },
    SOLDIER: {
        type: 'soldier',
        name: '荒漠基地重裝士兵喪屍',
        health: 165,
        speed: 1.65,
        attackDamage: 26,
        attackCooldown: 0.9,
        attackRange: 1.0,
        color: '#556b45',
        radius: 0.48,
        score: 240
    }
});
const HORDE_CONFIG = Object.freeze({
    INTERVAL_SEC: 75,           // 屍潮突發倒數週期（秒）
    WARNING_SEC: 8,             // 警報提早倒數（秒）
    BASE_HORDE_SIZE: 16,        // 每次屍潮基礎湧入數量
    HORDE_GROWTH_PER_WAVE: 4    // 每波屍潮遞增數量
});
const DAY_NIGHT_CONFIG = Object.freeze({
    DAY_LENGTH_SEC: 1440,       // 1 個完整遊戲日 = 24 分鐘 (1440 秒)
    START_HOUR: 8.0,            // 初始開始時間為上午 08:00 (陽光明媚安全探索)
    DAWN_HOUR: 5.0,             // 05:00 黎明破曉
    DAY_START_HOUR: 6.0,        // 06:00 白天全面開啟
    DUSK_HOUR: 18.0,            // 18:00 黃昏天色漸暗警戒
    NIGHT_HOUR: 20.0,           // 20:00 黑夜全面降臨、屍群暴走
    
    // 晝夜喪屍數值（因應 80x80 大地圖調整生成上限）
    DAY_ZOMBIE_SPEED_MULT: 0.45,       // 白天喪屍慢步蹣跚 (45% 速度)
    DAY_ZOMBIE_AGGRO_DIST: 3.5,        // 白天警戒距離核心 3.5 格 (安全搜刮)
    DAY_MAX_NATURAL_ZOMBIES: 28,       // 白天大地圖維持 22 隻漫遊喪屍
    
    NIGHT_ZOMBIE_SPEED_MULT: 1.35,     // 夜晚速度 1.35x 狂暴
    NIGHT_ZOMBIE_AGGRO_DIST: 18.0,     // 夜晚警戒距離 18 格
    NIGHT_MAX_NATURAL_ZOMBIES: 55,     // 夜晚遊蕩喪屍上限增加至 45 隻
    
    SURVIVE_NIGHT_BONUS_SCORE: 300     // 成功度過 24 分鐘長日夜晚獲得加倍獎勵
});
const CRAFTING_RECIPES = Object.freeze([
    // === 隨身簡易合成 ===
    {
        id: 'craft_seeds_corn',
        name: '玉米脫粒種子 (x3)',
        category: '種田農業',
        reqWorkbench: false,
        outputItem: { itemId: 'corn_seeds', count: 3 },
        materials: [{ itemId: 'corn', count: 1 }],
        desc: '將 1 根成熟甜玉米提煉為 3 包種子。'
    },
    {
        id: 'craft_seeds_pumpkin',
        name: '南瓜採集種子 (x3)',
        category: '種田農業',
        reqWorkbench: false,
        outputItem: { itemId: 'pumpkin_seeds', count: 3 },
        materials: [{ itemId: 'pumpkin', count: 1 }],
        desc: '從南瓜中收集 3 包可用於耕作的種子。'
    },
    {
        id: 'craft_seeds_wheat',
        name: '小麥脫粒種子 (x3)',
        category: '種田農業',
        reqWorkbench: false,
        outputItem: { itemId: 'wheat_seeds', count: 3 },
        materials: [{ itemId: 'wheat', count: 1 }],
        desc: '將小麥穗脫粒製成 3 包小麥種子。'
    },
    {
        id: 'craft_berry_ration',
        name: '野果乾糧',
        category: '食物料理',
        reqWorkbench: 'workbench',
        outputItem: { itemId: 'canned_food', count: 1 },
        materials: [{ itemId: 'wild_berries', count: 3 }, { itemId: 'wheat', count: 1 }],
        desc: '在木工工作台整理野果與穀物，製成便攜口糧。'
    },
    {
        id: 'craft_bandage',
        name: '簡易止血繃帶',
        category: '醫療求生',
        reqWorkbench: false,
        outputItem: { itemId: 'bandage', count: 1 },
        materials: [{ itemId: 'wheat', count: 2 }],
        desc: '利用天然小麥草本植物纖維編織應急繃帶。'
    },
    {
        id: 'craft_hoe', name: '農用鋤頭', category: '工具', reqWorkbench: 'workbench',
        outputItem: { itemId: 'hoe', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 2 }, { itemId: 'scrap_metal', count: 1 }],
        desc: '用於整理草原土地與播種；成熟作物可徒手採收。'
    },
    {
        id: 'craft_axe', name: '伐木斧', category: '工具', reqWorkbench: 'workbench',
        outputItem: { itemId: 'axe', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 2 }, { itemId: 'scrap_metal', count: 2 }],
        desc: '裝備後長按左鍵砍伐樹木。'
    },
    {
        id: 'craft_pickaxe', name: '石工鎬', category: '工具', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'pickaxe', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 1 }, { itemId: 'scrap_metal', count: 3 }],
        desc: '裝備後長按左鍵敲碎岩石。'
    },
    {
        id: 'craft_wrench', name: '末日板手', category: '工具', reqWorkbench: 'workbench',
        outputItem: { itemId: 'wrench', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 2 }, { itemId: 'wood_plank', count: 1 }],
        desc: '用於拆解報廢車輛與工業機械。'
    },
    {
        id: 'craft_welding_torch', name: '電焊槍', category: '工具', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'welding_torch', count: 1 },
        materials: [{ itemId: 'broken_welding_torch', count: 1 }, { itemId: 'generator_parts', count: 1 }, { itemId: 'scrap_metal', count: 2 }],
        desc: '在金屬工作台修復故障電焊槍；須在運轉發電機附近才能切割拆解。'
    },
    {
        id: 'craft_fan_blades', name: '發電機扇葉', category: '基礎建設', reqWorkbench: 'workbench',
        outputItem: { itemId: 'fan_blades', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 2 }, { itemId: 'scrap_metal', count: 2 }],
        desc: '在一般工作台製作風力扇葉，作為修復發電機的零件。'
    },
    {
        id: 'repair_generator', name: '修復風力發電機', category: '設備修復', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'wind_generator', count: 1 },
        materials: [{ itemId: 'generator_parts', count: 3 }, { itemId: 'scrap_metal', count: 4 }],
        desc: '在金屬工作台修復只有轉軸的發電機主機；另製作風扇或水車模組安裝。'
    },
    {
        id: 'craft_diesel_engine', name: '柴油發動機', category: '設備修復', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'diesel_engine', count: 1 },
        materials: [{ itemId: 'generator_parts', count: 4 }, { itemId: 'scrap_metal', count: 8 }, { itemId: 'wood_plank', count: 2 }],
        desc: '組裝可驅動發電機或改裝報廢汽車的柴油發動機。'
    },
    {
        id: 'craft_vehicle_upgrade', name: '車輛改裝模組', category: '設備修復', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'vehicle_upgrade', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 3 }, { itemId: 'generator_parts', count: 1 }],
        desc: '製作可裝進車輛設備槽的通用改裝模組。'
    },
    {
        id: 'craft_vehicle_headlights', name: '車載探照燈組', category: '設備修復', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'vehicle_headlights', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 3 }, { itemId: 'generator_parts', count: 1 }],
        desc: '裝上車輛後照亮車頭前方。'
    },
    {
        id: 'craft_vehicle_turret', name: '簡易車載砲塔', category: '設備修復', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'vehicle_turret', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 6 }, { itemId: 'generator_parts', count: 2 }],
        desc: '需要汽車電瓶與步槍彈，可自動射擊近處殭屍。'
    },
    {
        id: 'craft_vehicle_ram', name: '加固撞擊前裝甲', category: '設備修復', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'vehicle_ram', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 6 }],
        desc: '加強車頭結構，以高速撞擊清除殭屍。'
    },
    {
        id: 'craft_power_wire', name: '電線束 x3', category: '基礎建設', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'power_wire', count: 3 },
        materials: [{ itemId: 'scrap_metal', count: 2 }, { itemId: 'generator_parts', count: 1 }],
        desc: '製作三段耐候電纜，連接發電機、電池與用電設備。'
    },
    {
        id: 'craft_battery', name: '蓄電池', category: '基礎建設', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'battery', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 4 }, { itemId: 'generator_parts', count: 2 }],
        desc: '製作可存放 90 秒備用電力的蓄電池，需接入電線充電。'
    },
    {
        id: 'craft_storage_box', name: '木製儲物箱', category: '基礎建設', reqWorkbench: 'workbench',
        outputItem: { itemId: 'storage_box', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 5 }, { itemId: 'scrap_metal', count: 1 }],
        desc: '製作可部署的儲物箱，用來存放多餘物資。'
    },
    {
        id: 'craft_bed_roll', name: '簡易行軍床', category: '基礎建設', reqWorkbench: 'workbench',
        outputItem: { itemId: 'bed_roll', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 3 }, { itemId: 'dry_weeds', count: 5 }],
        desc: '放置後可設定重生點，夜間使用可睡到清晨。'
    },
    {
        id: 'craft_workbench',
        name: '木工工作台',
        category: '基礎建設',
        reqWorkbench: false,
        outputItem: { itemId: 'workbench', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 4 }, { itemId: 'scrap_metal', count: 2 }],
        desc: '建造一座工作台（按B可部署），解鎖高階軍火合成！'
    },
    {
        id: 'craft_rope', name: '草繩', category: '基礎建設', reqWorkbench: false,
        outputItem: { itemId: 'rope', count: 1 },
        materials: [{ itemId: 'dry_weeds', count: 3 }],
        desc: '將乾枯雜草搓編成結實草繩。'
    },
    {
        id: 'craft_fire_starter', name: '草束引火物', category: '基礎建設', reqWorkbench: false,
        outputItem: { itemId: 'fire_starter', count: 1 },
        materials: [{ itemId: 'dry_weeds', count: 2 }, { itemId: 'wood_plank', count: 1 }],
        desc: '將乾雜草和木片綁成便於生火的引火束。'
    },
    {
        id: 'craft_torch', name: '火把', category: '工具', reqWorkbench: false,
        outputItem: { itemId: 'torch', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 2 }, { itemId: 'fire_starter', count: 1 }],
        desc: '手持時能照亮半徑 6 格。'
    },
    {
        id: 'craft_camp_lantern', name: '露營燈', category: '基礎建設', reqWorkbench: 'workbench',
        outputItem: { itemId: 'camp_lantern', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 3 }, { itemId: 'battery', count: 1 }],
        desc: '放置後照亮半徑 12 格。'
    },
    {
        id: 'craft_flashlight', name: '手電筒', category: '工具', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'flashlight', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 2 }, { itemId: 'battery', count: 1 }],
        desc: '手持時照亮鼠標指向的光束。'
    },
    {
        id: 'craft_fire_drill', name: '鑽木取火組', category: '工具', reqWorkbench: false,
        outputItem: { itemId: 'fire_drill', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 2 }, { itemId: 'rope', count: 1 }],
        desc: '自製鑽木取火工具；點火慢且耗費體力。'
    },
    {
        id: 'craft_flint', name: '打火石', category: '工具', reqWorkbench: false,
        outputItem: { itemId: 'flint', count: 1 },
        materials: [{ itemId: 'stone', count: 2 }],
        desc: '將石塊敲出銳利火石，快速生火。'
    },
    {
        id: 'craft_lighter', name: '簡易打火機', category: '工具', reqWorkbench: 'workbench',
        outputItem: { itemId: 'lighter', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 2 }, { itemId: 'generator_parts', count: 1 }],
        desc: '修復燃料點火器，點火最快且消耗體力最少。'
    },
    {
        id: 'craft_campfire', name: '營火材料組', category: '基礎建設', reqWorkbench: false,
        outputItem: { itemId: 'campfire', count: 1 },
        materials: [{ itemId: 'fire_starter', count: 1 }, { itemId: 'wood_plank', count: 2 }, { itemId: 'dry_weeds', count: 2 }],
        desc: '部署後可用引火工具點燃，提供照明與烹煮。'
    },
    {
        id: 'craft_iron_bucket', name: '鐵桶乾餾器', category: '設備修復', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'iron_bucket', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 5 }, { itemId: 'copper_wire', count: 1 }],
        desc: '製作密閉鐵桶，以木材乾餾木炭與木煤氣。'
    },
    {
        id: 'craft_gas_pipe', name: '木煤氣管線 x3', category: '設備修復', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'gas_pipe', count: 3 },
        materials: [{ itemId: 'scrap_metal', count: 3 }, { itemId: 'copper_wire', count: 2 }],
        desc: '接在乾餾器旁收集木煤氣。'
    },
    {
        id: 'craft_spear', name: '自製長矛', category: '工具', reqWorkbench: false,
        outputItem: { itemId: 'spear', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 2 }, { itemId: 'rope', count: 1 }, { itemId: 'scrap_metal', count: 1 }],
        desc: '蓄力後投擲，可狩獵野生動物。'
    },
    {
        id: 'craft_bow', name: '簡易弓', category: '工具', reqWorkbench: false,
        outputItem: { itemId: 'bow', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 2 }, { itemId: 'rope', count: 2 }],
        desc: '製作簡易弓。'
    },
    {
        id: 'craft_arrow', name: '簡易箭矢 x5', category: '工具', reqWorkbench: false,
        outputItem: { itemId: 'arrow', count: 5 },
        materials: [{ itemId: 'wood_plank', count: 1 }, { itemId: 'scrap_metal', count: 1 }],
        desc: '製作五支簡易箭矢。'
    },
    {
        id: 'craft_rabbit_trap', name: '野兔陷阱', category: '基礎建設', reqWorkbench: 'workbench',
        outputItem: { itemId: 'rabbit_trap', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 3 }, { itemId: 'rope', count: 1 }],
        desc: '放在野兔活動區域等待捕獲。'
    },
    {
        id: 'craft_generator_fan', name: '發電機風扇模組', category: '基礎建設', reqWorkbench: 'workbench',
        outputItem: { itemId: 'generator_fan', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 3 }, { itemId: 'scrap_metal', count: 2 }],
        desc: '獨立安裝到發電機轉軸上，不會隨主機自帶。'
    },
    {
        id: 'craft_waterwheel', name: '水車模組', category: '基礎建設', reqWorkbench: 'workbench',
        outputItem: { itemId: 'waterwheel', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 5 }, { itemId: 'rope', count: 2 }, { itemId: 'scrap_metal', count: 2 }],
        desc: '獨立安裝到發電機轉軸；發電機須靠近河流。'
    },
    {
        id: 'craft_metal_workbench',
        name: '金屬加工台',
        category: '基礎建設',
        reqWorkbench: 'workbench',
        outputItem: { itemId: 'metal_workbench', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 4 }, { itemId: 'scrap_metal', count: 6 }],
        desc: '【需木工工作台】製作可加工精密裝備的金屬工作台。'
    },

    // === 工作台高階製造 ===
    {
        id: 'craft_ammo_pistol',
        name: '9mm 子彈盒 (24發)',
        category: '軍火武器',
        reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'pistol_ammo', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 2 }],
        desc: '【需工作台】鍛造金屬彈頭，製造 9mm 警用子彈。'
    },
    {
        id: 'craft_ammo_shotgun',
        name: '散彈獵槍彈藥 (12發)',
        category: '軍火武器',
        reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'shotgun_ammo', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 3 }, { itemId: 'wood_plank', count: 1 }],
        desc: '【需工作台】壓鑄大口徑散彈鉛彈。'
    },
    {
        id: 'craft_ammo_rifle',
        name: '5.56mm 步槍彈匣 (30發)',
        category: '軍火武器',
        reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'rifle_ammo', count: 1 },
        materials: [{ itemId: 'scrap_metal', count: 4 }],
        desc: '【需工作台】精準切削 5.56mm 軍用步槍彈匣。'
    },
    {
        id: 'craft_medkit',
        name: '軍用戰術急救箱',
        category: '醫療求生',
        reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'medkit', count: 1 },
        materials: [{ itemId: 'bandage', count: 2 }, { itemId: 'water_bottle', count: 1 }, { itemId: 'scrap_metal', count: 1 }],
        desc: '【需工作台】綜合消毒淨水、止血鉗與手術線，合成頂級急救箱。'
    },
    {
        id: 'craft_crowbar',
        name: '物理學聖劍 (撬棍)',
        category: '近戰裝備',
        reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'crowbar_weapon', isWeapon: true, weaponKey: 'CROWBAR' },
        materials: [{ itemId: 'scrap_metal', count: 4 }, { itemId: 'wood_plank', count: 2 }],
        desc: '【需工作台】鍛造高強度六角鋼製撬棍。'
    },
    {
        id: 'craft_weapon_workbench', name: '廢土武器製作台', category: '基礎建設', reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'weapon_workbench', count: 1 },
        materials: [{ itemId: 'wood_plank', count: 5 }, { itemId: 'scrap_metal', count: 8 }, { itemId: 'generator_parts', count: 1 }],
        desc: '搭建可製造並改裝槍械與十字弓的專用工作台。'
    },
    {
        id: 'craft_wasteland_pistol', name: '廢土改裝手槍', category: '軍火武器', reqWorkbench: 'weapon_workbench',
        outputItem: { itemId: 'wasteland_pistol', isWeapon: true, weaponKey: 'PISTOL' },
        materials: [{ itemId: 'scrap_metal', count: 5 }, { itemId: 'generator_parts', count: 1 }],
        desc: '以廢料改裝的可靠 9mm 手槍。'
    },
    {
        id: 'craft_pipe_shotgun', name: '廢土短管霰彈槍', category: '軍火武器', reqWorkbench: 'weapon_workbench',
        outputItem: { itemId: 'pipe_shotgun', isWeapon: true, weaponKey: 'SHOTGUN' },
        materials: [{ itemId: 'scrap_metal', count: 7 }, { itemId: 'wood_plank', count: 3 }],
        desc: '粗獷短管泵動霰彈槍，近距離火力強。'
    },
    {
        id: 'craft_scrap_rifle', name: '廢土長槍', category: '軍火武器', reqWorkbench: 'weapon_workbench',
        outputItem: { itemId: 'scrap_rifle', isWeapon: true, weaponKey: 'RIFLE' },
        materials: [{ itemId: 'scrap_metal', count: 8 }, { itemId: 'generator_parts', count: 2 }, { itemId: 'wood_plank', count: 2 }],
        desc: '以回收零件拼裝的中長距離步槍。'
    },
    {
        id: 'craft_crossbow', name: '廢土十字弓', category: '軍火武器', reqWorkbench: 'weapon_workbench',
        outputItem: { itemId: 'crossbow', isWeapon: true, weaponKey: 'CROSSBOW' },
        materials: [{ itemId: 'wood_plank', count: 4 }, { itemId: 'rope', count: 2 }, { itemId: 'scrap_metal', count: 3 }],
        desc: '低噪音、高傷害的反曲十字弓，使用簡易箭矢。'
    },
    {
        id: 'craft_baseball_bat',
        name: '金屬加固棒球棒',
        category: '近戰裝備',
        reqWorkbench: 'metal_workbench',
        outputItem: { itemId: 'bat_weapon', isWeapon: true, weaponKey: 'BASEBALL_BAT' },
        materials: [{ itemId: 'wood_plank', count: 3 }, { itemId: 'scrap_metal', count: 2 }],
        desc: '【需工作台】在木棒鑲嵌金屬釘甲，極致擊退力道。'
    }
]);
const CRAFTING_CATEGORIES = Object.freeze(['全部', '武器', '工具', '食物', '農業', '醫療', '建築']);
function getCraftingCategory(recipe) {
    if (recipe.category === '軍火武器' || recipe.category === '近戰裝備') return '武器';
    if (recipe.category === '食物料理') return '食物';
    if (recipe.category === '工具' || recipe.category === '設備修復') return '工具';
    if (recipe.category === '種田農業') return '農業';
    if (recipe.category === '醫療求生') return '醫療';
    if (recipe.category === '基礎建設') return '建築';
    return '其他';
}


// --- File: js\world\IsoEngine.js ---
/**
 * js/world/IsoEngine.js
 * 2.5D 等角透視轉換數學、座標對映與立體幾何繪製引擎
 */
class IsoEngine {
    /**
     * 世界連續座標 (wx, wy, wz) 轉換為螢幕像素座標 (sx, sy)
     * @param {number} wx 
     * @param {number} wy 
     * @param {number} [wz=0] 
     * @param {{x: number, y: number}} camera 
     * @returns {{x: number, y: number}}
     */
    static worldToScreen(wx, wy, wz = 0, camera = { x: 0, y: 0 }) {
        const halfW = ISO_CONFIG.TILE_WIDTH / 2;
        const halfH = ISO_CONFIG.TILE_HEIGHT / 2;
        const sx = (wx - wy) * halfW - camera.x;
        const sy = (wx + wy) * halfH - (wz * ISO_CONFIG.WALL_HEIGHT) - camera.y;
        return { x: sx, y: sy };
    }

    /**
     * 螢幕像素座標 (sx, sy) 逆向投影至世界地面座標 (wx, wy)
     * @param {number} sx 
     * @param {number} sy 
     * @param {{x: number, y: number}} camera 
     * @param {number} [wz=0] 
     * @returns {{wx: number, wy: number}}
     */
    static screenToWorld(sx, sy, camera = { x: 0, y: 0 }, wz = 0) {
        const halfW = ISO_CONFIG.TILE_WIDTH / 2;
        const halfH = ISO_CONFIG.TILE_HEIGHT / 2;
        const adjX = sx + camera.x;
        const adjY = sy + camera.y + (wz * ISO_CONFIG.WALL_HEIGHT);

        const wx = (adjX / halfW + adjY / halfH) / 2;
        const wy = (adjY / halfH - adjX / halfW) / 2;
        return { wx, wy };
    }

    /**
     * 取得 2.5D 深度鍵值（用於所有實體、牆壁、障礙物之 Y-Sorting 排序）
     * @param {number} wx 
     * @param {number} wy 
     * @param {number} [offset=0] 
     * @returns {number}
     */
    static getDepth(wx, wy, offset = 0) {
        return wx + wy + offset;
    }

    /**
     * 檢查螢幕座標是否處於可視範圍內（視錐剔除 Frustum Culling）
     * @param {number} sx 
     * @param {number} sy 
     * @param {number} margin 
     * @param {number} canvasW 
     * @param {number} canvasH 
     * @returns {boolean}
     */
    static isVisible(sx, sy, margin, canvasW, canvasH) {
        return sx >= -margin && sx <= canvasW + margin && sy >= -margin && sy <= canvasH + margin;
    }

    /**
     * 繪製地面 2.5D 等角菱形瓦片
     * @param {CanvasRenderingContext2D} ctx 
     * @param {number} sx 
     * @param {number} sy 
     * @param {string} fillColor 
     * @param {string|null} [strokeColor=null] 
     */
    static drawTile(ctx, sx, sy, fillColor, strokeColor = null) {
        const hw = ISO_CONFIG.TILE_WIDTH / 2;
        const hh = ISO_CONFIG.TILE_HEIGHT / 2;

        ctx.beginPath();
        ctx.moveTo(sx, sy - hh);
        ctx.lineTo(sx + hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx - hw, sy);
        ctx.closePath();

        ctx.fillStyle = fillColor;
        ctx.fill();

        if (strokeColor) {
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }

    /**
     * 繪製 2.5D 立體建築磚塊/牆面柱體 (頂面 + 左側面 + 右側面)
     * @param {CanvasRenderingContext2D} ctx 
     * @param {number} sx 
     * @param {number} sy 
     * @param {number} wallH 牆面拉伸高度
     * @param {string} topColor 
     * @param {string} leftColor 
     * @param {string} rightColor 
     */
    static drawIsoBlock(ctx, sx, sy, wallH, topColor, leftColor, rightColor) {
        const hw = ISO_CONFIG.TILE_WIDTH / 2;
        const hh = ISO_CONFIG.TILE_HEIGHT / 2;

        // 1. 左側垂直牆面
        ctx.beginPath();
        ctx.moveTo(sx - hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx, sy + hh - wallH);
        ctx.lineTo(sx - hw, sy - wallH);
        ctx.closePath();
        ctx.fillStyle = leftColor;
        ctx.fill();

        // 2. 右側垂直牆面
        ctx.beginPath();
        ctx.moveTo(sx, sy + hh);
        ctx.lineTo(sx + hw, sy);
        ctx.lineTo(sx + hw, sy - wallH);
        ctx.lineTo(sx, sy + hh - wallH);
        ctx.closePath();
        ctx.fillStyle = rightColor;
        ctx.fill();

        // 3. 頂部天花板水平菱形面
        ctx.beginPath();
        ctx.moveTo(sx, sy - hh - wallH);
        ctx.lineTo(sx + hw, sy - wallH);
        ctx.lineTo(sx, sy + hh - wallH);
        ctx.lineTo(sx - hw, sy - wallH);
        ctx.closePath();
        ctx.fillStyle = topColor;
        ctx.fill();
    }
}


// --- File: js\world\VoxelRenderer.js ---



// Every map tile has an explicit 3D ground color. Missing types used to fall
// through to one muddy brown, which made the floor look like it had vanished.
const PALETTE={
 0:'#30343a',1:'#9da4a8',2:'#536044',3:'#3e7181',4:'#54877b',5:'#737b83',6:'#4b4e52',7:'#a18361',8:'#545d66',9:'#858b91',
 10:'#77756f',11:'#c4a56c',12:'#4d7841',13:'#a47a4a',14:'#806348',15:'#76573b',16:'#685f50',17:'#3e6845',18:'#256b8c',19:'#a28a60',20:'#9a7045',
 21:'#355d34',22:'#777d80',23:'#67934b',24:'#59616a',25:'#69614e',26:'#32789a',27:'#286b91',28:'#858f95',29:'#c4a569',30:'#d9e6ee',31:'#c9a96b',32:'#548451',
 33:'#98643a',34:'#a18b61',35:'#87919b',36:'#8b6543',37:'#a7adb1',38:'#79512d',39:'#a87545',40:'#825431'
};
function rgb(h,k=1){const n=parseInt(h.slice(1),16);return [((n>>16)&255)/255*k,((n>>8)&255)/255*k,(n&255)/255*k];}
class VoxelRenderer{
 constructor(canvas){this.canvas=canvas;this.available=false;if(!canvas)return;const gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'})||canvas.getContext('experimental-webgl');if(!gl)return;this.gl=gl;const vs='attribute vec2 p;attribute vec3 c;uniform vec2 s;varying vec3 v;void main(){vec2 q=p/s*2.0-1.0;gl_Position=vec4(q.x,-q.y,0.0,1.0);v=c;}';const fs='precision mediump float;varying vec3 v;void main(){gl_FragColor=vec4(v,1.0);}';const sh=(t,x)=>{const a=gl.createShader(t);gl.shaderSource(a,x);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a));return a;};try{this.program=gl.createProgram();gl.attachShader(this.program,sh(gl.VERTEX_SHADER,vs));gl.attachShader(this.program,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(this.program);if(!gl.getProgramParameter(this.program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(this.program));this.buffer=gl.createBuffer();this.p=gl.getAttribLocation(this.program,'p');this.c=gl.getAttribLocation(this.program,'c');this.s=gl.getUniformLocation(this.program,'s');this.available=true;}catch(e){console.warn('3D 方塊畫面無法啟動，使用原畫面。',e);}}
 render(map,camera,player,w,h){if(!this.available)return;const g=this.gl;if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;}g.viewport(0,0,w,h);g.clearColor(.035,.05,.07,1);g.clear(g.COLOR_BUFFER_BIT);g.useProgram(this.program);g.uniform2f(this.s,w,h);const c=[[0,0],[w,0],[0,h],[w,h]].map(v=>IsoEngine.screenToWorld(v[0],v[1],camera,player?.z||0)),x0=Math.max(0,Math.floor(Math.min(...c.map(v=>v.wx))-2)),x1=Math.min(map.cols-1,Math.ceil(Math.max(...c.map(v=>v.wx))+2)),y0=Math.max(0,Math.floor(Math.min(...c.map(v=>v.wy))-2)),y1=Math.min(map.rows-1,Math.ceil(Math.max(...c.map(v=>v.wy))+2)),hw=ISO_CONFIG.TILE_WIDTH/2,hh=ISO_CONFIG.TILE_HEIGHT/2,th=Math.max(3,hh*.4),d=[];const v=(x,y,z)=>d.push(x,y,z[0],z[1],z[2]),q=(a,z)=>{for(const i of [0,1,2,0,2,3])v(a[i][0],a[i][1],z);};for(let sum=x0+y0;sum<=x1+y1;sum++)for(let x=Math.max(x0,sum-y1);x<=Math.min(x1,sum-y0);x++){const y=sum-x,t=map.grid[x]?.[y];if(t===undefined||t===TILE_TYPES.WALL)continue;if(player&&!map.isVisibleToPlayer(x,y,player.x,player.y,player.floorLevel||0))continue;const z=player?.floorLevel>0?map.getFloorLevelAt(x,y,player):0,p=IsoEngine.worldToScreen(x,y,z,camera),tileColor=PALETTE[t]||'#403d38';if(p.x+hw<0||p.x-hw>w||p.y+hh<0||p.y-hh>h)continue;const base=rgb(tileColor),a=[[p.x,p.y-hh],[p.x+hw,p.y],[p.x,p.y+hh],[p.x-hw,p.y]],b=a.map(v=>[v[0],v[1]+th]);q(a,base);q([a[3],a[2],b[2],b[3]],rgb(tileColor,.5));q([a[2],a[1],b[1],b[2]],rgb(tileColor,.68));}g.bindBuffer(g.ARRAY_BUFFER,this.buffer);g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.DYNAMIC_DRAW);g.enableVertexAttribArray(this.p);g.vertexAttribPointer(this.p,2,g.FLOAT,false,20,0);g.enableVertexAttribArray(this.c);g.vertexAttribPointer(this.c,3,g.FLOAT,false,20,8);g.drawArrays(g.TRIANGLES,0,d.length/5);}
 renderGrid(ctx,map,camera,player,w,h){
   if(!this.available)return;
   const c=[[0,0],[w,0],[0,h],[w,h]].map(v=>IsoEngine.screenToWorld(v[0],v[1],camera,player?.z||0));
   const x0=Math.max(0,Math.floor(Math.min(...c.map(v=>v.wx))-2)),x1=Math.min(map.cols-1,Math.ceil(Math.max(...c.map(v=>v.wx))+2));
   const y0=Math.max(0,Math.floor(Math.min(...c.map(v=>v.wy))-2)),y1=Math.min(map.rows-1,Math.ceil(Math.max(...c.map(v=>v.wy))+2));
   const hw=ISO_CONFIG.TILE_WIDTH/2,hh=ISO_CONFIG.TILE_HEIGHT/2;
   ctx.save();ctx.lineWidth=1;
   for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){
     if(map.grid[x]?.[y]===undefined||map.grid[x][y]===TILE_TYPES.WALL)continue;
     if(player&&!map.isVisibleToPlayer(x,y,player.x,player.y,player.floorLevel||0))continue;
     const z=player?.floorLevel>0?map.getFloorLevelAt(x,y,player):0,p=IsoEngine.worldToScreen(x,y,z,camera);
     if(p.x+hw<0||p.x-hw>w||p.y+hh<0||p.y-hh>h)continue;
     const tile=map.grid[x][y];
     // Pixel-art floor seams improve contrast and make each floor tile legible.
     ctx.strokeStyle=tile===TILE_TYPES.ROAD?'rgba(238,232,211,0.24)':
       [TILE_TYPES.CONCRETE,TILE_TYPES.SIDEWALK,TILE_TYPES.STORE_FLOOR,TILE_TYPES.CLINIC_FLOOR,TILE_TYPES.PLAZA_PAVER,TILE_TYPES.RESIDENTIAL_FLOOR,TILE_TYPES.SUBURB_FLOOR,TILE_TYPES.WORKSHOP_FLOOR,TILE_TYPES.POLICE_FLOOR,TILE_TYPES.MILITARY_FLOOR].includes(tile)
         ? 'rgba(20,27,34,0.40)' : 'rgba(8,16,13,0.20)';
     ctx.beginPath();ctx.moveTo(p.x,p.y-hh);ctx.lineTo(p.x+hw,p.y);ctx.lineTo(p.x,p.y+hh);ctx.lineTo(p.x-hw,p.y);ctx.closePath();ctx.stroke();
     if([TILE_TYPES.CONCRETE,TILE_TYPES.SIDEWALK,TILE_TYPES.PLAZA_PAVER].includes(tile)){
       ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fillRect(Math.round(p.x-2),Math.round(p.y-1),3,2);
     } else if([TILE_TYPES.RESIDENTIAL_FLOOR,TILE_TYPES.SUBURB_FLOOR].includes(tile)){
       ctx.strokeStyle='rgba(45,27,14,0.28)';ctx.beginPath();ctx.moveTo(p.x-5,p.y-2);ctx.lineTo(p.x+4,p.y+2);ctx.stroke();
     } else if(tile===TILE_TYPES.ROAD && (x+y)%7===0){
       ctx.fillStyle='rgba(245,240,220,0.38)';ctx.fillRect(Math.round(p.x-2),Math.round(p.y),4,2);
     }
   }
   ctx.restore();
 }
 setVisible(on){if(this.canvas)this.canvas.style.display=on&&this.available?'block':'none';}
}


// --- File: js\world\PixelArt.js ---
/** Small crisp pixel sprites for player placed survival props. */
class PixelArt {
    static drawPlaced(ctx, prop, x, y) {
        const p = 3;
        const px = (gx, gy, w, h, color) => {
            ctx.fillStyle = color;
            ctx.fillRect(Math.round(x + gx * p), Math.round(y + gy * p), w * p, h * p);
        };
        const platform = (top, left, right) => {
            ctx.fillStyle = left;
            ctx.beginPath(); ctx.moveTo(x - 18, y - 2); ctx.lineTo(x, y + 7); ctx.lineTo(x, y + 14); ctx.lineTo(x - 18, y + 5); ctx.closePath(); ctx.fill();
            ctx.fillStyle = right;
            ctx.beginPath(); ctx.moveTo(x, y + 7); ctx.lineTo(x + 18, y - 2); ctx.lineTo(x + 18, y + 5); ctx.lineTo(x, y + 14); ctx.closePath(); ctx.fill();
            ctx.fillStyle = top;
            ctx.beginPath(); ctx.moveTo(x - 18, y - 2); ctx.lineTo(x, y - 11); ctx.lineTo(x + 18, y - 2); ctx.lineTo(x, y + 7); ctx.closePath(); ctx.fill();
        };
        const prism = (cx, topY, w, d, h, top, front, side) => {
            const left=[cx-w/2,topY], rear=[cx,topY-d/2], right=[cx+w/2,topY], frontTop=[cx,topY+d/2];
            ctx.fillStyle=front;ctx.strokeStyle='#17212b';ctx.lineWidth=1;
            ctx.beginPath();ctx.moveTo(...left);ctx.lineTo(...frontTop);ctx.lineTo(frontTop[0],frontTop[1]+h);ctx.lineTo(left[0],left[1]+h);ctx.closePath();ctx.fill();ctx.stroke();
            ctx.fillStyle=side;ctx.beginPath();ctx.moveTo(...frontTop);ctx.lineTo(...right);ctx.lineTo(right[0],right[1]+h);ctx.lineTo(frontTop[0],frontTop[1]+h);ctx.closePath();ctx.fill();ctx.stroke();
            ctx.fillStyle=top;ctx.beginPath();ctx.moveTo(...left);ctx.lineTo(...rear);ctx.lineTo(...right);ctx.lineTo(...frontTop);ctx.closePath();ctx.fill();ctx.stroke();
        };
        const type = prop.type;
        if (type === 'power_wire' || type === 'gas_pipe') return false;
        ctx.save();
        // Scale each object itself and ground its shadow instead of adding a floating slab.
        ctx.translate(x, y); ctx.scale(0.88, 0.88); ctx.translate(-x, -y);
        ctx.fillStyle = 'rgba(0,0,0,.34)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 15, 5, 0, 0, Math.PI * 2); ctx.fill();
        if (type === 'campfire') {
            platform('#4f3928', '#382619', '#251a14');
            for (const [ox, oy] of [[-9,-4],[-6,-8],[6,-8],[9,-4]]) {
                ctx.fillStyle = '#596269'; ctx.beginPath(); ctx.ellipse(x + ox, y + oy, 4, 3, -.2, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#a2acab'; ctx.fillRect(x + ox - 1, y + oy - 2, 2, 1);
            }
            px(-6, -4, 5, 2, '#9a6235'); px(1, -5, 5, 2, '#704326');
            px(-3, -8, 2, 4, prop.isLit ? '#ff6b20' : '#52616a');
            if (prop.isLit) { px(-2, -11, 2, 3, '#ffd166'); px(1, -9, 2, 2, '#e84a16'); }
        } else if (type === 'workbench' || type === 'metal_workbench' || type === 'weapon_workbench') {
            const metal = type !== 'workbench';
            const top = type === 'weapon_workbench' ? '#85513d' : metal ? '#aeb9bd' : '#d39a5c';
            prism(x, y - 13, 31, 17, 5, top, metal ? '#536168' : '#754628', metal ? '#39454b' : '#4b2d1c');
            // Four separated legs leave a readable air gap beneath the slab.
            px(-13, -8, 3, 12, metal ? '#64737b' : '#75472a'); px(10, -8, 3, 12, metal ? '#56656b' : '#5c3822');
            px(-11, -11, 2, 5, metal ? '#8c999e' : '#9b6135'); px(9, -11, 2, 5, metal ? '#78868b' : '#704326');
            px(-11, 1, 21, 2, metal ? '#9ba9ad' : '#b7804e');
            px(-6, -16, 4, 2, '#d8e0e4'); px(4, -16, 3, 2, '#cf4940');
            px(-13, -10, 3, 3, '#263039'); px(10, -10, 3, 3, '#263039');
            ctx.fillStyle = '#d6dde0'; ctx.beginPath(); ctx.arc(x - 8, y - 17, 1.2, 0, Math.PI * 2); ctx.arc(x + 8, y - 17, 1.2, 0, Math.PI * 2); ctx.fill();
            if (type === 'workbench') {
                px(-2, -15, 2, 3, '#49301d'); px(2, -15, 2, 3, '#49301d');
                px(-5, -11, 3, 2, '#d4b077'); px(4, -11, 3, 2, '#8f5128');
            } else if (type === 'metal_workbench') {
                // Raised steel vise and clamped stock make this silhouette distinct.
                prism(x + 9, y - 19, 8, 6, 4, '#c1cbce', '#607078', '#3a474d');
                px(7, -22, 2, 5, '#e2e8ea'); px(12, -22, 2, 5, '#e2e8ea'); px(9, -25, 3, 4, '#ad5650');
                px(-7, -11, 4, 2, '#e1b94f'); px(-2, -11, 4, 2, '#87969d');
            } else {
                // Weapon bench pegboard and recognizable long-gun profile.
                prism(x - 8, y - 25, 16, 7, 12, '#9a5a40', '#5f382d', '#432a27');
                px(-15, -15, 2, 8, '#54342a'); px(-3, -15, 2, 8, '#432a27');
                px(-15, -27, 14, 2, '#30343a'); px(-10, -29, 8, 2, '#c2c8cc');
                px(-15, -23, 3, 4, '#d3a45c'); px(-4, -23, 3, 4, '#d3a45c');
            }
        } else if (type === 'storage_box') {
            prism(x, y - 14, 27, 16, 13, '#b77a43', '#75421e', '#512b18');
            px(-11, -2, 4, 5, '#512b18'); px(7, -2, 4, 5, '#512b18');
            ctx.strokeStyle='#d99a52';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-10,y-17);ctx.lineTo(x,y-12);ctx.lineTo(x+10,y-17);ctx.stroke();
            px(-2, -13, 4, 6, '#e6b842'); px(-10, -17, 2, 4, '#d08b47'); px(8, -17, 2, 4, '#d08b47');
        } else if (type === 'battery') {
            prism(x, y - 24, 19, 14, 21, '#62a866', '#367447', '#245438');
            px(-7, -4, 3, 6, '#233f31'); px(4, -4, 3, 6, '#233f31');
            px(-5, -24, 10, 7, '#56a15b'); px(-3, -28, 4, 4, '#e8e4b7'); px(-2, -16, 4, 3, '#f0df78');
            px(-5, -7, 10, 2, '#c5db70');
            px(-7, -20, 3, 4, '#273b34'); px(4, -20, 3, 4, '#273b34'); px(-6, -19, 2, 2, '#b8d4ac');
            ctx.fillStyle = '#b6c5bd'; ctx.fillRect(x - 7, y - 31, 5, 3); ctx.fillRect(x + 2, y - 31, 5, 3);
            px(-8, -15, 2, 8, '#8cc57c'); px(-4, -15, 2, 5, '#b3d88e');
            px(-7, -32, 4, 2, '#d84d49'); px(3, -32, 4, 2, '#d9dfe1');
        } else if (type === 'wind_generator') {
            prism(x, y - 13, 19, 14, 9, '#9da9ad', '#65747b', '#46545a');
            px(-8, -3, 5, 5, '#303a3e'); px(3, -3, 5, 5, '#303a3e');
            px(-3, -20, 6, 10, '#9aa7ad'); px(-2, -31, 4, 12, '#d9e1e4');
            px(-3, -34, 6, 4, '#56666d'); px(-3, -36, 6, 4, '#f1c75b');
            px(-7, -6, 3, 5, '#38454a'); px(4, -6, 3, 5, '#38454a');
            ctx.fillStyle = '#d6e0e5';
            ctx.beginPath(); ctx.moveTo(x - 3, y - 34); ctx.lineTo(x - 22, y - 40); ctx.lineTo(x - 20, y - 44); ctx.lineTo(x - 2, y - 37); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(x + 3, y - 34); ctx.lineTo(x + 21, y - 40); ctx.lineTo(x + 19, y - 44); ctx.lineTo(x + 2, y - 37); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(x, y - 36); ctx.lineTo(x - 4, y - 18); ctx.lineTo(x, y - 18); ctx.lineTo(x + 2, y - 35); ctx.closePath(); ctx.fill();
        } else if (type === 'diesel_engine') {
            prism(x, y - 17, 28, 17, 15, '#899598', '#5f6d72', '#354148');
            px(-12, -2, 24, 4, '#252d31'); px(-9, 1, 4, 3, '#11191d'); px(6, 1, 4, 3, '#11191d');
            px(-8, -24, 13, 5, '#a2abad'); px(-10, -14, 5, 4, '#252e32'); px(2, -14, 7, 4, '#2b3438');
            px(8, -24, 3, 7, '#b87935'); px(-3, -25, 4, 4, prop.running ? '#ffd166' : '#859096');
            ctx.strokeStyle = '#c2cbcd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x - 5, y - 17, 5, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#11191d'; ctx.beginPath(); ctx.arc(x - 5, y - 17, 2, 0, Math.PI * 2); ctx.fill();
        } else if (type === 'wood_retort') {
            prism(x, y - 30, 19, 16, 25, '#b1b7b2', '#77858a', '#4b595f');
            px(-7, -5, 4, 5, '#293338'); px(3, -5, 4, 5, '#293338');
            ctx.fillStyle='#aab2ae';ctx.strokeStyle='#303a3e';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y-30,9,4,0,0,Math.PI*2);ctx.fill();ctx.stroke();
            ctx.strokeStyle='#d0d5d1';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y-25,9,3,0,0,Math.PI*2);ctx.ellipse(x,y-13,9,3,0,0,Math.PI*2);ctx.stroke();
            px(-5, -26, 10, 11, '#9da9aa'); px(-3, -23, 6, 2, '#333e42'); px(-7, -5, 14, 2, '#313a3d');
            px(8, -20, 5, 3, prop.gasPipeConnected ? '#54c9ec' : '#57666a');
            if (prop.isHeated) { px(-5, -4, 10, 2, '#f47c30'); px(-2, -7, 4, 3, '#ffd166'); }
        } else if (type === 'camp_lantern') {
            prism(x, y - 24, 15, 11, 13, '#809092', '#435158', '#2c393d');
            px(-8, -11, 3, 12, '#30393d'); px(5, -11, 3, 12, '#252c30');
            px(-4, -21, 8, 8, '#ffd166'); px(-1, -29, 2, 5, '#a8b0ac'); px(-5, -26, 10, 2, '#b9c3c0');
            ctx.strokeStyle='#9aa7a9';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-6,y-27);ctx.quadraticCurveTo(x,y-37,x+6,y-27);ctx.stroke();
            ctx.strokeStyle='#263238';ctx.lineWidth=1;ctx.strokeRect(x-6,y-22,12,10);ctx.beginPath();ctx.moveTo(x,y-22);ctx.lineTo(x,y-12);ctx.moveTo(x-6,y-17);ctx.lineTo(x+6,y-17);ctx.stroke();
        } else if (type === 'bed') {
            // Folding cot: tubular frame, four legs, deep mattress and pillow.
            px(-14, -18, 2, 20, '#aab6b8'); px(12, -18, 2, 20, '#7b898c');
            px(-13, -16, 26, 3, '#59656a'); px(-13, -4, 26, 3, '#38444a');
            px(-14, 1, 3, 7, '#c1c9c7'); px(11, 1, 3, 7, '#899799');
            prism(x, y - 19, 27, 16, 6, '#e2ddcb', '#a85950', '#713934');
            px(-10, -18, 10, 4, '#f1e7ce');
            px(-1, -11, 9, 2, '#c97569'); px(3, -7, 8, 2, '#c97569');
            px(-17, -17, 2, 7, '#d6dedb'); px(15, -17, 2, 7, '#a5b1af');
        } else if (type === 'rabbit_trap') {
            platform('#78532e', '#51351f', '#382519');
            px(-11, -6, 22, 2, '#a58a63'); px(-9, -10, 2, 6, '#d2c3a0'); px(7, -10, 2, 6, '#d2c3a0');
            px(-3, -8, 6, 2, prop.caught ? '#a73b36' : '#c2a878');
        } else if (type === 'barricade') {
            platform('#77502e', '#4b301d', '#342216');
            px(-12, -16, 3, 16, '#86532e'); px(9, -16, 3, 16, '#704426');
            px(-9, -15, 3, 13, '#a66a36'); px(6, -15, 3, 13, '#955a31');
            px(-10, -11, 20, 2, '#c1b298'); px(-10, -5, 20, 2, '#c1b298');
        } else { ctx.restore(); return false; }
        ctx.restore();
        return true;
    }
}


// --- File: js\world\Container.js ---
/**
 * js/world/Container.js
 * 可搜刮物資容器與農作物採收實體
 * 支援都市軍械箱/貨架、郊區冰箱/車輛、荒野古井與農田作物採收點
 */
class Container {
    constructor({ id, x, y, type = 'crate', name = '補給物資箱', searchTime = 1.6, lootPool = [], locked = false, unlockTime = 2.4 }) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.type = type;
        this.name = name;
        this.searchTime = searchTime;
        this.searchProgress = 0;
        this.isLooted = false;
        this.lootPool = lootPool; // 預設可能獲得的掉落表
        this.items = null;        // 搜刮開啟後的物品陣列 [{ item: itemDef, count }]
        this.maxStorageItems = type === 'storage_box' ? 24 : null;
        this.locked = locked;
        this.startsLocked = locked;
        this.unlockTime = unlockTime;

        this.radius = 0.55;
        this.isoDepth = IsoEngine.getDepth(this.x, this.y, 0.1);
    }

    /**
     * 重設容器狀態
     */
    reset() {
        this.searchProgress = 0;
        this.isLooted = false;
        this.items = null;
        this.locked = this.startsLocked;
    }

    /**
     * 確保容器已產生掉落物
     */
    ensureLootGenerated() {
        if (this.items === null) {
            this.items = this.generateLoot();
            if (this.items.length === 0 && this.type !== 'storage_box') {
                this.isLooted = true;
            }
        }
    }

    /**
     * 進行搜刮推進
     * @param {number} dt 
     * @returns {{completed: boolean, container: Container}|null}
     */
    advanceSearch(dt) {
        if (this.isLooted) return null;

        // 若之前已經搜刮過但還有物品，直接完成
        if (this.searchProgress >= 1.0) {
            this.ensureLootGenerated();
            return { completed: true, container: this };
        }

        this.searchProgress += dt / this.searchTime;
        if (this.searchProgress >= 1.0) {
            this.searchProgress = 1.0;
            this.ensureLootGenerated();
            return { completed: true, container: this };
        }
        return null;
    }

    /**
     * 取消搜刮時若未完成則重設進度條
     */
    cancelSearch() {
        if (this.searchProgress < 1.0) {
            this.searchProgress = 0;
        }
    }

    /**
     * 根據掉落表動態隨機生成獲取物資
     * @returns {Array<{item: object, count: number}>}
     */
    generateLoot() {
        const results = [];
        for (const entry of this.lootPool) {
            if (Math.random() <= (entry.chance || 1.0)) {
                const itemDef = ITEMS[entry.itemId];
                if (itemDef) {
                    const count = Math.floor(entry.minCount + Math.random() * (entry.maxCount - entry.minCount + 1));
                    if (count > 0) {
                        results.push({ item: itemDef, count });
                    }
                }
            }
        }
        return results;
    }

    /**
     * 繪製 2.5D 立體外觀
     * @param {CanvasRenderingContext2D} ctx 
     * @param {{x: number, y: number}} camera 
     * @param {boolean} isPlayerNearby 
     */
    render(ctx, camera, isPlayerNearby = false, z = 0) {
        if (this.type === 'ground_loot' && this.isLooted) return;
        const { x: sx, y: sy } = IsoEngine.worldToScreen(this.x, this.y, z, camera);

        if (!IsoEngine.isVisible(sx, sy, 80, ctx.canvas.width, ctx.canvas.height)) {
            return;
        }

        ctx.save();

        if (this.type === 'ground_loot') {
            ctx.globalAlpha = this.isLooted ? 0.25 : 1;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
            ctx.beginPath(); ctx.ellipse(sx, sy, 9, 4, 0, 0, Math.PI * 2); ctx.fill();
            if (this.isCarcass) {
                const carcassIcon = { rabbit: '🐇', deer: '🦌', goat: '🐐', bear: '🐻', fox: '🦊', boar: '🐗', lizard: '🦎' }[this.carcassSpecies] || '🦴';
                ctx.fillStyle = 'rgba(127,29,29,0.65)'; ctx.beginPath(); ctx.ellipse(sx, sy - 3, 13, 6, -0.15, 0, Math.PI * 2); ctx.fill();
                ctx.font = this.carcassSpecies === 'bear' ? '24px sans-serif' : '20px sans-serif'; ctx.textAlign = 'center';
                ctx.fillText(carcassIcon, sx, sy - 4);
            } else {
                const itemId = this.lootPool[0]?.itemId;
                // Loose supplies sit directly on the ground; the item sprite
                // itself is the pickup cue, with no colored marker tile.
                ctx.fillStyle = 'rgba(0,0,0,.30)';
                ctx.beginPath(); ctx.ellipse(sx, sy - 1, 8, 3, 0, 0, Math.PI * 2); ctx.fill();
                ArtRenderer.renderItem(ctx, ITEMS[itemId], sx, sy - 8, 22);
            }
        } else if (this.type === 'storage_box') {
            PixelArt.drawPlaced(ctx, { type: 'storage_box' }, sx, sy);
            ctx.restore();
            return;
        } else if (this.type === 'nightstand' || this.type === 'apartment_cabinet') {
            const height = this.type === 'nightstand' ? 12 : 20;
            const front = this.isLooted ? '#4b3326' : (isPlayerNearby ? '#9a5b2e' : '#754321');
            IsoEngine.drawIsoBlock(ctx, sx, sy, height, '#a56b3e', front, '#542f1c');
            ctx.fillStyle = '#d6b27d';
            ctx.fillRect(sx - 6, sy - height + 5, 12, 2);
            ctx.fillStyle = '#e7c98c';
            ctx.fillRect(sx - 1, sy - height / 2, 3, 3);
        } else if (this.type === 'crate') {
            // 木質彈藥補給箱
            const boxH = 20;
            const topColor = this.isLooted ? '#524336' : (isPlayerNearby ? '#b45309' : '#854d0e');
            const leftColor = this.isLooted ? '#3b2f25' : '#713f12';
            const rightColor = this.isLooted ? '#292019' : '#542e0c';
            IsoEngine.drawIsoBlock(ctx, sx, sy, boxH, topColor, leftColor, rightColor);

            ctx.fillStyle = this.isLooted ? '#241a12' : '#fef08a';
            ctx.fillRect(sx - 4, sy - boxH - 2, 8, 4);
            ctx.strokeStyle = 'rgba(235,190,117,.72)'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(sx - 13, sy - 15); ctx.lineTo(sx + 13, sy - 15);
            ctx.moveTo(sx, sy - 19); ctx.lineTo(sx, sy - 1); ctx.stroke();
            ctx.fillStyle = '#d9a45d'; ctx.fillRect(sx - 10, sy - 16, 3, 2); ctx.fillRect(sx + 7, sy - 16, 3, 2);

        } else if (this.type === 'cargo_container') {
            const closedColor = this.locked ? '#8d492b' : (this.isLooted ? '#46545d' : '#16809a');
            const left = this.isLooted ? '#29343b' : '#176578', right = '#102e3d';
            IsoEngine.drawIsoBlock(ctx, sx, sy, 36, closedColor, left, right);
            ctx.strokeStyle = '#a8c5c9'; ctx.lineWidth = 1.4;
            for (const dx of [-12, -6, 0, 6, 12]) {
                ctx.beginPath(); ctx.moveTo(sx + dx, sy - 32); ctx.lineTo(sx + dx, sy - 5); ctx.stroke();
            }
            ctx.strokeStyle = '#c3d1d1'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx - 14, sy - 28); ctx.lineTo(sx + 14, sy - 28); ctx.moveTo(sx - 14, sy - 17); ctx.lineTo(sx + 14, sy - 17); ctx.stroke();
            ctx.fillStyle = this.locked ? '#f5bc48' : '#cbd5e1';
            ctx.fillRect(sx - 3, sy - 25, 6, 8); ctx.fillRect(sx - 14, sy - 34, 3, 30); ctx.fillRect(sx + 11, sy - 34, 3, 30);
            ctx.fillStyle = '#f1d48a'; ctx.fillRect(sx - 16, sy - 35, 5, 3); ctx.fillRect(sx + 11, sy - 35, 5, 3);
            if (this.locked) {
                ctx.fillStyle = '#fef3c7'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🔒', sx, sy - 39);
            }

        } else if (this.type === 'shelf') {
            // 便利商店金屬貨架
            const shelfH = 33;
            IsoEngine.drawIsoBlock(ctx, sx, sy, shelfH, '#71838a', '#475960', '#2c3b42');
            ctx.fillStyle = '#29363b'; ctx.fillRect(sx - 12, sy - shelfH + 2, 24, 3);
            ctx.fillRect(sx - 12, sy - shelfH + 14, 24, 3); ctx.fillRect(sx - 12, sy - shelfH + 26, 24, 3);
            ctx.fillStyle = '#829196'; ctx.fillRect(sx - 10, sy - shelfH + 5, 2, 26); ctx.fillRect(sx + 8, sy - shelfH + 5, 2, 26);
            if (!this.isLooted) {
                const goods = [[-8,-25,'#ef4444'],[-2,-24,'#d9aa55'],[5,-25,'#50a6c0'],[-6,-14,'#74a65a'],[2,-14,'#cf6755'],[8,-14,'#e9c66f']];
                for (const [dx,dy,color] of goods) {
                    ctx.fillStyle = '#18242b'; ctx.fillRect(sx + dx, sy + dy + 2, 5, 8);
                    ctx.fillStyle = color; ctx.fillRect(sx + dx, sy + dy, 5, 7);
                    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(sx + dx + 1, sy + dy + 1, 1, 4);
                }
            }

        } else if (this.type === 'med_cabinet') {
            // 診所急救藥品櫃
            const medH = 30;
            IsoEngine.drawIsoBlock(ctx, sx, sy, medH, '#e2e8f0', '#cbd5e1', '#94a3b8');

            ctx.fillStyle = this.isLooted ? '#64748b' : '#ef4444';
            ctx.fillRect(sx - 6, sy - medH + 8, 12, 3);
            ctx.fillRect(sx - 1.5, sy - medH + 3.5, 3, 12);

        } else if (this.type === 'car_trunk') {
            // 廢棄轎車後車廂
            const carH = 22;
            IsoEngine.drawIsoBlock(ctx, sx, sy, carH, this.isLooted ? '#334155' : '#1e3a8a', '#1e293b', '#0f172a');

            ctx.fillStyle = '#dc2626';
            ctx.fillRect(sx - 12, sy - carH + 12, 4, 3);
            ctx.fillRect(sx + 8, sy - carH + 12, 4, 3);
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(sx - 8, sy - carH + 5); ctx.lineTo(sx + 7, sy - carH + 5); ctx.lineTo(sx + 10, sy - carH + 11); ctx.lineTo(sx - 5, sy - carH + 11); ctx.closePath(); ctx.stroke();
            ctx.fillStyle = '#8b3a2b'; ctx.fillRect(sx - 12, sy - 7, 24, 3);

        } else if (this.type === 'military_crate') {
            // 軍用戰術迷彩箱
            const boxH = 22;
            const topColor = this.isLooted ? '#273418' : (isPlayerNearby ? '#4d7c0f' : '#365314');
            const leftColor = this.isLooted ? '#1a2410' : '#273c0f';
            const rightColor = this.isLooted ? '#12190b' : '#1e2e0c';
            IsoEngine.drawIsoBlock(ctx, sx, sy, boxH, topColor, leftColor, rightColor);

            ctx.fillStyle = this.isLooted ? '#475569' : '#eab308';
            ctx.fillRect(sx - 3, sy - boxH - 2, 6, 4);

        } else if (this.type === 'desk') {
            // 辦公桌 / 木質抽屜
            const deskH = 24;
            const topColor = this.isLooted ? '#44281d' : (isPlayerNearby ? '#9a3412' : '#78350f');
            const leftColor = this.isLooted ? '#2f1b13' : '#57260a';
            const rightColor = this.isLooted ? '#22130e' : '#431d08';
            IsoEngine.drawIsoBlock(ctx, sx, sy, deskH, topColor, leftColor, rightColor);

            ctx.fillStyle = this.isLooted ? '#1c1917' : '#f8fafc';
            ctx.fillRect(sx - 6, sy - deskH + 6, 12, 2);

        } else if (this.type === 'vault') {
            // 重型槍械保險金庫
            const vaultH = 32;
            const topColor = this.isLooted ? '#1e293b' : (isPlayerNearby ? '#475569' : '#334155');
            const leftColor = this.isLooted ? '#0f172a' : '#1e293b';
            const rightColor = this.isLooted ? '#020617' : '#0f172a';
            IsoEngine.drawIsoBlock(ctx, sx, sy, vaultH, topColor, leftColor, rightColor);

            ctx.fillStyle = this.isLooted ? '#64748b' : '#fbbf24';
            ctx.beginPath();
            ctx.arc(sx, sy - vaultH + 12, 4, 0, Math.PI * 2);
            ctx.fill();

        } else if (this.type === 'suburb_fridge') {
            // 郊區家庭雙門冰箱
            const fridgeH = 38;
            IsoEngine.drawIsoBlock(ctx, sx, sy, fridgeH, '#f8fafc', '#cbd5e1', '#94a3b8');

            ctx.fillStyle = '#64748b';
            ctx.fillRect(sx - 8, sy - fridgeH + 6, 16, 2); // 分隔線
            ctx.fillStyle = '#334155';
            ctx.fillRect(sx + 5, sy - fridgeH + 12, 2, 6); // 把手

        } else if (this.type === 'crop_corn' || this.type === 'crops') {
            // 玉米耕地作物
            const stalkH = this.isLooted ? 8 : 26;
            IsoEngine.drawIsoBlock(ctx, sx, sy, stalkH, this.isLooted ? '#713f12' : '#65a30d', '#4d7c0f', '#365314');

            if (!this.isLooted) {
                // 金黃玉米穗
                ctx.fillStyle = '#eab308';
                ctx.fillRect(sx - 4, sy - stalkH + 4, 4, 8);
                ctx.fillRect(sx + 1, sy - stalkH + 8, 4, 8);
            }

        } else if (this.type === 'crop_pumpkin') {
            // 南瓜田地塊
            const pumpH = this.isLooted ? 6 : 14;
            IsoEngine.drawIsoBlock(ctx, sx, sy, pumpH, this.isLooted ? '#78350f' : '#ea580c', '#c2410c', '#9a3412');

            if (!this.isLooted) {
                // 綠色南瓜藤蔓
                ctx.fillStyle = '#16a34a';
                ctx.fillRect(sx - 2, sy - pumpH - 3, 4, 3);
            }

        } else if (this.type === 'berry_bush') {
            ctx.fillStyle = this.isLooted ? '#365314' : (isPlayerNearby ? '#4d7c0f' : '#166534');
            for (const [ox, oy, r] of [[-8, -9, 8], [0, -13, 9], [8, -8, 8]]) {
                ctx.beginPath(); ctx.arc(sx + ox, sy + oy, r, 0, Math.PI * 2); ctx.fill();
            }
            if (!this.isLooted) {
                ctx.fillStyle = '#be185d';
                for (const [ox, oy] of [[-4, -14], [5, -9], [1, -19]]) {
                    ctx.beginPath(); ctx.arc(sx + ox, sy + oy, 2.5, 0, Math.PI * 2); ctx.fill();
                }
            }

        } else if (this.type === 'fruit_tree') {
            ctx.fillStyle = '#713f12'; ctx.fillRect(sx - 3, sy - 25, 6, 27);
            ctx.fillStyle = '#166534';
            ctx.beginPath(); ctx.arc(sx, sy - 34, 14, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(sx - 9, sy - 28, 10, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(sx + 9, sy - 28, 10, 0, Math.PI * 2); ctx.fill();
            if (!this.isLooted) {
                ctx.fillStyle = '#f43f5e';
                for (const [ox, oy] of [[-8, -34], [4, -39], [8, -26], [-2, -24]]) {
                    ctx.beginPath(); ctx.arc(sx + ox, sy + oy, 2.5, 0, Math.PI * 2); ctx.fill();
                }
            }

        } else if (this.type === 'dry_weeds') {
            ctx.strokeStyle = this.isLooted ? '#716a48' : '#c4a35a';
            ctx.lineWidth = 2;
            for (const [ox, height, lean] of [[-6, 14, -3], [-2, 20, 2], [3, 16, 4], [7, 12, 2]]) {
                ctx.beginPath(); ctx.moveTo(sx + ox, sy); ctx.lineTo(sx + ox + lean, sy - height); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(sx + ox + lean, sy - height); ctx.lineTo(sx + ox + lean - 3, sy - height + 5); ctx.stroke();
            }

        } else if (this.type === 'fishing_spot') {
            ctx.strokeStyle = this.isLooted ? 'rgba(125,211,252,0.35)' : '#7dd3fc';
            ctx.lineWidth = 2;
            for (const radius of [5, 10, 15]) {
                ctx.beginPath(); ctx.ellipse(sx, sy - 2, radius, radius * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
            }
            if (!this.isLooted) { ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🐟', sx, sy - 8); }

        } else if (this.type === 'farm_well') {
            // 荒野百年深水古井
            const wellH = 26;
            IsoEngine.drawIsoBlock(ctx, sx, sy, wellH, '#64748b', '#475569', '#334155');

            // 井頂木屋頂
            ctx.fillStyle = '#854d0e';
            ctx.beginPath();
            ctx.moveTo(sx - 14, sy - wellH - 2);
            ctx.lineTo(sx, sy - wellH - 12);
            ctx.lineTo(sx + 14, sy - wellH - 2);
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    }
}


// --- File: js\world\CityMap.js ---
/**
 * js/world/CityMap.js
 * 2.5D 城市與廣袤荒野地圖生成器 (500x500)
 * 核心都市廢墟、北境山林、草原、荒原、港口與海岸
 * 搭載：屋頂遮蔽與進入透明化系統 (Roof Occlusion) & 農作物動態種植耕作系統
 */



const TREE_COLLISION_RADIUS = 0.16;

// 舊城區生成後會平移 (+100,+220)；套房室內地板是 x=125..129、y=268..272，共 5×5 格。
const STARTER_APARTMENT = Object.freeze({
    spawn: Object.freeze({ x: 126.5, y: 269.5 }),
    bed: Object.freeze({ x: 126, y: 269 }),
    bedsideCabinet: Object.freeze({ x: 128, y: 269 }),
    supplyCabinet: Object.freeze({ x: 128, y: 271 })
});
const TILE_TYPES = Object.freeze({
    ROAD: 0,              // 柏油主幹道
    SIDEWALK: 1,          // 人行道磚
    GRASS_RUBBLE: 2,      // 荒廢草地與瓦礫
    STORE_FLOOR: 3,       // 超商藍色瓷磚
    CLINIC_FLOOR: 4,      // 醫院/診所抗菌綠磚
    POLICE_FLOOR: 5,      // 警局水泥地坪
    WORKSHOP_FLOOR: 6,    // 重工廠深色地坪
    RESIDENTIAL_FLOOR: 7, // 公寓木紋地板
    MILITARY_FLOOR: 8,    // 軍事深鋼地坪
    PLAZA_PAVER: 9,       // 中央青石板
    WALL: 10,             // 堅固牆體（阻擋通過）
    DOORWAY: 11,          // 開放式門道（可通行）
    SUBURB_LAWN: 12,      // 郊區修剪草坪
    SUBURB_FLOOR: 13,     // 郊區平房實木地板
    DIRT_PATH: 14,        // 荒野泥土小徑
    FARMLAND_SOIL: 15,    // 一般農田泥土
    WET_SOIL: 16,         // 可直接播種的濕潤耕地
    FOREST_FLOOR: 17,     // 森林地表
    RIVER: 18,            // 深水河道
    RIVER_BANK: 19,       // 河岸
    BRIDGE: 20,           // 木橋
    TREE: 21,             // 可阻擋移動的樹木
    ROCK: 22,             // 野外巨石
    GRASSLAND: 23,        // 可耕作草原
    CAR_WRECK: 24,        // 報廢車輛
    INDUSTRIAL_MACHINE: 25, // 廢棄工業機械
    LAKE: 26,             // 荒野湖泊
    OCEAN: 27,
    MOUNTAIN: 28,
    DESERT: 29,
    SNOW: 30,
    SAND_CITY_FLOOR: 31,
    CITY_PARK: 32,
    STAIRS: 33,
    WASTELAND: 34,
    CANAL_BANK: 35,
    RIVER_BRIDGE: 36,
    CONCRETE: 37,
    CLOSED_DOOR: 38,
    STAIRS_UP: 39,
    STAIRS_DOWN: 40
});
class CityMap {
    constructor() {
        this.cols = ISO_CONFIG.MAP_COLS;
        this.rows = ISO_CONFIG.MAP_ROWS;
        this.grid = [];
        this.terrainBlendColors = new Map();
        this.containers = [];
        this.walls = [];       // 儲存立體牆體以供深度排序
        this.buildings = [];   // 記錄建築邊界以實作屋頂動態遮擋 (Roof Occlusion)
        this.growingCrops = [];// 動態生長中的農作物
        this.scenery = [];
        this.exploredTiles = new Set();
        this.stairwells = [];
        this.floorWalls = [];
        this.closedDoorKeys = new Set();
        this.snowPineTiles = new Set();
        this.sandstormActive = false;
        this.sandstormTimeLeft = 0;
        this.sandstormCooldown = 100;
        this.sandstormJustStarted = false;
        this.sandstormJustEnded = false;

        this.generateMap();
        this.spawnStarterApartmentFurniture();
        this.spawnContainers();
        this.translateSpawnedContainers(100, 220);
        this.spawnSalvage();
        this.spawnWildlife();
        this.spawnDirtyWaterCaches();
    }

    reset() {
        this.containers = this.containers.filter(container => !String(container.id).startsWith('trap_catch_') && !container.isCarcass);
        for (const container of this.containers) container.reset();
        this.growingCrops = [];
        this.scenery = this.scenery.filter(prop => !['rabbit', 'deer', 'lizard', 'goat', 'bear', 'fox', 'boar'].includes(prop.type));
        this.spawnWildlife();
        this.exploredTiles.clear();
        this.sandstormActive = false;
        this.sandstormTimeLeft = 0;
        this.sandstormCooldown = 80 + Math.random() * 80;
        this.sandstormJustStarted = false;
        this.sandstormJustEnded = false;
        for (const building of this.buildings) {
            building.roofAlpha = 1.0;
            building.targetAlpha = 1.0;
            for (const door of building.doors || []) for (const tile of door.tiles || [{ x: door.x, y: door.y }]) {
                this.grid[tile.x][tile.y] = TILE_TYPES.DOORWAY;
                this.walls = this.walls.filter(wall => wall.x !== tile.x || wall.y !== tile.y);
            }
        }
        this.closedDoorKeys.clear();
        this.visionCache.clear();
        const starterDoor = this.buildings.find(building => building.name === '市區倖存者公寓')?.doors
            .find(door => door.x === 128 && door.y === 273);
        if (starterDoor) {
            starterDoor.tiles = [{ x: 128, y: 273 }, { x: 129, y: 273 }];
            this.grid[128][273] = TILE_TYPES.CLOSED_DOOR;
            this.setWall(129, 273);
            this.walls = this.walls.filter(wall => wall.x !== 128 || wall.y !== 273);
            this.closedDoorKeys.add('128,273');
        }
        this.ensureStarterApartmentExit();
    }

    spawnWildlife() {
        const grassland = [];
        for (let x = 5; x < Math.min(130, this.cols - 2); x++) for (let y = 5; y < Math.min(240, this.rows - 2); y++) {
            if (this.grid[x]?.[y] !== TILE_TYPES.GRASSLAND || this.getBuildingAt(x, y)) continue;
            if (this.scenery.some(prop => Math.hypot(prop.x - x, prop.y - y) < 2.5)) continue;
            grassland.push({ x, y });
        }
        for (let i = 0; i < 36 && grassland.length; i++) {
            const index = Math.floor(Math.random() * grassland.length), spot = grassland.splice(index, 1)[0];
            this.scenery.push({ type: 'rabbit', species: 'rabbit', x: spot.x + 0.5, y: spot.y + 0.5, isoDepth: IsoEngine.getDepth(spot.x + 0.5, spot.y + 0.5, 0.15) });
        }
        const spawnSpecies = (type, validTile, amount) => {
            const spots = [];
            for (let x = 3; x < this.cols - 3; x += 2) for (let y = 3; y < this.rows - 3; y += 2) {
                if (!validTile(this.grid[x]?.[y], x, y) || this.getBuildingAt(x, y)) continue;
                if (this.scenery.some(prop => Math.hypot(prop.x - x, prop.y - y) < 2.5)) continue;
                spots.push({ x, y });
            }
            for (let i = 0; i < amount && spots.length; i++) {
                const index = Math.floor(Math.random() * spots.length), spot = spots.splice(index, 1)[0];
                this.scenery.push({ type, species: type, x: spot.x + 0.5, y: spot.y + 0.5, isoDepth: IsoEngine.getDepth(spot.x + 0.5, spot.y + 0.5, 0.15) });
            }
        };
        spawnSpecies('deer', tile => tile === TILE_TYPES.FOREST_FLOOR, 14);
        spawnSpecies('goat', tile => tile === TILE_TYPES.MOUNTAIN, 8);
        const pineForest = new Set();
        for (const key of this.snowPineTiles) {
            const [px, py] = key.split(',').map(Number);
            for (let dx = -7; dx <= 7; dx++) for (let dy = -7; dy <= 7; dy++) pineForest.add(`${px + dx},${py + dy}`);
        }
        spawnSpecies('bear', (tile, x, y) => [TILE_TYPES.FOREST_FLOOR, TILE_TYPES.SNOW].includes(tile) && pineForest.has(`${x},${y}`), 5);
        spawnSpecies('fox', tile => tile === TILE_TYPES.WASTELAND || tile === TILE_TYPES.GRASSLAND, 8);
        spawnSpecies('boar', tile => tile === TILE_TYPES.FOREST_FLOOR, 9);
        spawnSpecies('lizard', tile => tile === TILE_TYPES.DESERT || tile === TILE_TYPES.WASTELAND, 10);
    }

    spawnDirtyWaterCaches() {
        const banks = [];
        for (let x = 2; x < this.cols - 2; x++) for (let y = 2; y < this.rows - 2; y++) {
            if (this.grid[x]?.[y] === TILE_TYPES.RIVER_BANK && !this.isBlockedTile(this.grid[x][y])) banks.push({ x, y });
        }
        for (let i = 0; i < 5 && banks.length; i++) {
            const spot = banks.splice(Math.floor(Math.random() * banks.length), 1)[0];
            this.containers.push(new Container({
                id: `river_dirty_water_${i}`, x: spot.x + 0.5, y: spot.y + 0.5, type: 'ground_loot',
                name: '河岸汙染水瓶', searchTime: 0.25,
                lootPool: [{ itemId: 'dirty_water', minCount: 1, maxCount: 2, chance: 1 }]
            }));
        }
    }

    spawnStarterApartmentFurniture() {
        const { bed } = STARTER_APARTMENT;
        this.scenery.push({
            type: 'apartment_bed', x: bed.x, y: bed.y,
            isoDepth: IsoEngine.getDepth(bed.x, bed.y, 0.2)
        });
    }

    /**
     * 判定指定座標所屬區域 (都市核心 / 郊區 / 荒野農莊)
     * @param {number} x 
     * @param {number} y 
     * @returns {'urban' | 'suburbs' | 'wilderness'}
     */
    getZone(x, y) {
        if ((x >= 120 && x <= 220 && y >= 238 && y <= 315) || (x >= 220 && x <= 310 && y >= 238 && y <= 320)) return 'urban';
        if (x >= 105 && x <= 225 && y >= 220 && y <= 335) {
            return 'suburbs';
        }
        return 'wilderness';
    }

    /**
     * 更新建築屋頂遮蔽淡入淡出與作物生長週期
     * @param {number} dt 
     * @param {object} player 
     */
    update(dt, player) {
        this.markExplored(player.x, player.y, 1, player.floorLevel || 0);
        for (const animal of this.scenery.filter(prop => ['rabbit', 'deer', 'lizard', 'goat', 'bear', 'fox', 'boar'].includes(prop.type))) {
            animal.wanderTimer = (animal.wanderTimer ?? Math.random() * 1.5) - dt;
            animal.walkCycle = (animal.walkCycle || 0) + dt * (animal.wanderTargetX == null ? 1.8 : 10);
            if (animal.wanderTargetX == null && animal.wanderTimer <= 0) {
                animal.wanderTimer = 1.8 + Math.random() * 2.8;
                const directions = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]];
                const [dx, dy] = directions[Math.floor(Math.random() * directions.length)];
                const targetX = Math.floor(animal.x + dx * (1 + Math.random() * 2));
                const targetY = Math.floor(animal.y + dy * (1 + Math.random() * 2));
                const tile = this.grid[targetX]?.[targetY];
                const habitat = animal.type === 'rabbit' ? tile === TILE_TYPES.GRASSLAND : animal.type === 'deer' ? tile === TILE_TYPES.FOREST_FLOOR : animal.type === 'goat' ? tile === TILE_TYPES.MOUNTAIN : animal.type === 'bear' ? [TILE_TYPES.FOREST_FLOOR, TILE_TYPES.SNOW].includes(tile) : animal.type === 'fox' ? [TILE_TYPES.WASTELAND, TILE_TYPES.GRASSLAND].includes(tile) : animal.type === 'boar' ? tile === TILE_TYPES.FOREST_FLOOR : [TILE_TYPES.DESERT, TILE_TYPES.WASTELAND].includes(tile);
                if (habitat && !this.getBuildingAt(targetX, targetY) && !this.isBlockedTile(tile)) {
                    animal.wanderTargetX = targetX + 0.5;
                    animal.wanderTargetY = targetY + 0.5;
                }
            }
            if (animal.wanderTargetX != null) {
                const dx = animal.wanderTargetX - animal.x, dy = animal.wanderTargetY - animal.y;
                const distance = Math.hypot(dx, dy);
                if (distance < 0.07) {
                    animal.wanderTargetX = animal.wanderTargetY = null;
                    animal.wanderTimer = 0.45 + Math.random() * 0.9;
                } else {
                    const speed = animal.type === 'rabbit' || animal.type === 'fox' ? 1.45 : animal.type === 'bear' ? 0.65 : 0.95;
                    const step = Math.min(distance, speed * dt);
                    const nextX = animal.x + dx / distance * step, nextY = animal.y + dy / distance * step;
                    const tile = this.grid[Math.floor(nextX)]?.[Math.floor(nextY)];
                    if (tile !== undefined && !this.isBlockedTile(tile) && !this.getBuildingAt(nextX, nextY)) {
                        animal.x = nextX; animal.y = nextY;
                        const screenMotionX = dx - dy;
                        if (Math.abs(screenMotionX) > 0.001) animal.facingScreenX = Math.sign(screenMotionX);
                        animal.isoDepth = IsoEngine.getDepth(animal.x, animal.y, 0.15);
                    } else {
                        animal.wanderTargetX = animal.wanderTargetY = null;
                        animal.wanderTimer = 0.5;
                    }
                }
            }
        }
        this.sandstormJustStarted = false;
        this.sandstormJustEnded = false;
        if (this.isInDesert(player.x, player.y)) {
            if (this.sandstormActive) {
                this.sandstormTimeLeft -= dt;
                if (this.sandstormTimeLeft <= 0) {
                    this.sandstormActive = false;
                    this.sandstormJustEnded = true;
                    this.sandstormCooldown = 75 + Math.random() * 100;
                }
            } else {
                this.sandstormCooldown -= dt;
                if (this.sandstormCooldown <= 0) {
                    this.sandstormActive = true;
                    this.sandstormTimeLeft = 16 + Math.random() * 14;
                    this.sandstormJustStarted = true;
                }
            }
        }
        // 1. 屋頂遮蔽動態判斷 (當主角進入房子內部時，屋頂透明化移開；在屋外時屋頂遮住內部)
        for (const b of this.buildings) {
            const isInside = (player.x >= b.x1 && player.x <= b.x2 && player.y >= b.y1 && player.y <= b.y2);
            b.targetAlpha = isInside ? 0.0 : 1.0;
            b.roofAlpha += (b.targetAlpha - b.roofAlpha) * Math.min(1.0, dt * 5.5);
        }

        // 2. 農作物生長倒數
        for (let i = this.growingCrops.length - 1; i >= 0; i--) {
            const crop = this.growingCrops[i];
            if (!crop.isMature) {
                crop.growth += dt / crop.maxGrowth;
                if (crop.growth >= 1.0) {
                    crop.growth = 1.0;
                    crop.isMature = true;

                    // 成熟後轉為可採收的物資容器
                    const lootItem = crop.cropType === 'crop_corn' ? 'corn' :
                                    (crop.cropType === 'crop_pumpkin' ? 'pumpkin' : 'wheat');
                    const seedItem = crop.cropType === 'crop_corn' ? 'corn_seeds' :
                                    (crop.cropType === 'crop_pumpkin' ? 'pumpkin_seeds' : 'wheat_seeds');

                    this.containers.push(new Container({
                        id: `farm_crop_${Date.now()}_${i}`,
                        x: crop.x,
                        y: crop.y,
                        type: crop.cropType,
                        name: `成熟${crop.name}`,
                        searchTime: 1.0,
                        lootPool: [
                            { itemId: lootItem, minCount: 2, maxCount: 4, chance: 1.0 },
                            { itemId: seedItem, minCount: 1, maxCount: 2, chance: 0.85 }
                        ]
                    }));
                }
            }
        }
    }

    markExplored(wx, wy, radius = 1, floorLevel = 0) {
        const activeBuilding = floorLevel > 0 ? this.getBuildingAt(wx, wy) : null;
        const cx = Math.floor(wx), cy = Math.floor(wy);
        for (let x = cx - radius; x <= cx + radius; x++) {
            for (let y = cy - radius; y <= cy + radius; y++) {
                if (floorLevel > 0 && (!activeBuilding || x < activeBuilding.x1 + 1 || x > activeBuilding.x2 - 1 || y < activeBuilding.y1 + 1 || y > activeBuilding.y2 - 1)) continue;
                if (this.grid[x]?.[y] !== undefined) this.exploredTiles.add(`${x},${y},${floorLevel}`);
            }
        }
    }

    markVisibleExplored(camera, width, height, floorLevel = 0, floorZ = floorLevel * 1.5, player = null) {
        const activeBuilding = floorLevel > 0 && player ? this.getBuildingAt(player.x, player.y) : null;
        const corners = [
            IsoEngine.screenToWorld(0, 0, camera, floorZ), IsoEngine.screenToWorld(width, 0, camera, floorZ),
            IsoEngine.screenToWorld(0, height, camera, floorZ), IsoEngine.screenToWorld(width, height, camera, floorZ)
        ];
        const minX = Math.max(0, Math.floor(Math.min(...corners.map(p => p.wx))) - 1);
        const maxX = Math.min(this.cols - 1, Math.ceil(Math.max(...corners.map(p => p.wx))) + 1);
        const minY = Math.max(0, Math.floor(Math.min(...corners.map(p => p.wy))) - 1);
        const maxY = Math.min(this.rows - 1, Math.ceil(Math.max(...corners.map(p => p.wy))) + 1);
        const margin = Math.max(ISO_CONFIG.TILE_WIDTH, ISO_CONFIG.TILE_HEIGHT);
        for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) {
            if (floorLevel > 0 && (!activeBuilding || x < activeBuilding.x1 + 1 || x > activeBuilding.x2 - 1 || y < activeBuilding.y1 + 1 || y > activeBuilding.y2 - 1)) continue;
            const screen = IsoEngine.worldToScreen(x, y, floorZ, camera);
            if (screen.x >= -margin && screen.x <= width + margin && screen.y >= -margin && screen.y <= height + margin) {
                this.exploredTiles.add(`${x},${y},${floorLevel}`);
            }
        }
    }

    isExplored(x, y, floorLevel = 0) {
        return this.exploredTiles.has(`${x},${y},${floorLevel}`) ||
            (floorLevel === 0 && this.exploredTiles.has(`${x},${y}`));
    }

    getBuildingAt(x, y) {
        return this.buildings.find(building => x >= building.x1 + 1 && x <= building.x2 - 1 &&
            y >= building.y1 + 1 && y <= building.y2 - 1) || null;
    }

    getStairwellAt(x, y, floorLevel = 0) {
        return this.stairwells.find(stair => stair.floor === floorLevel && Math.hypot(x - stair.x, y - stair.y) <= 0.8) || null;
    }

    getFloorLevelAt(x, y, player) {
        const building = this.getBuildingAt(player?.x ?? -1, player?.y ?? -1);
        return building && x >= building.x1 + 1 && x <= building.x2 - 1 &&
            y >= building.y1 + 1 && y <= building.y2 - 1 ? this.getPlayerFloorElevation(player) : 0;
    }

    useStairwell(x, y, player) {
        const stair = this.getStairwellAt(x, y, player.floorLevel || 0);
        if (!stair || !this.isWithinPlacementRange(stair.x, stair.y, player.x, player.y)) return null;
        const next = stair.toFloor;
        const building = this.buildings.find(candidate => candidate.id === stair.buildingId);
        player.floorLevel = next;
        player.z = next * (building?.wallHeight || ISO_CONFIG.WALL_HEIGHT) /
            (Math.max(1, stair.floorCount - 1) * ISO_CONFIG.WALL_HEIGHT);
        // Step away from the landing so the auto stair trigger cannot chain multiple floors.
        player.x = stair.x + (stair.direction === 'up' ? 1.0 : -1.0);
        return `🪜 從${stair.direction === 'up' ? '上行' : '下行'}樓梯前往${next + 1}樓。`;
    }

    toggleDoorNear(x, y) {
        let selected = null, nearest = 1.2;
        for (const building of this.buildings) for (const door of building.doors || []) {
            const distance = Math.hypot(x - door.x, y - door.y);
            if (distance < nearest) { selected = door; nearest = distance; }
        }
        if (!selected) return null;
        const key = `${selected.x},${selected.y}`;
        const isClosed = this.closedDoorKeys.has(key);
        const tiles = selected.tiles || [{ x: selected.x, y: selected.y }];
        if (!isClosed && nearest < 0.62) return '🚪 請先離開門口再關門。';
        if (isClosed) {
            this.closedDoorKeys.delete(key);
            for (const tile of tiles) {
                this.grid[tile.x][tile.y] = TILE_TYPES.DOORWAY;
                this.walls = this.walls.filter(wall => wall.x !== tile.x || wall.y !== tile.y);
            }
            this.visionCache.clear();
            return '🚪 門已打開。';
        }
        this.closedDoorKeys.add(key);
        this.grid[tiles[0].x][tiles[0].y] = TILE_TYPES.CLOSED_DOOR;
        this.walls = this.walls.filter(wall => wall.x !== tiles[0].x || wall.y !== tiles[0].y);
        for (const tile of tiles.slice(1)) this.setWall(tile.x, tile.y);
        this.visionCache.clear();
        return '🚪 門已關上。';
    }

    getPlayerFloorElevation(player) {
        const building = this.getBuildingAt(player?.x ?? -1, player?.y ?? -1);
        if (!building || !player?.floorLevel) return 0;
        return player.floorLevel * building.wallHeight / (Math.max(1, building.floorCount - 1) * ISO_CONFIG.WALL_HEIGHT);
    }

    isInColdZone(wx, wy) {
        const x = Math.floor(wx), y = Math.floor(wy);
        const tile = this.grid[x]?.[y];
        return tile === TILE_TYPES.MOUNTAIN || tile === TILE_TYPES.SNOW || this.snowPineTiles.has(`${x},${y}`);
    }

    isInDesert(wx, wy) {
        const tile = this.grid[Math.floor(wx)]?.[Math.floor(wy)];
        return tile === TILE_TYPES.DESERT || tile === TILE_TYPES.SAND_CITY_FLOOR;
    }

    isInSandstorm(wx, wy) {
        return this.sandstormActive && this.isInDesert(wx, wy);
    }

    /**
     * 玩家播種農作物
     * @param {number} x 
     * @param {number} y 
     * @param {string} cropType 
     * @param {string} name 
     */
    plantCrop(x, y, cropType, name) {
        this.growingCrops.push({
            x,
            y,
            cropType,
            name,
            growth: 0.0,
            isMature: false,
            maxGrowth: 35 // 約 35 秒成熟
        });
    }

    placeStorageBox(x, y) {
        const storage = new Container({
            id: `storage_box_${Date.now()}_${Math.floor(Math.random() * 100000)}`,
            x, y, type: 'storage_box', name: '木製儲物箱', lootPool: []
        });
        storage.ensureLootGenerated();
        this.containers.push(storage);
        return storage;
    }

    /**
     * 程序化生成 500x500 大地圖地形與城市、郊區、荒野
     */
    generateMap() {
        this.grid = Array(this.cols).fill(null).map(() => Array(this.rows).fill(TILE_TYPES.GRASS_RUBBLE));
        this.walls = [];
        this.buildings = [];
        this.buildingFacadeByTile = new Map();
        this.visionCache = new Map();
        this.visionCacheOrigin = '';
        this.closedDoorKeys = new Set();
        this.scenery = [];
        this.stairwells = [];

        // 1. 鋪設郊區草坪環 (X: 18~92, Y: 18~92)
        for (let x = 18; x <= 92; x++) {
            for (let y = 18; y <= 92; y++) {
                this.grid[x][y] = TILE_TYPES.SUBURB_LAWN;
            }
        }

        // 2. 鋪設主幹道與延伸公路
        for (let x = 12; x <= 98; x++) {
            for (let y = 12; y <= 98; y++) {
                const isWestAve = (x >= 39 && x <= 43);
                const isEastAve = (x >= 67 && x <= 71);
                const isNorthSt = (y >= 39 && y <= 43);
                const isSouthSt = (y >= 67 && y <= 71);

                if (isWestAve || isEastAve || isNorthSt || isSouthSt) {
                    const isSidewalk = (x === 39 || x === 43 || x === 67 || x === 71 ||
                                        y === 39 || y === 43 || y === 67 || y === 71);
                    this.grid[x][y] = isSidewalk ? TILE_TYPES.SIDEWALK : TILE_TYPES.ROAD;
                }
            }
        }

        // 3. 鋪設荒野泥土小徑
        for (let i = 4; i <= 39; i++) {
            this.grid[i][14] = TILE_TYPES.DIRT_PATH;
            this.grid[i][96] = TILE_TYPES.DIRT_PATH;
        }
        for (let i = 71; i <= 105; i++) {
            this.grid[i][14] = TILE_TYPES.DIRT_PATH;
            this.grid[i][96] = TILE_TYPES.DIRT_PATH;
        }

        // 4. 鋪設中央避難所廣場 (X: 47~63, Y: 47~63)
        for (let x = 47; x <= 63; x++) {
            for (let y = 47; y <= 63; y++) {
                this.grid[x][y] = TILE_TYPES.PLAZA_PAVER;
            }
        }

        // ==========================================
        // 5. 建造【都市核心區 (Urban Core)】9 大設施
        // ==========================================

        // 【超市】(西北)
        this.buildBuilding(24, 24, 37, 37, TILE_TYPES.STORE_FLOOR, [{ x: 30, y: 37 }, { x: 37, y: 30 }], '超級市場', '#0284c7');
        this.addPartition(24, 30, 37, 30, { x: 30, y: 30 });
        this.addPartition(30, 24, 30, 30, { x: 30, y: 27 });

        // 【醫院】(北中)
        this.buildBuilding(47, 24, 63, 37, TILE_TYPES.CLINIC_FLOOR, [{ x: 55, y: 37 }], '市立綜合醫院', '#0d9488');
        this.addPartition(47, 31, 63, 31, { x: 55, y: 31 });
        this.addPartition(55, 24, 55, 31, { x: 55, y: 27 });

        // 【警察局】(東北)
        this.buildBuilding(73, 24, 86, 37, TILE_TYPES.POLICE_FLOOR, [{ x: 79, y: 37 }, { x: 73, y: 30 }], '警察總局', '#334155');
        this.addPartition(73, 31, 86, 31, { x: 79, y: 31 });
        this.addPartition(79, 24, 79, 31, { x: 79, y: 27 });

        // 【市區公寓】原始建築西北套房 5×5，之後會隨舊城區一起平移 (+100,+220)。
        this.buildBuilding(24, 47, 37, 63, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 37, y: 55 }], '市區倖存者公寓', '#9a3412');
        this.addPartition(24, 53, 37, 53, { x: 28, y: 53 });
        this.addDoor(33, 53);
        this.addPartition(24, 57, 37, 57, { x: 28, y: 57 });
        this.addDoor(33, 57);
        this.addPartition(30, 47, 30, 53, null);
        this.addPartition(30, 57, 30, 63, null);

        // 【中央避難所地下指揮掩體】(正中)
        this.buildBuilding(51, 51, 56, 56, TILE_TYPES.MILITARY_FLOOR, [{ x: 56, y: 53 }], '中央指揮掩體', '#1e293b');

        // 【重型修配廠】(東中)
        this.buildBuilding(73, 47, 86, 63, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 73, y: 55 }], '重型機械廠', '#78350f');
        this.addPartition(73, 55, 86, 55, { x: 79, y: 55 });
        this.addPartition(79, 55, 79, 63, { x: 79, y: 59 });

        // 【槍械靶場俱樂部】(西南)
        this.buildBuilding(24, 73, 37, 86, TILE_TYPES.MILITARY_FLOOR, [{ x: 30, y: 73 }, { x: 37, y: 80 }], '槍械射擊俱樂部', '#1e293b');
        this.addPartition(30, 73, 30, 86, { x: 30, y: 80 });
        this.addPartition(30, 80, 37, 80, { x: 34, y: 80 });

        // 【公路加油站汽修廠】(南中)
        this.buildBuilding(47, 73, 63, 86, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 55, y: 73 }, { x: 47, y: 80 }], '公路加油站', '#78350f');
        this.addPartition(47, 80, 63, 80, { x: 55, y: 80 });
        this.containers.push(new Container({
            id: 'c_road_fuel_canisters', x: 58, y: 83, type: 'shelf', name: '加油站柴油桶',
            lootPool: [{ itemId: 'diesel_fuel', minCount: 1, maxCount: 3, chance: 0.85 }]
        }));

        // 【生化疾控站】(東南)
        this.buildBuilding(73, 73, 86, 86, TILE_TYPES.MILITARY_FLOOR, [{ x: 79, y: 73 }, { x: 73, y: 80 }], '疾控前哨站', '#1e293b');
        this.addPartition(73, 79, 86, 79, { x: 79, y: 79 });
        this.addPartition(79, 79, 79, 86, { x: 79, y: 83 });

        // 核心市中心的口袋公園與鄰近透天住宅街廓、小型超市。
        for (let x = 58; x <= 64; x++) for (let y = 45; y <= 50; y++) this.grid[x][y] = TILE_TYPES.CITY_PARK;
        for (const [x, y] of [[59, 46], [63, 49]]) {
            this.grid[x][y] = TILE_TYPES.TREE;
            this.scenery.push({ type: 'tree', species: 'broadleaf', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
        }
        this.buildBuilding(4, 22, 14, 31, TILE_TYPES.SUBURB_FLOOR, [{ x: 9, y: 31 }], '西區透天住宅 A', '#a16207');
        this.buildBuilding(4, 39, 14, 48, TILE_TYPES.SUBURB_FLOOR, [{ x: 9, y: 48 }], '西區透天住宅 B', '#a16207');
        this.buildBuilding(4, 56, 14, 65, TILE_TYPES.SUBURB_FLOOR, [{ x: 9, y: 56 }], '西區透天住宅 C', '#a16207');
        this.buildBuilding(4, 73, 16, 85, TILE_TYPES.STORE_FLOOR, [{ x: 10, y: 73 }], '社區小型超市', '#0369a1');

        // 核心區東側商業街與高樓街廓，接續原城市道路網。
        this.buildBuilding(99, 24, 111, 39, TILE_TYPES.STORE_FLOOR, [{ x: 105, y: 39 }], '大型連鎖超市', '#0369a1', 104);
        this.buildBuilding(99, 47, 111, 62, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 105, y: 47 }], '市中心高樓 A', '#7c2d12', 116);
        this.buildBuilding(99, 70, 111, 85, TILE_TYPES.POLICE_FLOOR, [{ x: 105, y: 70 }], '市中心商辦大樓', '#334155', 96);
        for (let x = 87; x <= 115; x++) {
            this.grid[x][43] = TILE_TYPES.ROAD;
            this.grid[x][66] = TILE_TYPES.ROAD;
        }
        for (let y = 39; y <= 70; y++) this.grid[115][y] = TILE_TYPES.ROAD;

        // ==========================================
        // 6. 建造【郊區 (Suburbs)】寧靜獨棟別墅平房
        // ==========================================

        this.buildBuilding(22, 18, 31, 26, TILE_TYPES.SUBURB_FLOOR, [{ x: 26, y: 26 }], '郊區別墅 A', '#a16207');
        this.addPartition(22, 22, 31, 22, { x: 26, y: 22 });

        this.buildBuilding(79, 18, 88, 26, TILE_TYPES.SUBURB_FLOOR, [{ x: 83, y: 26 }], '郊區別墅 B', '#a16207');
        this.addPartition(79, 22, 88, 22, { x: 83, y: 22 });

        this.buildBuilding(22, 83, 31, 91, TILE_TYPES.SUBURB_FLOOR, [{ x: 26, y: 83 }], '郊區別墅 C', '#a16207');
        this.addPartition(22, 87, 31, 87, { x: 26, y: 87 });

        this.buildBuilding(79, 83, 88, 91, TILE_TYPES.SUBURB_FLOOR, [{ x: 83, y: 83 }], '郊區別墅 D', '#a16207');
        this.addPartition(79, 87, 88, 87, { x: 83, y: 87 });

        // ==========================================
        // 7. 建造【荒野與農莊 (Wilderness & Farms)】
        // ==========================================

        // 【西北老農莊】(X: 4..16, Y: 4..16)
        this.buildBuilding(4, 4, 10, 9, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 7, y: 9 }], '老農莊農舍', '#854d0e');
        this.buildBuilding(12, 4, 16, 9, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 14, y: 9 }], '紅色穀倉', '#991b1b');
        for (let x = 4; x <= 16; x++) {
            for (let y = 11; y <= 16; y++) {
                this.grid[x][y] = TILE_TYPES.FARMLAND_SOIL;
            }
        }
        for (let x = 4; x <= 16; x++) for (let y = 14; y <= 16; y++) this.grid[x][y] = TILE_TYPES.WET_SOIL;

        // 【西南南瓜小麥農莊】(X: 4..16, Y: 94..106)
        this.buildBuilding(4, 94, 10, 99, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 7, y: 94 }], '風車農舍', '#854d0e');
        this.buildBuilding(12, 94, 16, 99, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 14, y: 94 }], '農具棚', '#78350f');
        for (let x = 4; x <= 16; x++) {
            for (let y = 101; y <= 106; y++) {
                this.grid[x][y] = TILE_TYPES.FARMLAND_SOIL;
            }
        }
        for (let x = 4; x <= 16; x++) for (let y = 104; y <= 106; y++) this.grid[x][y] = TILE_TYPES.WET_SOIL;

        // 【東北伐木小屋】
        this.buildBuilding(96, 4, 104, 10, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 100, y: 10 }], '伐木林場小木屋', '#713f12');

        // 【東南果園小莊園】
        this.buildBuilding(96, 94, 104, 100, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 100, y: 94 }], '果園農莊', '#854d0e');
        for (let x = 94; x <= 106; x++) {
            for (let y = 102; y <= 106; y++) {
                this.grid[x][y] = TILE_TYPES.FARMLAND_SOIL;
            }
        }
        for (let x = 94; x <= 106; x++) for (let y = 104; y <= 106; y++) this.grid[x][y] = TILE_TYPES.WET_SOIL;

        // 草原散落小型農舍與各自的耕地，讓玩家在荒野也能找到播種空間。
        this.buildBuilding(28, 119, 34, 124, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 31, y: 124 }], '草原小農舍', '#854d0e');
        for (let x = 24; x <= 39; x++) for (let y = 126; y <= 133; y++) this.grid[x][y] = TILE_TYPES.FARMLAND_SOIL;
        for (let x = 24; x <= 39; x++) for (let y = 130; y <= 133; y++) this.grid[x][y] = TILE_TYPES.WET_SOIL;
        for (let y = 124; y <= 129; y++) this.grid[31][y] = TILE_TYPES.DIRT_PATH;

        this.buildBuilding(57, 140, 64, 146, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 60, y: 140 }], '河畔農舍', '#92400e');
        for (let x = 53; x <= 70; x++) for (let y = 128; y <= 138; y++) this.grid[x][y] = TILE_TYPES.FARMLAND_SOIL;
        for (let x = 53; x <= 70; x++) for (let y = 134; y <= 138; y++) this.grid[x][y] = TILE_TYPES.WET_SOIL;
        for (let y = 139; y <= 140; y++) this.grid[60][y] = TILE_TYPES.DIRT_PATH;

        // 新增東南森林伐木區與廢棄鋸木廠。
        this.buildBuilding(168, 168, 184, 182, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 176, y: 182 }], '廢棄鋸木廠', '#713f12');
        this.addPartition(168, 175, 184, 175, { x: 176, y: 175 });

        // 8. 擴展城市外圍的森林、河流、河岸與可通行木橋。
        this.generateWilderness();

        // 北境煤礦聚落：坑口、礦務站、工人宿舍與維修工棚。
        this.buildBuilding(182, 54, 196, 67, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 189, y: 67 }], '北境煤礦坑口', '#475569');
        this.buildBuilding(201, 54, 214, 67, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 207, y: 67 }], '礦務工具間', '#78350f');
        this.buildBuilding(219, 54, 232, 67, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 225, y: 67 }], '礦工宿舍', '#854d0e');
        this.buildBuilding(183, 74, 199, 86, TILE_TYPES.STORE_FLOOR, [{ x: 191, y: 74 }], '煤礦物資庫', '#334155');
        for (let y = 68; y <= 102; y++) this.grid[150][y] = TILE_TYPES.DIRT_PATH;
        for (let x = 150; x <= 191; x++) this.grid[x][72] = TILE_TYPES.DIRT_PATH;
        for (let x = 188; x <= 194; x++) this.grid[x][72] = TILE_TYPES.BRIDGE;
        this.scenery.push({ type: 'mine_entrance', x: 199, y: 51, isoDepth: IsoEngine.getDepth(199, 51, 0.7) });
        for (const [x, y] of [[174, 48], [177, 59], [178, 70], [198, 46], [216, 48], [235, 50], [236, 69], [218, 72], [176, 82]]) {
            const groundTile = this.grid[x]?.[y] ?? TILE_TYPES.MOUNTAIN;
            this.grid[x][y] = TILE_TYPES.ROCK;
            this.scenery.push({ type: 'coal_vein', resourceType: 'coal', x, y, groundTile, isoDepth: IsoEngine.getDepth(x, y, 0.4) });
        }

        // 針葉林中的廢棄伐木場擴成完整工業聚落，包含宿舍、倉庫與加工棚。
        this.buildBuilding(145, 157, 158, 168, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 151, y: 168 }], '伐木工宿舍', '#713f12');
        this.buildBuilding(188, 158, 202, 170, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 195, y: 170 }], '木材乾燥倉', '#78350f');
        this.buildBuilding(145, 186, 159, 198, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 152, y: 186 }], '鋸片維修棚', '#475569');
        this.buildBuilding(163, 188, 177, 200, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 170, y: 188 }], '伐木場宿舍', '#854d0e');
        this.buildBuilding(188, 184, 202, 197, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 195, y: 184 }], '林場機具庫', '#475569');
        for (let x = 142; x <= 205; x++) this.grid[x][183] = TILE_TYPES.DIRT_PATH;
        for (let y = 169; y <= 186; y++) this.grid[185][y] = TILE_TYPES.DIRT_PATH;
        for (const [x, y] of [[204, 169], [205, 176]]) {
            this.grid[x][y] = TILE_TYPES.INDUSTRIAL_MACHINE;
            this.scenery.push({ type: 'crane', x, y, groundTile: TILE_TYPES.FOREST_FLOOR, isoDepth: IsoEngine.getDepth(x, y, 1.0) });
        }
        for (const [x, y] of [[180, 188], [183, 190], [205, 185], [205, 190], [160, 174], [164, 180], [184, 175], [184, 180]]) {
            this.grid[x][y] = TILE_TYPES.INDUSTRIAL_MACHINE;
            this.scenery.push({ type: 'timber_stack', x, y, groundTile: TILE_TYPES.FOREST_FLOOR, isoDepth: IsoEngine.getDepth(x, y, 0.55) });
        }

        // 西側乾旱荒原與黃沙舊城；沙漠綠洲已移除。
        this.buildBuilding(20, 235, 32, 247, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 26, y: 247 }], '黃沙城舊診所', '#a16207');
        this.buildBuilding(43, 230, 55, 242, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 49, y: 242 }], '黃沙城雜貨舖', '#b45309');
        this.buildBuilding(67, 239, 79, 251, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 73, y: 251 }], '黃沙城住宅', '#92400e');
        this.buildBuilding(25, 260, 37, 272, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 31, y: 260 }], '黃沙城旅店', '#854d0e');
        this.buildBuilding(51, 255, 63, 267, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 57, y: 267 }], '舊市集倉庫', '#a16207');
        this.buildBuilding(73, 263, 85, 275, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 79, y: 263 }], '黃沙城民宅', '#92400e');
        this.buildBuilding(7, 229, 14, 236, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 10, y: 236 }], '黃沙城棚屋 A', '#854d0e');
        this.buildBuilding(85, 233, 92, 240, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 89, y: 240 }], '黃沙城棚屋 B', '#92400e');
        this.buildBuilding(10, 275, 17, 282, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 13, y: 275 }], '黃沙城棚屋 C', '#a16207');
        this.buildBuilding(91, 270, 98, 277, TILE_TYPES.SAND_CITY_FLOOR, [{ x: 94, y: 277 }], '黃沙城棚屋 D', '#854d0e');
        for (let x = 14; x <= 90; x++) {
            if (x % 7 === 0) continue;
            const pathY = 252 + Math.round(Math.sin(x / 7) * 3 + Math.sin(x / 3) * 1.2);
            if (this.buildings.some(b => x >= b.x1 && x <= b.x2 && pathY >= b.y1 && pathY <= b.y2)) continue;
            this.grid[x][pathY] = TILE_TYPES.DIRT_PATH;
        }

        // 南方港口聚落與碼頭，保留海岸道路並以木棧橋延伸入海。
        this.buildBuilding(116, 278, 128, 289, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 122, y: 289 }], '港務管理處', '#475569');
        this.buildBuilding(139, 272, 151, 283, TILE_TYPES.STORE_FLOOR, [{ x: 145, y: 283 }], '海港雜貨店', '#0284c7');
        this.buildBuilding(162, 284, 174, 295, TILE_TYPES.CLINIC_FLOOR, [{ x: 168, y: 295 }], '港區診療所', '#0d9488');
        this.buildBuilding(185, 274, 197, 285, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 191, y: 285 }], '港區宿舍', '#9a3412');
        this.buildBuilding(187, 301, 199, 312, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 193, y: 301 }], '船舶修理棚', '#78350f');
        this.buildBuilding(116, 301, 130, 313, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 123, y: 301 }], '魚貨加工廠', '#713f12');
        this.buildBuilding(138, 298, 152, 310, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 145, y: 298 }], '漁民住宅', '#854d0e');
        this.buildBuilding(160, 300, 174, 312, TILE_TYPES.STORE_FLOOR, [{ x: 167, y: 300 }], '漁市拍賣場', '#0369a1');
        this.buildBuilding(181, 287, 195, 299, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 188, y: 299 }], '冷藏倉庫', '#475569');
        const harborDoors = [[122, 289], [145, 283], [168, 295], [191, 285], [193, 301], [123, 301], [145, 298], [167, 300], [188, 299]];
        for (const [doorX, doorY] of harborDoors) {
            let x = doorX, y = doorY;
            while (y < 314) {
                if (![TILE_TYPES.WALL, TILE_TYPES.DOORWAY].includes(this.grid[x]?.[y])) this.grid[x][y] = TILE_TYPES.DIRT_PATH;
                y++;
            }
            for (let dx = -1; dx <= 1; dx++) if (this.grid[doorX + dx]?.[314] !== undefined) this.grid[doorX + dx][314] = TILE_TYPES.DIRT_PATH;
        }
        for (const [x, y] of [[109, 294], [110, 295], [111, 296], [126, 296], [147, 291], [174, 300], [180, 296], [199, 298]]) {
            if (![TILE_TYPES.WALL, TILE_TYPES.DOORWAY].includes(this.grid[x]?.[y])) this.grid[x][y] = TILE_TYPES.DIRT_PATH;
        }
        // 連接漁市的寬木碼頭與兩條支棧橋。
        for (let x = 142; x <= 172; x++) {
            for (let y = 314; y <= 319; y++) this.grid[x][y] = TILE_TYPES.BRIDGE;
        }
        for (const x of [130, 148, 166, 184, 194]) {
            for (let y = 320; y <= 332; y++) this.grid[x][y] = TILE_TYPES.BRIDGE;
        }
        for (let x = 124; x <= 140; x++) for (let y = 314; y <= 319; y++) this.grid[x][y] = TILE_TYPES.BRIDGE;
        for (let x = 174; x <= 200; x++) for (let y = 314; y <= 319; y++) this.grid[x][y] = TILE_TYPES.BRIDGE;
        // 廢棄貨輪與漁船擱淺在防波堤外，可用板手或電焊槍拆解。
        for (const [type, x, y] of [['ship_wreck', 199, 348], ['fishing_boat', 139, 347]]) {
            this.grid[x][y] = TILE_TYPES.INDUSTRIAL_MACHINE;
            this.scenery.push({ type, x, y, groundTile: TILE_TYPES.OCEAN, isoDepth: IsoEngine.getDepth(x, y, 1.0) });
        }
        for (let y = 286; y <= 295; y++) this.grid[122][y] = TILE_TYPES.DIRT_PATH;

        // 北境圍牆已拆除，城市與森林、山區可直接相連。

        // 清出每個入口外的短通道，避免樹木、石塊與廢車擋住出入。
        for (const building of this.buildings) for (const door of building.doors || []) {
            for (let x = door.x - 2; x <= door.x + 2; x++) for (let y = door.y - 2; y <= door.y + 2; y++) {
                if (![TILE_TYPES.TREE, TILE_TYPES.ROCK, TILE_TYPES.CAR_WRECK, TILE_TYPES.INDUSTRIAL_MACHINE].includes(this.grid[x]?.[y])) continue;
                this.scenery = this.scenery.filter(prop => prop.x !== x || prop.y !== y);
                this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => tree.x !== x || tree.y !== y);
                const isDesert = x >= 4 && x <= 105 && y >= 160 && y <= 318;
                const isPrairie = (x >= 12 && x <= 94 && y >= 112 && y <= 228) || (x >= 120 && x <= 169 && y >= 82 && y <= 158);
                const isForest = (x >= 6 && x <= 22 && y >= 21 && y <= 166) ||
                    (x >= 92 && x <= 128 && y >= 8 && y <= 112) ||
                    (x >= 108 && x <= 188 && y >= 48 && y <= 158) ||
                    (x >= 140 && x <= 220 && y >= 142 && y <= 222) ||
                    (x >= 176 && x <= 272 && y >= 96 && y <= 276);
                this.grid[x][y] = isDesert ? TILE_TYPES.DESERT : (isPrairie ? TILE_TYPES.GRASSLAND : (isForest ? TILE_TYPES.FOREST_FLOOR : TILE_TYPES.GRASS_RUBBLE));
            }
        }

        // 高樓與大型超市設置可循環通往不同樓層的樓梯間。
        this.stairwells = [];
        this.createMultiFloorLayouts();

        const buildingFloors = new Set([
            TILE_TYPES.STORE_FLOOR, TILE_TYPES.CLINIC_FLOOR, TILE_TYPES.POLICE_FLOOR,
            TILE_TYPES.WORKSHOP_FLOOR, TILE_TYPES.RESIDENTIAL_FLOOR, TILE_TYPES.MILITARY_FLOOR,
            TILE_TYPES.SUBURB_FLOOR, TILE_TYPES.SAND_CITY_FLOOR
        ]);
        this.scenery = this.scenery.filter(prop => !buildingFloors.has(this.grid[prop.x]?.[prop.y]) &&
            ![TILE_TYPES.WALL, TILE_TYPES.DOORWAY].includes(this.grid[prop.x]?.[prop.y]));
        this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => this.grid[tree.x]?.[tree.y] === TILE_TYPES.TREE);
        this.translateLegacyWorld(100, 220);
        this.generateRebuiltRegions();
        this.createMultiFloorLayouts();
        this.repairRiverBuildingOverlaps();
        this.repairBuildingEntrances();
        this.applyBiomeTransitionSmoothing();
        // The starter suite begins with its partition door shut; E opens it.
        const starterDoor = this.buildings.find(building => building.name === '市區倖存者公寓')?.doors
            .find(door => door.x === 128 && door.y === 273);
        if (starterDoor) {
            starterDoor.tiles = [{ x: 128, y: 273 }, { x: 129, y: 273 }];
            this.grid[128][273] = TILE_TYPES.CLOSED_DOOR;
            this.setWall(129, 273);
            this.walls = this.walls.filter(wall => wall.x !== 128 || wall.y !== 273);
            this.closedDoorKeys.add('128,273');
        }
        this.ensureStarterApartmentExit();
        for (let x = 0; x < this.cols; x++) {
            this.setWall(x, 0);
            this.setWall(x, this.rows - 1);
        }
        for (let y = 0; y < this.rows; y++) {
            this.setWall(0, y);
            this.setWall(this.cols - 1, y);
        }
        this.buildRoomIndex();
    }

    repairBuildingEntrances() {
        const blocked = new Set([TILE_TYPES.RIVER, TILE_TYPES.LAKE, TILE_TYPES.OCEAN]);
        for (const building of this.buildings) for (const door of building.doors || []) {
            const tiles = door.tiles || [{ x: door.x, y: door.y }];
            const validPath = (x, y, dx, dy) => {
                for (let step = 1; step <= 4; step++) {
                    const px = x + dx * step, py = y + dy * step;
                    if (this.buildings.some(other => other.id !== building.id && px >= other.x1 && px <= other.x2 && py >= other.y1 && py <= other.y2)) return false;
                    if (blocked.has(this.grid[px]?.[py])) return false;
                }
                return true;
            };
            const currentSides = [
                [0, -1, door.y <= building.y1 + 1], [0, 1, door.y >= building.y2 - 1],
                [-1, 0, door.x <= building.x1 + 1], [1, 0, door.x >= building.x2 - 1]
            ].filter(side => side[2]);
            const doorwayOverlapped = tiles.some(tile => this.buildings.some(other => other.id !== building.id && tile.x >= other.x1 && tile.x <= other.x2 && tile.y >= other.y1 && tile.y <= other.y2));
            if (!doorwayOverlapped && currentSides.some(([dx, dy]) => validPath(door.x, door.y, dx, dy))) continue;
            const candidates = [];
            for (let x = building.x1 + 2; x <= building.x2 - 2; x++) {
                candidates.push({ x, y: building.y1, dx: 0, dy: -1 }, { x, y: building.y2, dx: 0, dy: 1 });
            }
            for (let y = building.y1 + 2; y <= building.y2 - 2; y++) {
                candidates.push({ x: building.x1, y, dx: -1, dy: 0 }, { x: building.x2, y, dx: 1, dy: 0 });
            }
            const candidate = candidates.filter(c => validPath(c.x, c.y, c.dx, c.dy))
                .sort((a, b) => Math.hypot(a.x - door.x, a.y - door.y) - Math.hypot(b.x - door.x, b.y - door.y))[0];
            if (!candidate) continue;
            for (const tile of tiles) this.setWall(tile.x, tile.y);
            door.x = candidate.x; door.y = candidate.y; door.tiles = undefined;
            this.addDoor(door.x, door.y);
        }
    }

    repairRiverBuildingOverlaps() {
        const mainCenter = y => {
            const localY = y - 220;
            const bends = [[6, 155], [70, 120], [100, 95], [150, 95], [205, 72], [439, 72]];
            let i = 0;
            while (i < bends.length - 2 && localY > bends[i + 1][0]) i++;
            const [y0, x0] = bends[i], [y1, x1] = bends[i + 1];
            const t = Math.max(0, Math.min(1, (localY - y0) / (y1 - y0)));
            const smooth = t * t * (3 - 2 * t);
            return Math.round(x0 + (x1 - x0) * smooth + Math.sin(localY / 18) * 1.2) + 100;
        };
        const route = (centerAt, minY, maxY) => {
            let previous = Math.round(centerAt(minY));
            for (let y = minY; y <= maxY; y++) {
                const base = Math.round(centerAt(y));
                const candidates = [];
                for (let x = Math.max(3, base - 90); x <= Math.min(this.cols - 4, base + 90); x++) {
                    if (Math.abs(x - previous) > 2) continue;
                    let blocked = false;
                    for (let offset = -2; offset <= 2 && !blocked; offset++) {
                        const tx = x + offset, tile = this.grid[tx]?.[y];
                        if (tile === undefined || [TILE_TYPES.WALL, TILE_TYPES.DOORWAY, TILE_TYPES.STORE_FLOOR,
                            TILE_TYPES.CLINIC_FLOOR, TILE_TYPES.POLICE_FLOOR, TILE_TYPES.WORKSHOP_FLOOR,
                            TILE_TYPES.RESIDENTIAL_FLOOR, TILE_TYPES.MILITARY_FLOOR, TILE_TYPES.SUBURB_FLOOR,
                            TILE_TYPES.SAND_CITY_FLOOR].includes(tile) || this.buildings.some(b =>
                            tx >= b.x1 && tx <= b.x2 && y >= b.y1 && y <= b.y2)) blocked = true;
                    }
                    if (!blocked) candidates.push({ x, score: Math.abs(x - base) * 1.8 + Math.abs(x - previous) * 0.4 });
                }
                const center = candidates.sort((a, b) => a.score - b.score)[0]?.x ?? base;
                previous = center;
                for (let x = base - 3; x <= base + 3; x++) {
                    if (this.buildings.some(b => x >= b.x1 && x <= b.x2 && y >= b.y1 && y <= b.y2)) continue;
                    if ([TILE_TYPES.RIVER, TILE_TYPES.RIVER_BANK, TILE_TYPES.CANAL_BANK].includes(this.grid[x]?.[y])) this.grid[x][y] = TILE_TYPES.GRASS_RUBBLE;
                }
                for (let offset = -2; offset <= 2; offset++) {
                    const x = center + offset, inBuilding = this.buildings.some(b => x >= b.x1 && x <= b.x2 && y >= b.y1 && y <= b.y2);
                    if (inBuilding || [TILE_TYPES.WALL, TILE_TYPES.DOORWAY, TILE_TYPES.STORE_FLOOR,
                        TILE_TYPES.CLINIC_FLOOR, TILE_TYPES.POLICE_FLOOR, TILE_TYPES.WORKSHOP_FLOOR,
                        TILE_TYPES.RESIDENTIAL_FLOOR, TILE_TYPES.MILITARY_FLOOR, TILE_TYPES.SUBURB_FLOOR,
                        TILE_TYPES.SAND_CITY_FLOOR].includes(this.grid[x]?.[y])) continue;
                    const tile = Math.abs(offset) <= 1 ? TILE_TYPES.RIVER : TILE_TYPES.RIVER_BANK;
                    const oldTile = this.grid[x]?.[y];
                    if ([TILE_TYPES.ROAD, TILE_TYPES.BRIDGE].includes(oldTile)) this.grid[x][y] = Math.abs(offset) <= 1 ? TILE_TYPES.RIVER_BRIDGE : TILE_TYPES.BRIDGE;
                    else this.grid[x][y] = tile;
                }
            }
        };
        route(mainCenter, 226, this.rows - 2);
        route(y => 320 + Math.round(Math.sin((y - 220) / 19) * 10), 226, this.rows - 2);
    }

    applyBiomeTransitionSmoothing() {
        const palette = new Map([
            [TILE_TYPES.GRASSLAND, [82, 130, 57]], [TILE_TYPES.FOREST_FLOOR, [40, 70, 45]],
            [TILE_TYPES.WASTELAND, [145, 126, 82]], [TILE_TYPES.DESERT, [192, 160, 98]],
            [TILE_TYPES.SNOW, [203, 223, 241]], [TILE_TYPES.MOUNTAIN, [150, 166, 173]],
            [TILE_TYPES.GRASS_RUBBLE, [80, 103, 67]]
        ]);
        const natural = new Set(palette.keys());
        const mix = (a, b, t) => a.map((value, i) => Math.round(value * (1 - t) + b[i] * t));
        for (let x = 2; x < this.cols - 2; x++) for (let y = 2; y < this.rows - 2; y++) {
            const tile = this.grid[x]?.[y];
            if (!natural.has(tile)) continue;
            let neighbors = [], foreign = 0;
            for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
                if (!dx && !dy) continue;
                const adjacent = this.grid[x + dx]?.[y + dy];
                if (!natural.has(adjacent)) continue;
                neighbors.push(palette.get(adjacent));
                if (adjacent !== tile) foreign++;
            }
            if (!foreign) continue;
            const avg = neighbors.reduce((sum, color) => sum.map((value, i) => value + color[i]), [0, 0, 0]).map(value => Math.round(value / neighbors.length));
            const source = this.terrainBlendColors.get(`${x},${y}`) || `rgb(${palette.get(tile).join(',')})`;
            const parsed = source.startsWith('#') && source.length === 7
                ? [1, 3, 5].map(index => Number.parseInt(source.slice(index, index + 2), 16))
                : (source.match(/\d+/g)?.slice(0, 3).map(Number) || palette.get(tile));
            const weight = Math.min(0.58, 0.16 + foreign * 0.025);
            this.terrainBlendColors.set(`${x},${y}`, `rgb(${mix(parsed, avg, weight).join(',')})`);
        }
    }

    createMultiFloorLayouts() {
        this.stairwells = [];
        this.floorWalls = [];
        for (const building of this.buildings.filter(b => b.floorCount > 1)) {
            const up = { x: building.x1 + 2, y: building.y1 + 2 };
            // Keep the up and down landings side by side so the route is easy
            // to read and the player can deliberately choose either marker.
            const down = { x: Math.min(building.x2 - 2, up.x + 1), y: up.y };
            this.grid[up.x][up.y] = TILE_TYPES.STAIRS_UP;
            this.grid[down.x][down.y] = TILE_TYPES.STAIRS_DOWN;
            for (let floor = 0; floor < building.floorCount; floor++) {
                if (floor < building.floorCount - 1) this.stairwells.push({ ...up, buildingId: building.id, floorCount: building.floorCount, floor, toFloor: floor + 1, direction: 'up' });
                if (floor > 0) this.stairwells.push({ ...down, buildingId: building.id, floorCount: building.floorCount, floor, toFloor: floor - 1, direction: 'down' });
                if (floor === 0) continue;
                const horizontal = floor % 2 === 1;
                const midX = Math.floor((building.x1 + building.x2) / 2), midY = Math.floor((building.y1 + building.y2) / 2);
                if (horizontal) {
                    for (let x = building.x1 + 2; x < building.x2 - 1; x++) if (Math.abs(x - midX) > 1 && Math.abs(x - up.x) > 1 && Math.abs(x - down.x) > 1) this.floorWalls.push({ buildingId: building.id, floor, x, y: midY, height: ISO_CONFIG.WALL_HEIGHT * 0.72 });
                } else {
                    for (let y = building.y1 + 2; y < building.y2 - 1; y++) if (Math.abs(y - midY) > 1 && Math.abs(y - up.y) > 1 && Math.abs(y - down.y) > 1) this.floorWalls.push({ buildingId: building.id, floor, x: midX, y, height: ISO_CONFIG.WALL_HEIGHT * 0.72 });
                }
            }
        }
    }

    translateLegacyWorld(offsetX, offsetY) {
        const shifted = Array.from({ length: this.cols }, () => Array(this.rows).fill(TILE_TYPES.GRASS_RUBBLE));
        for (let x = 1; x < this.cols - 1; x++) for (let y = 1; y < this.rows - 1; y++) {
            const nx = x + offsetX, ny = y + offsetY;
            if (nx < this.cols - 1 && ny < this.rows - 1) shifted[nx][ny] = this.grid[x][y];
        }
        this.grid = shifted;
        this.walls = this.walls.filter(w => w.x > 0 && w.x < this.cols - 1 && w.y > 0 && w.y < this.rows - 1);
        for (const wall of this.walls) {
            wall.x += offsetX; wall.y += offsetY; wall.isoDepth = IsoEngine.getDepth(wall.x, wall.y, 0.5);
        }
        for (const building of this.buildings) {
            building.x1 += offsetX; building.x2 += offsetX;
            building.y1 += offsetY; building.y2 += offsetY;
            for (const door of building.doors || []) {
                door.x += offsetX; door.y += offsetY;
                for (const tile of door.tiles || []) { tile.x += offsetX; tile.y += offsetY; }
            }
            building.isoDepth = IsoEngine.getDepth((building.x1 + building.x2) / 2, (building.y1 + building.y2) / 2, 1.2);
        }
        for (const prop of this.scenery) {
            prop.x += offsetX; prop.y += offsetY;
            if (Number.isFinite(prop.isoDepth)) prop.isoDepth += offsetX + offsetY;
        }
        this.fruitTreeTiles = this.fruitTreeTiles.map(tree => ({ ...tree, x: tree.x + offsetX, y: tree.y + offsetY }));
        this.stairwells = this.stairwells.map(stair => ({ ...stair, x: stair.x + offsetX, y: stair.y + offsetY }));
        this.snowPineTiles = new Set([...this.snowPineTiles].map(key => {
            const [x, y] = key.split(',').map(Number);
            return `${x + offsetX},${y + offsetY}`;
        }));
        this.scenery = this.scenery.filter(prop => prop.x > 0 && prop.x < this.cols - 1 && prop.y > 0 && prop.y < this.rows - 1);
        this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => tree.x > 0 && tree.x < this.cols - 1 && tree.y > 0 && tree.y < this.rows - 1);
        this.buildingFacadeByTile.clear();
        for (const building of this.buildings) {
            for (let x = building.x1; x <= building.x2; x++) {
                this.buildingFacadeByTile.set(`${x},${building.y1}`, building);
                this.buildingFacadeByTile.set(`${x},${building.y2}`, building);
            }
            for (let y = building.y1; y <= building.y2; y++) {
                this.buildingFacadeByTile.set(`${building.x1},${y}`, building);
                this.buildingFacadeByTile.set(`${building.x2},${y}`, building);
            }
        }
    }

    translateSpawnedContainers(offsetX, offsetY) {
        const sawmillSlots = new Map([
            ['c_sawmill_lumber_shelf', [376, 204]], ['c_sawmill_tool_shelf', [376, 214]],
            ['c_sawmill_supply_shelf', [367, 216]], ['c_sawmill_sawbench', [367, 205]],
            ['c_sawmill_drying_stock', [421, 204]], ['c_sawmill_repair_rack', [371, 247]],
            ['c_sawmill_bunkhouse_locker', [428, 238]], ['c_sawmill_machine_parts', [402, 248]]
        ]);
        const baseSlots = new Map([
            ['c_desert_armory_rack', [29, 352]], ['c_desert_armory_locker', [33, 356]],
            ['c_desert_barracks_locker', [63, 355]], ['c_desert_barracks_footlocker', [64, 360]],
            ['c_desert_mess_rations', [64, 383]], ['c_desert_mess_medkit', [64, 387]],
            ['c_desert_maintenance_parts', [29, 386]]
        ]);
        const farmSlots = new Map([
            ['c_crop_corn_1', [195, 351]], ['c_crop_corn_2', [200, 351]], ['c_crop_corn_3', [204, 351]],
            ['c_well_nw', [187, 347]], ['c_barn_nw', [202, 348]], ['c_crop_pump_1', [250, 430]],
            ['c_crop_pump_2', [255, 430]], ['c_crop_wheat_1', [260, 430]], ['c_well_sw', [253, 418]],
            ['c_orchard_box', [331, 363]], ['c_well_ne', [374, 431]], ['c_farm_tool_rack', [197, 348]]
        ]);
        const mineSlots = new Map([
            ['c_mine_tools', [254, 88]], ['c_mine_supply', [249, 110]],
            ['c_mine_barracks', [276, 88]], ['c_mine_stockpile', [255, 112]]
        ]);
        for (const container of this.containers) {
            if (container.id.startsWith('c_') || container.id.startsWith('ice_lake_fish_') ||
                container.id.startsWith('port_fishing_') || container.id.startsWith('port_cargo_')) {
                container.x += offsetX; container.y += offsetY;
            }
            const sawmill = sawmillSlots.get(container.id);
            const base = baseSlots.get(container.id);
            const mine = mineSlots.get(container.id);
            const farm = farmSlots.get(container.id);
            if (sawmill) [container.x, container.y] = sawmill;
            if (base) [container.x, container.y] = base;
            if (mine) [container.x, container.y] = mine;
            if (farm) [container.x, container.y] = farm;
            if (container.id === 'c_timber_box') [container.x, container.y] = [369, 149];
        }
    }

    generateRebuiltRegions() {
        this.terrainBlendColors.clear();
        // 丟棄舊地圖上互不相連的河道與海岸格，之後重畫唯一連通的水系。
        const legacyWater = new Set([TILE_TYPES.RIVER, TILE_TYPES.RIVER_BANK, TILE_TYPES.CANAL_BANK,
            TILE_TYPES.BRIDGE, TILE_TYPES.RIVER_BRIDGE, TILE_TYPES.OCEAN]);
        for (let x = 1; x < this.cols - 1; x++) for (let y = 1; y < this.rows - 1; y++) {
            if (legacyWater.has(this.grid[x][y])) this.grid[x][y] = TILE_TYPES.GRASS_RUBBLE;
        }
        const protectedTiles = new Set([
            TILE_TYPES.WALL, TILE_TYPES.DOORWAY, TILE_TYPES.ROAD, TILE_TYPES.SIDEWALK, TILE_TYPES.DIRT_PATH,
            TILE_TYPES.STAIRS, TILE_TYPES.STORE_FLOOR, TILE_TYPES.CLINIC_FLOOR, TILE_TYPES.POLICE_FLOOR,
            TILE_TYPES.WORKSHOP_FLOOR, TILE_TYPES.RESIDENTIAL_FLOOR, TILE_TYPES.MILITARY_FLOOR,
            TILE_TYPES.SUBURB_FLOOR, TILE_TYPES.SAND_CITY_FLOOR, TILE_TYPES.FARMLAND_SOIL, TILE_TYPES.WET_SOIL,
            TILE_TYPES.PLAZA_PAVER, TILE_TYPES.CITY_PARK, TILE_TYPES.CONCRETE
        ]);
        const inBuilding = (x, y) => this.buildings.some(b => x >= b.x1 && x <= b.x2 && y >= b.y1 && y <= b.y2);
        const paint = (x, y, type) => {
            if (x < 1 || x >= this.cols - 1 || y < 1 || y >= this.rows - 1 || inBuilding(x, y)) return;
            const old = this.grid[x][y];
            if (protectedTiles.has(old) || [TILE_TYPES.RIVER, TILE_TYPES.RIVER_BANK, TILE_TYPES.CANAL_BANK,
                TILE_TYPES.BRIDGE, TILE_TYPES.RIVER_BRIDGE, TILE_TYPES.LAKE, TILE_TYPES.OCEAN].includes(old)) return;
            if ([TILE_TYPES.TREE, TILE_TYPES.ROCK].includes(old)) {
                this.scenery = this.scenery.filter(prop => prop.x !== x || prop.y !== y || !['tree', 'rock'].includes(prop.type));
                this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => tree.x !== x || tree.y !== y);
                this.snowPineTiles.delete(`${x},${y}`);
            }
            this.grid[x][y] = type;
        };
        const mixColor = (a, b, amount) => {
            const t = Math.max(0, Math.min(1, amount));
            const channel = (hex, shift) => parseInt(hex.slice(1 + shift, 3 + shift), 16);
            const values = [0, 2, 4].map(shift => Math.round(channel(a, shift) * (1 - t) + channel(b, shift) * t));
            return `#${values.map(value => value.toString(16).padStart(2, '0')).join('')}`;
        };
        const smooth = (a, b, value) => {
            const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
            return t * t * (3 - 2 * t);
        };
        const naturalTerrain = new Set([TILE_TYPES.FOREST_FLOOR, TILE_TYPES.GRASSLAND,
            TILE_TYPES.WASTELAND, TILE_TYPES.DESERT, TILE_TYPES.SNOW, TILE_TYPES.MOUNTAIN]);
        const clearDecor = (x1, x2, y1, y2) => {
            this.scenery = this.scenery.filter(prop => prop.x < x1 || prop.x > x2 || prop.y < y1 || prop.y > y2);
            this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => tree.x < x1 || tree.x > x2 || tree.y < y1 || tree.y > y2);
        };

        // 清除舊座標上的鋸木廠聚落，稍後在東側針葉林重新建造。
        const oldSawmillNames = new Set(['廢棄鋸木廠', '伐木工宿舍', '木材乾燥倉', '鋸片維修棚', '伐木場宿舍', '林場機具庫', '伐木林場小木屋']);
        const oldSawmillBuildings = this.buildings.filter(b => oldSawmillNames.has(b.name));
        for (const b of oldSawmillBuildings) {
            for (let x = b.x1; x <= b.x2; x++) for (let y = b.y1; y <= b.y2; y++) this.grid[x][y] = TILE_TYPES.GRASS_RUBBLE;
            this.walls = this.walls.filter(w => w.x < b.x1 || w.x > b.x2 || w.y < b.y1 || w.y > b.y2);
        }
        const oldSawmillIds = new Set(oldSawmillBuildings.map(b => b.id));
        this.buildings = this.buildings.filter(b => !oldSawmillIds.has(b.id));
        clearDecor(185, 320, 360, 435);

        const oldMineBuildings = this.buildings.filter(b => ['北境煤礦坑口', '礦務工具間', '礦工宿舍', '煤礦物資庫'].includes(b.name));
        for (const b of oldMineBuildings) {
            for (let x = b.x1; x <= b.x2; x++) for (let y = b.y1; y <= b.y2; y++) this.grid[x][y] = TILE_TYPES.GRASS_RUBBLE;
            this.walls = this.walls.filter(w => w.x < b.x1 || w.x > b.x2 || w.y < b.y1 || w.y > b.y2);
        }
        const oldMineIds = new Set(oldMineBuildings.map(b => b.id));
        this.buildings = this.buildings.filter(b => !oldMineIds.has(b.id));
        this.scenery = this.scenery.filter(prop => !['mine_entrance', 'coal_vein'].includes(prop.type));

        const oldFarmNames = new Set(['老農莊農舍', '紅色穀倉', '風車農舍', '農具棚', '果園農莊', '草原小農舍', '河畔農舍']);
        const oldFarmBuildings = this.buildings.filter(b => oldFarmNames.has(b.name));
        for (const b of oldFarmBuildings) {
            for (let x = b.x1; x <= b.x2; x++) for (let y = b.y1; y <= b.y2; y++) this.grid[x][y] = TILE_TYPES.GRASS_RUBBLE;
            this.walls = this.walls.filter(w => w.x < b.x1 || w.x > b.x2 || w.y < b.y1 || w.y > b.y2);
        }
        const oldFarmIds = new Set(oldFarmBuildings.map(b => b.id));
        this.buildings = this.buildings.filter(b => !oldFarmIds.has(b.id));
        for (const [x1, x2, y1, y2] of [[104, 116, 231, 236], [104, 116, 321, 326], [194, 206, 322, 326],
            [124, 139, 346, 353], [153, 170, 348, 358]]) {
            for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) this.grid[x][y] = TILE_TYPES.GRASS_RUBBLE;
        }

        // 由北向南建出雪山、針葉林、闊葉林、中央平原、沙漠過渡帶與南方雨林。
        for (let x = 1; x < this.cols - 1; x++) {
            const ridge = 76 + Math.round(Math.sin(x / 19) * 12 + Math.sin(x / 7) * 4);
            for (let y = 1; y < 152; y++) {
                if (y <= ridge) paint(x, y, TILE_TYPES.MOUNTAIN);
                else if (y <= ridge + 48) paint(x, y, TILE_TYPES.SNOW);
                if ([TILE_TYPES.MOUNTAIN, TILE_TYPES.SNOW].includes(this.grid[x][y]) && Math.abs(y - ridge) <= 7) {
                    this.terrainBlendColors.set(`${x},${y}`, mixColor('#8f9fa6', '#d3e3f2', smooth(ridge - 7, ridge + 7, y)));
                }
            }
        }

        const placeForest = (x1, x2, y1, y2, species, density = 0.18) => {
            for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) {
                const edge = Math.min(x - x1, x2 - x, y - y1, y2 - y);
                const noise = (Math.sin(x * 0.17 + y * 0.07) + Math.sin(y * 0.13 - x * 0.05) + 2) / 4;
                if (edge < 9 && noise > Math.max(0.15, edge / 11)) continue;
                paint(x, y, TILE_TYPES.FOREST_FLOOR);
                if (this.grid[x][y] === TILE_TYPES.FOREST_FLOOR && Math.random() < density) {
                    this.grid[x][y] = TILE_TYPES.TREE;
                    this.scenery.push({ type: 'tree', species, snowCovered: species === 'pine' && y < 155, x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
                    if (species === 'pine' && y < 155) this.snowPineTiles.add(`${x},${y}`);
                }
            }
        };
        placeForest(28, 498, 120, 270, 'pine', 0.2);
        placeForest(175, 430, 255, 332, 'broadleaf', 0.13);

        // 雪線以散落雪斑、覆雪針葉樹融入森林，闊葉林也逐步混入針葉林邊緣。
        for (let x = 28; x <= 498; x++) for (let y = 112; y <= 170; y++) {
            if (inBuilding(x, y)) continue;
            const blend = (Math.sin(x * 0.11 + y * 0.08) + Math.sin(y * 0.17 - x * 0.04) + 2) / 4;
            const tile = this.grid[x][y];
            if (tile === TILE_TYPES.FOREST_FLOOR && blend > 0.48) paint(x, y, TILE_TYPES.SNOW);
            else if (tile === TILE_TYPES.SNOW && blend > 0.72) paint(x, y, TILE_TYPES.FOREST_FLOOR);
            if (this.grid[x][y] === TILE_TYPES.TREE && y < 160) {
                this.snowPineTiles.add(`${x},${y}`);
                for (const prop of this.scenery) if (prop.x === x && prop.y === y && prop.type === 'tree') prop.snowCovered = true;
            } else if (this.grid[x][y] === TILE_TYPES.SNOW && blend < 0.26 && Math.random() < 0.13) {
                this.grid[x][y] = TILE_TYPES.TREE;
                this.snowPineTiles.add(`${x},${y}`);
                this.scenery.push({ type: 'tree', species: 'pine', snowCovered: true, x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
            }
            if ([TILE_TYPES.SNOW, TILE_TYPES.FOREST_FLOOR].includes(this.grid[x][y])) {
                this.terrainBlendColors.set(`${x},${y}`, mixColor('#c9dcf0', '#284b30', smooth(0.22, 0.8, blend)));
            }
        }
        for (let x = 175; x <= 430; x++) for (let y = 244; y <= 286; y++) {
            if (this.grid[x][y] !== TILE_TYPES.TREE) continue;
            const broadleafChance = Math.max(0, Math.min(1, (y - 244) / 42));
            for (const prop of this.scenery) {
                if (prop.x === x && prop.y === y && prop.type === 'tree' && Math.random() < broadleafChance) prop.species = 'broadleaf';
            }
        }

        // 沙地、荒原與草原以雜斑方式交疊，避免整齊的直線地形邊界。
        for (let x = 100; x <= 235; x++) for (let y = 390; y <= 500; y++) {
            if (inBuilding(x, y)) continue;
            const noise = (Math.sin(x * 0.13 + y * 0.09) + Math.sin(y * 0.16 - x * 0.05) + 2) / 4;
            const gradient = ((x - 100) / 135 + (y - 390) / 110) / 2 + (noise - 0.5) * 0.34;
            paint(x, y, gradient < 0.34 ? TILE_TYPES.DESERT : gradient < 0.69 ? TILE_TYPES.WASTELAND : TILE_TYPES.GRASSLAND);
        }
        for (let x = 155; x <= 450; x++) for (let y = 305; y <= 365; y++) {
            if (inBuilding(x, y)) continue;
            const noise = (Math.sin(x * 0.09 + y * 0.14) + Math.sin(y * 0.12 - x * 0.06) + 2) / 4;
            const forestEdge = 0.42 - ((y - 305) / 60) * 0.32 + (noise - 0.5) * 0.35;
            const tile = forestEdge > 0.42 ? TILE_TYPES.FOREST_FLOOR : TILE_TYPES.GRASSLAND;
            paint(x, y, tile);
            if (tile === TILE_TYPES.FOREST_FLOOR && this.grid[x][y] === TILE_TYPES.FOREST_FLOOR && Math.random() < 0.07) {
                this.grid[x][y] = TILE_TYPES.TREE;
                this.scenery.push({ type: 'tree', species: 'broadleaf', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
            }
        }
        // 草原漸變成南方雨林，樹木由稀疏逐步增加。
        for (let x = 1; x < this.cols - 1; x++) for (let y = 480; y <= 525; y++) {
            if (inBuilding(x, y)) continue;
            const noise = (Math.sin(x * 0.12 + y * 0.1) + Math.sin(y * 0.19 - x * 0.04) + 2) / 4;
            const forestWeight = Math.max(0, Math.min(1, (y - 486) / 34 + (noise - 0.5) * 0.45));
            const tile = forestWeight > 0.52 ? TILE_TYPES.FOREST_FLOOR : TILE_TYPES.GRASSLAND;
            paint(x, y, tile);
            if (tile === TILE_TYPES.FOREST_FLOOR && this.grid[x][y] === TILE_TYPES.FOREST_FLOOR && Math.random() < forestWeight * 0.2) {
                this.grid[x][y] = TILE_TYPES.TREE;
                this.scenery.push({ type: 'tree', species: 'broadleaf', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
            }
        }
        // 保留沙漠城鎮的沙地基底與城外緩衝沙丘。
        for (let x = 96; x <= 202; x++) for (let y = 438; y <= 516; y++) paint(x, y, TILE_TYPES.DESERT);

        // Reapply broad, noisy transition bands after the biome base pass above.
        // Low-frequency noise makes the joins rounded and patchy instead of straight.
        const terrainNoise = (x, y) => (Math.sin(x * 0.071 + y * 0.043) + Math.sin(y * 0.061 - x * 0.037) +
            Math.sin((x + y) * 0.029)) / 3;
        for (let x = 155; x <= 455; x++) for (let y = 300; y <= 382; y++) {
            if (inBuilding(x, y)) continue;
            const edge = 340 + 0.19 * (x - 180) + terrainNoise(x, y) * 24 + Math.sin(x / 19) * 5;
            const forestShare = Math.max(0, Math.min(1, (edge - y + 18) / 40));
            const patch = terrainNoise(x + 43, y - 12);
            const tile = forestShare > 0.64 + patch * 0.2 ? TILE_TYPES.FOREST_FLOOR
                : forestShare > 0.35 + patch * 0.15 ? TILE_TYPES.WASTELAND : TILE_TYPES.GRASSLAND;
            paint(x, y, tile);
            if (naturalTerrain.has(this.grid[x][y])) {
                const forestTint = smooth(0.18, 0.78, forestShare + patch * 0.05);
                const edgeTint = smooth(0.34, 0.68, forestShare + patch * 0.08);
                const grassToWaste = mixColor('#56883b', '#998457', edgeTint);
                this.terrainBlendColors.set(`${x},${y}`, mixColor(grassToWaste, '#284b30', forestTint));
            }
            if (tile === TILE_TYPES.FOREST_FLOOR && this.grid[x][y] === tile && Math.random() < 0.045) {
                this.grid[x][y] = TILE_TYPES.TREE;
                this.scenery.push({ type: 'tree', species: 'broadleaf', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
            }
        }
        for (let x = 84; x <= 254; x++) for (let y = 382; y <= 508; y++) {
            if (inBuilding(x, y)) continue;
            const desertEdge = 172 + 0.38 * (y - 430) + terrainNoise(x, y) * 26 + Math.sin(y / 14) * 8;
            const side = x - desertEdge;
            const patch = terrainNoise(x - 28, y + 19);
            const tile = side < -25 + patch * 12 ? TILE_TYPES.DESERT
                : side < 13 + patch * 16 ? TILE_TYPES.WASTELAND : TILE_TYPES.GRASSLAND;
            paint(x, y, tile);
            if (naturalTerrain.has(this.grid[x][y])) {
                const intoGrass = smooth(-28, 26, side + patch * 10);
                const fromSand = smooth(-62, -18, side + patch * 7);
                const sandToWaste = mixColor('#c3a265', '#938052', fromSand);
                this.terrainBlendColors.set(`${x},${y}`, mixColor(sandToWaste, '#54813a', intoGrass));
            }
        }
        for (let x = 1; x < this.cols - 1; x++) for (let y = 474; y <= 535; y++) {
            if (inBuilding(x, y)) continue;
            const rainforestEdge = 520 + Math.sin(x / 27) * 8 + terrainNoise(x, y) * 12;
            const dense = Math.max(0, Math.min(1, (y - rainforestEdge + 20) / 35));
            const tile = dense > 0.58 ? TILE_TYPES.FOREST_FLOOR : TILE_TYPES.GRASSLAND;
            paint(x, y, tile);
            if (naturalTerrain.has(this.grid[x][y])) {
                this.terrainBlendColors.set(`${x},${y}`, mixColor('#56883b', '#1f482d', smooth(0.08, 0.92, dense)));
            }
            if (tile === TILE_TYPES.FOREST_FLOOR && this.grid[x][y] === tile && Math.random() < dense * 0.16) {
                this.grid[x][y] = TILE_TYPES.TREE;
                this.scenery.push({ type: 'tree', species: 'broadleaf', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
            }
        }
        // Restore a rounded, broken-edged sandy basin around the desert settlement.
        for (let x = 94; x <= 204; x++) for (let y = 434; y <= 522; y++) {
            const shape = ((x - 150) / 56) ** 2 + ((y - 478) / 43) ** 2;
            if (shape < 1 + terrainNoise(x, y) * 0.08) {
                paint(x, y, TILE_TYPES.DESERT);
                this.terrainBlendColors.delete(`${x},${y}`);
            }
        }
        for (const [x, y] of [[103, 450], [115, 474], [145, 444], [183, 453], [196, 468],
            [103, 489], [120, 507], [151, 514], [177, 502], [194, 489], [89, 467], [205, 479]]) {
            if (inBuilding(x, y) || this.grid[x]?.[y] !== TILE_TYPES.DESERT) continue;
            this.scenery.push({ type: 'rubble', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.25) });
        }

        // 北方山地煤礦移入高山南麓，礦道只深入山壁，不開出穿越山脊的缺口。
        this.buildBuilding(225, 83, 239, 96, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 232, y: 96 }], '北境煤礦坑口', '#475569');
        this.buildBuilding(247, 83, 261, 96, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 254, y: 96 }], '礦務工具間', '#78350f');
        this.buildBuilding(269, 83, 283, 96, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 276, y: 96 }], '礦工宿舍', '#854d0e');
        this.buildBuilding(242, 105, 258, 117, TILE_TYPES.STORE_FLOOR, [{ x: 250, y: 105 }], '煤礦物資庫', '#334155');
        for (let y = 96; y <= 108; y++) this.grid[232][y] = TILE_TYPES.DIRT_PATH;
        this.scenery.push({ type: 'mine_entrance', x: 232, y: 82, isoDepth: IsoEngine.getDepth(232, 82, 0.7) });
        for (const [x, y] of [[211, 94], [218, 108], [224, 119], [266, 106], [279, 114], [290, 101], [205, 128], [270, 127]]) {
            this.grid[x][y] = TILE_TYPES.ROCK;
            this.scenery.push({ type: 'coal_vein', resourceType: 'coal', x, y, groundTile: TILE_TYPES.MOUNTAIN, isoDepth: IsoEngine.getDepth(x, y, 0.4) });
        }

        // 林場作業腹地清出寬敞空地，只在廠區周邊保留針葉林。
        for (let x = 350; x <= 445; x++) for (let y = 190; y <= 270; y++) {
            if (inBuilding(x, y)) continue;
            this.grid[x][y] = TILE_TYPES.FOREST_FLOOR;
        }
        clearDecor(350, 445, 190, 270);

        // 西側荒漠、東西交界荒原、中央河谷農業平原及南方稀疏草原。
        for (let x = 1; x <= 178; x++) for (let y = 278; y <= 478; y++) {
            const east = 158 + Math.round(Math.sin(y / 18) * 12 + Math.sin(y / 7) * 4);
            if (x <= east) paint(x, y, TILE_TYPES.DESERT);
        }
        for (let x = 125; x <= 222; x++) for (let y = 400; y <= 485; y++) paint(x, y, TILE_TYPES.WASTELAND);
        for (let x = 180; x <= 430; x++) for (let y = 335; y <= 458; y++) paint(x, y, TILE_TYPES.GRASSLAND);
        for (let x = 1; x < this.cols - 1; x++) for (let y = 474; y <= 500; y++) paint(x, y, TILE_TYPES.GRASSLAND);
        placeForest(1, 498, 500, 558, 'broadleaf', 0.29);

        // 沙漠舊城落在連續沙地中，北側河谷農場則保留在草原平原。
        for (let x = 112; x <= 178; x++) for (let y = 448; y <= 492; y++) paint(x, y, TILE_TYPES.DESERT);

        // 中央城市東側街區與河畔新建築，接合原有市中心道路。
        this.buildBuilding(238, 247, 252, 265, TILE_TYPES.STORE_FLOOR, [{ x: 245, y: 265 }], '河畔大型超市', '#0369a1', 108);
        this.buildBuilding(263, 245, 277, 263, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 270, y: 263 }], '河畔高樓 A', '#7c2d12', 144);
        this.buildBuilding(285, 271, 299, 289, TILE_TYPES.POLICE_FLOOR, [{ x: 292, y: 271 }], '河畔商辦大樓', '#334155', 126);
        this.buildBuilding(258, 292, 272, 309, TILE_TYPES.STORE_FLOOR, [{ x: 265, y: 292 }], '河畔社區超市', '#0284c7');
        for (let x = 205; x <= 310; x++) this.grid[x][279] = TILE_TYPES.ROAD;
        for (let y = 250; y <= 310; y++) this.grid[306][y] = TILE_TYPES.ROAD;

        // Grow the northern urban district with a compact, uneven mix of shops,
        // clinics, apartments, offices, and service buildings.
        this.buildBuilding(108, 207, 120, 220, TILE_TYPES.STORE_FLOOR, [{ x: 114, y: 220 }], '北城街角超市', '#0369a1');
        this.buildBuilding(127, 201, 141, 215, TILE_TYPES.POLICE_FLOOR, [{ x: 134, y: 215 }], '北城行政辦公樓', '#334155', 96);
        this.buildBuilding(148, 208, 161, 222, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 154, y: 222 }], '北城公寓 A', '#7c2d12', 120);
        this.buildBuilding(168, 201, 181, 215, TILE_TYPES.STORE_FLOOR, [{ x: 174, y: 215 }], '北城百貨商店', '#0284c7');
        this.buildBuilding(188, 207, 203, 222, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 195, y: 222 }], '北城高樓 B', '#7c2d12', 144);
        this.buildBuilding(210, 216, 223, 230, TILE_TYPES.CLINIC_FLOOR, [{ x: 216, y: 230 }], '北城社區診所', '#0d9488');
        this.buildBuilding(111, 229, 124, 242, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 117, y: 242 }], '北城公寓 B', '#92400e', 108);
        this.buildBuilding(132, 228, 145, 241, TILE_TYPES.STORE_FLOOR, [{ x: 138, y: 241 }], '北城五金店', '#0369a1');
        this.buildBuilding(153, 229, 166, 242, TILE_TYPES.POLICE_FLOOR, [{ x: 160, y: 242 }], '北城消防分隊', '#475569');
        this.buildBuilding(175, 230, 189, 243, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 182, y: 243 }], '北城公寓 C', '#92400e', 108);

        // Dense downtown infill: packed apartments and towers separated by narrow walkable lanes.
        const urbanInfill = [
            [139, 260, 146, 272, TILE_TYPES.RESIDENTIAL_FLOOR, '市中心窄巷公寓 A', '#7c2d12', 120],
            [165, 260, 172, 272, TILE_TYPES.STORE_FLOOR, '市中心街角商場', '#0369a1', 96],
            [189, 260, 200, 272, TILE_TYPES.RESIDENTIAL_FLOOR, '市中心高樓 C', '#7c2d12', 156],
            [204, 260, 216, 272, TILE_TYPES.POLICE_FLOOR, '市中心金融大樓', '#334155', 168],
            [109, 307, 120, 320, TILE_TYPES.RESIDENTIAL_FLOOR, '市中心公寓 D', '#92400e', 108],
            [140, 307, 151, 320, TILE_TYPES.STORE_FLOOR, '市中心商業大樓', '#0369a1', 132],
            [164, 307, 176, 320, TILE_TYPES.RESIDENTIAL_FLOOR, '市中心高樓 E', '#7c2d12', 156],
            [189, 307, 200, 320, TILE_TYPES.CLINIC_FLOOR, '市中心醫療大樓', '#0d9488', 120]
        ];
        for (const [x1, y1, x2, y2, floor, name, roof, height] of urbanInfill) {
            this.buildBuilding(x1, y1, x2, y2, floor, [{ x: Math.floor((x1 + x2) / 2), y: y2 }], name, roof, height);
        }

        // Divide selected towers into connected interior rooms on every floor.
        // A doorway in each partition keeps the original stair route accessible.
        for (const building of this.buildings.filter(b => b.floorCount >= 3 && b.x2 - b.x1 >= 10)) {
            const splitY = Math.floor((building.y1 + building.y2) / 2);
            this.addPartition(building.x1 + 1, splitY, building.x2 - 1, splitY,
                { x: building.x1 + 2, y: splitY });
        }

        // Downtown paving and gently winding streets connect dense blocks and plazas.
        const cityGround = (x, y, type) => {
            if (inBuilding(x, y) || this.grid[x]?.[y] === undefined ||
                [TILE_TYPES.WALL, TILE_TYPES.DOORWAY, TILE_TYPES.RIVER, TILE_TYPES.RIVER_BANK,
                    TILE_TYPES.CANAL_BANK, TILE_TYPES.BRIDGE, TILE_TYPES.RIVER_BRIDGE].includes(this.grid[x][y])) return;
            this.grid[x][y] = type;
        };
        for (let x = 112; x <= 326; x++) {
            const avenueY = 278 + Math.round(Math.sin(x / 29) * 3 + Math.sin(x / 11) * 1.5);
            const crossY = 250 + Math.round(Math.sin(x / 34) * 4);
            for (let offset = -2; offset <= 2; offset++) {
                cityGround(x, avenueY + offset, Math.abs(offset) === 2 ? TILE_TYPES.SIDEWALK : TILE_TYPES.ROAD);
                if (x % 2 === 0) cityGround(x, crossY + offset, Math.abs(offset) === 2 ? TILE_TYPES.SIDEWALK : TILE_TYPES.ROAD);
            }
        }
        for (let y = 238; y <= 326; y++) {
            const avenueX = 306 + Math.round(Math.sin(y / 21) * 3);
            const crossX = 220 + Math.round(Math.sin(y / 17) * 4);
            for (let offset = -2; offset <= 2; offset++) {
                cityGround(avenueX + offset, y, Math.abs(offset) === 2 ? TILE_TYPES.SIDEWALK : TILE_TYPES.ROAD);
                if (y % 2 === 0) cityGround(crossX + offset, y, Math.abs(offset) === 2 ? TILE_TYPES.SIDEWALK : TILE_TYPES.ROAD);
            }
        }
        // Add broad, light-gray concrete forecourts between the dense blocks.
        const urbanSceneryTiles = new Set(this.scenery.map(prop => `${prop.x},${prop.y}`));
        for (let x = 104; x <= 326; x++) for (let y = 232; y <= 330; y++) {
            if (this.grid[x]?.[y] !== TILE_TYPES.GRASS_RUBBLE || inBuilding(x, y)) continue;
            if (urbanSceneryTiles.has(`${x},${y}`)) continue;
            const plazaPatch = (x >= 124 && x <= 135 && y >= 252 && y <= 271) ||
                (x >= 176 && x <= 187 && y >= 282 && y <= 300) ||
                (x >= 218 && x <= 231 && y >= 258 && y <= 274) ||
                (x >= 274 && x <= 286 && y >= 300 && y <= 314);
            if (plazaPatch) this.grid[x][y] = TILE_TYPES.CONCRETE;
        }
        for (let x = 103; x <= 229; x++) {
            const northStreet = 224 + Math.round(Math.sin(x / 18) * 2 + Math.sin(x / 7) * 1);
            for (let offset = -2; offset <= 2; offset++) {
                cityGround(x, northStreet + offset, Math.abs(offset) === 2 ? TILE_TYPES.SIDEWALK : TILE_TYPES.ROAD);
            }
        }
        for (let x = 105; x <= 213; x++) {
            for (const streetY of [301, 324]) for (let offset = -2; offset <= 2; offset++) {
                cityGround(x, streetY + offset, Math.abs(offset) === 2 ? TILE_TYPES.SIDEWALK : TILE_TYPES.ROAD);
            }
        }
        for (let y = 198; y <= 247; y++) {
            const localStreet = 124 + Math.round(Math.sin(y / 9) * 2);
            for (let offset = -2; offset <= 2; offset++) {
                cityGround(localStreet + offset, y, Math.abs(offset) === 2 ? TILE_TYPES.SIDEWALK : TILE_TYPES.ROAD);
            }
        }
        for (const [cx, cy, rx, ry] of [
            [246, 239, 13, 8], [283, 307, 11, 7], [190, 258, 9, 7],
            [151, 274, 8, 5], [195, 274, 8, 5], [151, 303, 9, 5], [194, 303, 9, 5]
        ]) {
            for (let x = cx - rx; x <= cx + rx; x++) for (let y = cy - ry; y <= cy + ry; y++) {
                const shape = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
                if (shape < 1 + Math.sin(x * 0.13 + y * 0.09) * 0.08) cityGround(x, y, TILE_TYPES.CONCRETE);
            }
        }

        // 雪地與針葉林邊緣的小木屋，進屋可避寒休息。
        for (const [x, y, name] of [[82, 132, '雪線巡守小屋'], [365, 145, '北境林間小屋'], [452, 205, '東境伐木工小屋']]) {
            this.buildBuilding(x, y, x + 9, y + 7, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: x + 4, y: y + 7 }], name, '#713f12');
        }

        // 把廢棄鋸木廠完整搬到東側針葉林，包含宿舍、乾燥倉、維修棚與機具。
        this.buildBuilding(362, 201, 381, 219, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 371, y: 219 }], '廢棄鋸木廠', '#713f12');
        this.addPartition(362, 210, 381, 210, { x: 371, y: 210 });
        this.buildBuilding(394, 211, 408, 225, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 401, y: 225 }], '伐木工宿舍', '#854d0e');
        this.buildBuilding(414, 196, 430, 212, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 421, y: 212 }], '木材乾燥倉', '#78350f');
        this.buildBuilding(364, 239, 379, 253, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 371, y: 239 }], '鋸片維修棚', '#475569');
        this.buildBuilding(395, 241, 410, 256, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 402, y: 241 }], '林場機具庫', '#475569');
        this.buildBuilding(421, 231, 435, 245, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 428, y: 231 }], '伐木場宿舍', '#854d0e');
        for (let y = 219; y <= 265; y++) this.grid[389][y] = TILE_TYPES.DIRT_PATH;
        for (let x = 371; x <= 389; x++) this.grid[x][220] = TILE_TYPES.DIRT_PATH;
        for (let x = 371; x <= 389; x++) this.grid[x][238] = TILE_TYPES.DIRT_PATH;
        for (let x = 389; x <= 402; x++) this.grid[x][240] = TILE_TYPES.DIRT_PATH;
        for (let x = 389; x <= 428; x++) this.grid[x][230] = TILE_TYPES.DIRT_PATH;
        for (let y = 213; y <= 230; y++) this.grid[421][y] = TILE_TYPES.DIRT_PATH;
        for (const [type, x, y] of [['crane', 439, 207], ['industrial_machine', 385, 246],
            ['timber_stack', 386, 225], ['timber_stack', 406, 231], ['timber_stack', 386, 257], ['timber_stack', 429, 221]]) {
            this.grid[x][y] = TILE_TYPES.INDUSTRIAL_MACHINE;
            this.scenery.push({ type, x, y, groundTile: TILE_TYPES.FOREST_FLOOR, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
        }

        // 西側沙漠軍事基地：直線圍牆包住水泥院區，保留車輛和人員出入口。
        this.buildBuilding(20, 345, 36, 360, TILE_TYPES.MILITARY_FLOOR, [{ x: 28, y: 360 }], '荒漠基地武器庫', '#334155');
        this.buildBuilding(55, 350, 71, 365, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: 63, y: 365 }], '荒漠基地宿舍', '#64748b');
        this.buildBuilding(23, 379, 39, 394, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 31, y: 379 }], '荒漠基地維修棚', '#475569');
        this.buildBuilding(57, 376, 73, 391, TILE_TYPES.WORKSHOP_FLOOR, [{ x: 65, y: 376 }], '荒漠基地伙房', '#92400e');
        for (let x = 22; x <= 90; x++) {
            if (!(x >= 46 && x <= 53)) this.setWall(x, 338, 36);
            if (!(x >= 67 && x <= 75)) this.setWall(x, 409, 36);
        }
        for (let y = 342; y <= 405; y++) {
            this.setWall(18, y, 36);
            if (!(y >= 369 && y <= 376)) this.setWall(94, y, 36);
        }
        for (const [x, y] of [[19, 341], [20, 340], [21, 339], [91, 339], [92, 340], [93, 341],
            [19, 406], [20, 407], [21, 408], [91, 408], [92, 407], [93, 406]]) this.setWall(x, y, 34);
        for (let x = 24; x <= 88; x += 4) {
            if (!(x >= 46 && x <= 53)) this.scenery.push({ type: 'barbed_wire', x, y: 338, isoDepth: IsoEngine.getDepth(x, 338, 0.72) });
            if (!(x >= 67 && x <= 75)) this.scenery.push({ type: 'barbed_wire', x, y: 409, isoDepth: IsoEngine.getDepth(x, 409, 0.72) });
        }
        for (let y = 346; y <= 402; y += 4) {
            this.scenery.push({ type: 'barbed_wire', x: 18, y, isoDepth: IsoEngine.getDepth(18, y, 0.72) });
            if (!(y >= 369 && y <= 376)) this.scenery.push({ type: 'barbed_wire', x: 94, y, isoDepth: IsoEngine.getDepth(94, y, 0.72) });
        }
        for (let x = 20; x <= 90; x++) for (let y = 340; y <= 405; y++) {
            if (inBuilding(x, y) || this.grid[x][y] === TILE_TYPES.WALL ||
                [TILE_TYPES.CAR_WRECK, TILE_TYPES.INDUSTRIAL_MACHINE].includes(this.grid[x][y])) continue;
            this.grid[x][y] = TILE_TYPES.CONCRETE;
        }
        for (const [x1, y1, x2, y2] of [[28, 362, 64, 362], [30, 390, 68, 390], [47, 354, 47, 398]]) {
            const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
            for (let i = 0; i <= steps; i++) {
                const x = Math.round(x1 + (x2 - x1) * i / Math.max(steps, 1));
                const y = Math.round(y1 + (y2 - y1) * i / Math.max(steps, 1));
                if (!inBuilding(x, y) && this.grid[x][y] !== TILE_TYPES.WALL) this.grid[x][y] = TILE_TYPES.ROAD;
            }
        }
        for (const [type, x, y] of [['car_wreck', 45, 352], ['generator_wreck', 81, 372], ['industrial_machine', 45, 387], ['car_wreck', 80, 399]]) {
            this.grid[x][y] = type === 'car_wreck' ? TILE_TYPES.CAR_WRECK : TILE_TYPES.INDUSTRIAL_MACHINE;
            this.scenery.push({ type, x, y, groundTile: TILE_TYPES.DESERT, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
        }

        // 中央平原農舍、村落與可耕種田地。
        const farms = [
            { x: 190, y: 342, name: '河谷西側農舍' }, { x: 325, y: 355, name: '河谷東側農莊' },
            { x: 245, y: 414, name: '南平原村落' }, { x: 365, y: 425, name: '東南草原農場' }
        ];
        for (const farm of farms) {
            const { x, y, name } = farm;
            this.buildBuilding(x, y, x + 8, y + 7, TILE_TYPES.RESIDENTIAL_FLOOR, [{ x: x + 4, y: y + 7 }], name, '#854d0e');
            for (let fx = x - 7; fx <= x + 15; fx++) for (let fy = y + 9; fy <= y + 18; fy++) {
                if (this.grid[fx]?.[fy] !== undefined && !inBuilding(fx, fy)) this.grid[fx][fy] = TILE_TYPES.FARMLAND_SOIL;
            }
            for (let fx = x - 7; fx <= x + 15; fx++) for (let fy = y + 14; fy <= y + 18; fy++) {
                if (this.grid[fx]?.[fy] === TILE_TYPES.FARMLAND_SOIL) this.grid[fx][fy] = TILE_TYPES.WET_SOIL;
            }
            for (let py = y + 7; py <= y + 9; py++) this.grid[x + 4][py] = TILE_TYPES.DIRT_PATH;
        }

        // 主河道自雪山穿過河畔城市與農業平原，最後直接流入南方海灣。
        const carveRiver = (points, canal = false) => {
            for (let segment = 0; segment < points.length - 1; segment++) {
                const [x1, y1] = points[segment], [x2, y2] = points[segment + 1];
                const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
                for (let step = 0; step <= steps; step++) {
                    const t = steps ? step / steps : 0;
                    const cx = Math.round(x1 + (x2 - x1) * t), cy = Math.round(y1 + (y2 - y1) * t);
                    for (let offset = -2; offset <= 2; offset++) {
                        const x = cx + offset;
                        if (x < 1 || x >= this.cols - 1 || cy >= this.rows - 1 || inBuilding(x, cy) ||
                            this.grid[x]?.[cy] === TILE_TYPES.MOUNTAIN || this.grid[x]?.[cy] === TILE_TYPES.LAKE ||
                            [TILE_TYPES.WALL, TILE_TYPES.DOORWAY].includes(this.grid[x]?.[cy])) continue;
                        const road = this.grid[x][cy] === TILE_TYPES.ROAD;
                        this.grid[x][cy] = road ? (Math.abs(offset) <= 1 ? TILE_TYPES.RIVER_BRIDGE : TILE_TYPES.BRIDGE)
                            : (Math.abs(offset) <= 1 ? TILE_TYPES.RIVER : (canal && cy >= 230 && cy <= 310 ? TILE_TYPES.CANAL_BANK : TILE_TYPES.RIVER_BANK));
                    }
                }
            }
        };
        carveRiver([[340, 1], [335, 105], [310, 180], [270, 225], [228, 270], [214, 350], [190, 440], [205, 505], [210, 560]], true);
        carveRiver([[390, 202], [365, 260], [330, 315], [282, 365], [236, 395], [202, 440]], false);

        // 南方海岸整體下移；港口碼頭保留在海岸線前，河道延伸到海面。
        for (let x = 0; x < this.cols; x++) {
            const shoreY = x >= 220 && x <= 305 ? 557 : 555 + Math.round(Math.sin(x / 31) * 7 + Math.sin(x / 13) * 3);
            for (let y = shoreY; y < this.rows - 1; y++) {
                if (![TILE_TYPES.RIVER, TILE_TYPES.RIVER_BANK, TILE_TYPES.CANAL_BANK,
                    TILE_TYPES.BRIDGE, TILE_TYPES.RIVER_BRIDGE].includes(this.grid[x][y])) this.grid[x][y] = TILE_TYPES.OCEAN;
            }
        }
        // 新港口木棧碼頭從南移後的岸線延伸入海。
        for (let x = 224; x <= 300; x++) for (let y = 534; y <= 539; y++) this.grid[x][y] = TILE_TYPES.BRIDGE;
        for (const x of [230, 248, 266, 284, 294]) for (let y = 540; y <= 552; y++) this.grid[x][y] = TILE_TYPES.BRIDGE;
        for (let y = 55; y < 555; y += 7) {
            const x = y < 220 ? 340 - Math.round(y * 0.3) : y < 450 ? 220 : 205;
            for (const side of [-1, 1]) {
                const px = x + side * (3 + Math.floor(Math.random() * 3));
                if (![TILE_TYPES.RIVER_BANK, TILE_TYPES.CANAL_BANK].includes(this.grid[px]?.[y])) continue;
                if (Math.random() < 0.5) this.scenery.push({ type: 'grass_tuft', x: px, y, isoDepth: IsoEngine.getDepth(px, y, 0.25) });
                if (Math.random() < 0.15) this.scenery.push({ type: 'tree', species: 'palm', x: px, y, isoDepth: IsoEngine.getDepth(px, y, 0.8) });
            }
        }
        // 新建房舍與廠房門口留出走道，避免森林植被或廢車堵門。
        for (const building of this.buildings) for (const door of building.doors || []) {
            for (let x = door.x - 2; x <= door.x + 2; x++) for (let y = door.y - 2; y <= door.y + 2; y++) {
                const tile = this.grid[x]?.[y];
                if (![TILE_TYPES.TREE, TILE_TYPES.ROCK, TILE_TYPES.CAR_WRECK, TILE_TYPES.INDUSTRIAL_MACHINE].includes(tile)) continue;
                this.scenery = this.scenery.filter(prop => prop.x !== x || prop.y !== y);
                this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => tree.x !== x || tree.y !== y);
                this.snowPineTiles.delete(`${x},${y}`);
                if (y >= 560) this.grid[x][y] = TILE_TYPES.OCEAN;
                else if (x <= 180 && y >= 278 && y <= 492) this.grid[x][y] = TILE_TYPES.DESERT;
                else if (y >= 335 && y < 500) this.grid[x][y] = TILE_TYPES.GRASSLAND;
                else if (y < 165) this.grid[x][y] = ((x * 7 + y * 11) % 4 === 0) ? TILE_TYPES.SNOW : TILE_TYPES.FOREST_FLOOR;
                else this.grid[x][y] = TILE_TYPES.FOREST_FLOOR;
            }
        }
        this.scenery = this.scenery.filter(prop =>
            !(prop.type === 'tree' && this.grid[prop.x]?.[prop.y] !== TILE_TYPES.TREE &&
                !(prop.species === 'palm' && [TILE_TYPES.RIVER_BANK, TILE_TYPES.CANAL_BANK].includes(this.grid[prop.x]?.[prop.y]))) &&
            !(prop.type === 'rock' && this.grid[prop.x]?.[prop.y] !== TILE_TYPES.ROCK));
        this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => this.grid[tree.x]?.[tree.y] === TILE_TYPES.TREE);
        for (const key of [...this.snowPineTiles]) {
            const [x, y] = key.split(',').map(Number);
            if (this.grid[x]?.[y] !== TILE_TYPES.TREE) this.snowPineTiles.delete(key);
        }

        // Collapsed towers spill reinforced concrete onto the streets and force detours.
        const collapsedSites = [
            { x: 160, y: 280, offsets: [[-1, 0], [0, 0], [1, 0], [0, 1]] },
            { x: 198, y: 250, offsets: [[0, -1], [0, 0], [1, 0], [0, 1]] },
            { x: 279, y: 279, offsets: [[-1, 0], [0, 0], [0, 1]] }
        ];
        for (const site of collapsedSites) {
            for (const [dx, dy] of site.offsets) {
                const x = site.x + dx, y = site.y + dy;
                if (inBuilding(x, y) || ![TILE_TYPES.ROAD, TILE_TYPES.SIDEWALK, TILE_TYPES.CONCRETE].includes(this.grid[x]?.[y])) continue;
                this.grid[x][y] = TILE_TYPES.ROCK;
            }
            this.scenery.push({
                type: 'collapsed_building', x: site.x, y: site.y,
                isoDepth: IsoEngine.getDepth(site.x, site.y, 0.85)
            });
        }

        // Make the urban ground read clearly as paved city: avenues remain dark
        // asphalt, while sidewalks and open lots become continuous light concrete.
        this.scenery = this.scenery.filter(prop => !(prop.type === 'tree' && prop.x >= 100 && prop.x <= 330 && prop.y >= 198 && prop.y <= 332));
        this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => tree.x < 100 || tree.x > 330 || tree.y < 198 || tree.y > 332);
        const finalUrbanSceneryTiles = new Set(this.scenery.map(prop => `${prop.x},${prop.y}`));
        for (let x = 100; x <= 330; x++) for (let y = 198; y <= 332; y++) {
            const tile = this.grid[x]?.[y];
            if (inBuilding(x, y) || finalUrbanSceneryTiles.has(`${x},${y}`)) continue;
            if ([TILE_TYPES.GRASS_RUBBLE, TILE_TYPES.GRASSLAND, TILE_TYPES.FOREST_FLOOR,
                TILE_TYPES.SIDEWALK, TILE_TYPES.TREE].includes(tile)) this.grid[x][y] = TILE_TYPES.CONCRETE;
        }

        // Damaged low-rise homes and larger collapsed towers leave visible rubble
        // piles that physically block a few city routes.
        const ruinedHomes = [
            { x: 128, y: 292, offsets: [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0]] },
            { x: 230, y: 242, offsets: [[-1, 0], [0, 0], [1, 0], [-1, 1], [1, 1]] },
            { x: 294, y: 312, offsets: [[-1, -1], [0, -1], [1, -1], [0, 0], [1, 0]] }
        ];
        for (const site of ruinedHomes) {
            for (const [dx, dy] of site.offsets) {
                const x = site.x + dx, y = site.y + dy;
                if (inBuilding(x, y) || this.grid[x]?.[y] === undefined) continue;
                if ([TILE_TYPES.RIVER, TILE_TYPES.RIVER_BANK, TILE_TYPES.OCEAN, TILE_TYPES.WALL,
                    TILE_TYPES.DOORWAY].includes(this.grid[x][y])) continue;
                this.grid[x][y] = TILE_TYPES.ROCK;
            }
            this.scenery.push({ type: 'damaged_house', x: site.x, y: site.y,
                isoDepth: IsoEngine.getDepth(site.x, site.y, 0.9) });
        }

        // Extend a paved route from every urban building entrance to the asphalt
        // network so doors and road segments do not end in isolated dirt tiles.
        const urbanStreetTiles = new Set([TILE_TYPES.ROAD, TILE_TYPES.SIDEWALK, TILE_TYPES.CONCRETE,
            TILE_TYPES.GRASS_RUBBLE, TILE_TYPES.GRASSLAND, TILE_TYPES.FOREST_FLOOR, TILE_TYPES.DOORWAY]);
        for (const building of this.buildings.filter(b => b.x1 >= 100 && b.x1 <= 330 && b.y1 >= 198 && b.y1 <= 332)) {
            for (const door of building.doors || []) {
                const isExterior = door.x === building.x1 || door.x === building.x2 || door.y === building.y1 || door.y === building.y2;
                if (!isExterior || this.grid[door.x]?.[door.y] !== TILE_TYPES.DOORWAY) continue;
                const start = `${door.x},${door.y}`, queue = [[door.x, door.y]], parent = new Map([[start, null]]);
                let destination = null;
                for (let head = 0; head < queue.length && head < 900; head++) {
                    const [x, y] = queue[head], key = `${x},${y}`;
                    if (key !== start && this.grid[x]?.[y] === TILE_TYPES.ROAD) { destination = key; break; }
                    for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
                        if (nx < 100 || nx > 330 || ny < 198 || ny > 332 || inBuilding(nx, ny)) continue;
                        const nextKey = `${nx},${ny}`;
                        if (parent.has(nextKey) || !urbanStreetTiles.has(this.grid[nx]?.[ny])) continue;
                        parent.set(nextKey, key); queue.push([nx, ny]);
                    }
                }
                if (!destination) continue;
                for (let key = destination; key && key !== start; key = parent.get(key)) {
                    const [x, y] = key.split(',').map(Number);
                    this.grid[x][y] = TILE_TYPES.ROAD;
                }
            }
        }

        // Join any asphalt segments left isolated by building placement.
        const roadUnvisited = new Set();
        for (let x = 100; x <= 330; x++) for (let y = 198; y <= 332; y++) {
            if (this.grid[x][y] === TILE_TYPES.ROAD) roadUnvisited.add(`${x},${y}`);
        }
        const roadComponents = [];
        while (roadUnvisited.size) {
            const seed = roadUnvisited.values().next().value;
            roadUnvisited.delete(seed);
            const component = [seed], queue = [seed];
            for (let head = 0; head < queue.length; head++) {
                const [x, y] = queue[head].split(',').map(Number);
                for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
                    const key = `${nx},${ny}`;
                    if (roadUnvisited.delete(key)) { component.push(key); queue.push(key); }
                }
            }
            roadComponents.push(component);
        }
        const connectedRoads = new Set(roadComponents[0] || []);
        for (const component of roadComponents.slice(1)) {
            const componentSet = new Set(component);
            const queue = component.map(key => key.split(',').map(Number));
            const parent = new Map(component.map(key => [key, null]));
            let destination = null;
            for (let head = 0; head < queue.length && head < 32000; head++) {
                const [x, y] = queue[head], key = `${x},${y}`;
                if (connectedRoads.has(key)) { destination = key; break; }
                for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
                    if (nx < 100 || nx > 330 || ny < 198 || ny > 332 || inBuilding(nx, ny)) continue;
                    const nextKey = `${nx},${ny}`;
                    if (parent.has(nextKey) || !urbanStreetTiles.has(this.grid[nx]?.[ny])) continue;
                    parent.set(nextKey, key); queue.push([nx, ny]);
                }
            }
            if (destination) {
                for (let key = destination; key && !componentSet.has(key); key = parent.get(key)) {
                    const [x, y] = key.split(',').map(Number);
                    this.grid[x][y] = TILE_TYPES.ROAD;
                    connectedRoads.add(key);
                }
            }
            for (const key of component) connectedRoads.add(key);
        }
    }

    ensureStarterApartmentExit() {
        const apartment = this.buildings.find(building => building.name === '市區倖存者公寓');
        if (!apartment) return;

        // Keep the suite door shut at spawn, then make a continuous two-tile
        // hall from it to the apartment's real east-side exterior doorway.
        const suiteDoor = apartment.doors.find(door => door.x === 128 && door.y === 273);
        if (suiteDoor) suiteDoor.tiles = [{ x: 128, y: 273 }, { x: 129, y: 273 }];
        apartment.doors = apartment.doors.filter(door => {
            const wasTemporaryExit = (door.x === 128 && door.y === 277) || (door.x === 128 && door.y === 283);
            const isOuterWall = door.x === apartment.x1 || door.x === apartment.x2 || door.y === apartment.y1 || door.y === apartment.y2;
            return !wasTemporaryExit && (!isOuterWall || (door.x === 137 && door.y === 275));
        });
        let outsideDoor = apartment.doors.find(door => door.x === 137 && door.y === 275);
        if (!outsideDoor) {
            outsideDoor = { x: 137, y: 275 };
            apartment.doors.push(outsideDoor);
        }
        outsideDoor.tiles = [{ x: 137, y: 275 }];
        this.closedDoorKeys.delete('137,275');

        const clearTile = (x, y, type = apartment.floorType) => {
            if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) return;
            this.grid[x][y] = type;
            this.walls = this.walls.filter(wall => wall.x !== x || wall.y !== y);
            this.floorWalls = this.floorWalls.filter(wall => wall.x !== x || wall.y !== y);
            this.scenery = this.scenery.filter(prop => prop.x !== x || prop.y !== y);
            this.fruitTreeTiles = this.fruitTreeTiles.filter(tree => tree.x !== x || tree.y !== y);
        };
        // Clear the old internal partition between the suite door and the east hall.
        for (let x = 129; x <= 136; x++) clearTile(x, 273);
        // Turn south at the end of the hall to reach the actual exterior door.
        for (let y = 273; y <= 275; y++) clearTile(136, y);
        if (outsideDoor) clearTile(137, 275, TILE_TYPES.DOORWAY);
        for (let x = 138; x <= 141; x++) clearTile(x, 275, TILE_TYPES.DIRT_PATH);
        if (suiteDoor) {
            this.grid[128][273] = TILE_TYPES.CLOSED_DOOR;
            this.setWall(128, 273);
            this.walls = this.walls.filter(wall => wall.x !== 129 || wall.y !== 273);
            this.closedDoorKeys.add('128,273');
        }
    }

    buildRoomIndex() {
        this.roomIndex = Array.from({ length: this.cols }, () => Array(this.rows).fill(null));
        for (const building of this.buildings) {
            let roomNumber = 0;
            for (let x = building.x1 + 1; x < building.x2; x++) {
                for (let y = building.y1 + 1; y < building.y2; y++) {
                    if ([TILE_TYPES.WALL, TILE_TYPES.DOORWAY, TILE_TYPES.CLOSED_DOOR].includes(this.grid[x][y]) || this.roomIndex[x][y]) continue;
                    const roomId = `${building.id}:${roomNumber++}`;
                    const queue = [[x, y]];
                    this.roomIndex[x][y] = roomId;
                    for (let head = 0; head < queue.length; head++) {
                        const [cx, cy] = queue[head];
                        for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
                            if (nx <= building.x1 || nx >= building.x2 || ny <= building.y1 || ny >= building.y2) continue;
                            if ([TILE_TYPES.WALL, TILE_TYPES.DOORWAY].includes(this.grid[nx][ny]) || this.roomIndex[nx][ny]) continue;
                            this.roomIndex[nx][ny] = roomId;
                            queue.push([nx, ny]);
                        }
                    }
                }
            }
            for (let x = building.x1 + 1; x < building.x2; x++) {
                for (let y = building.y1 + 1; y < building.y2; y++) {
                    if (this.grid[x][y] !== TILE_TYPES.DOORWAY) continue;
                    const adjacentRoom = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]
                        .map(([nx, ny]) => this.roomIndex[nx]?.[ny]).find(Boolean);
                    this.roomIndex[x][y] = adjacentRoom || null;
                }
            }
        }
    }

    getRoomId(wx, wy) {
        const x = Math.round(wx), y = Math.round(wy);
        return this.roomIndex?.[x]?.[y] || null;
    }

    isVisibleFromRoom(x, y, playerX, playerY) {
        const currentRoom = this.getRoomId(playerX, playerY);
        const targetRoom = this.getRoomId(x, y);
        return !currentRoom || !targetRoom || currentRoom === targetRoom;
    }

    hasLineOfSight(x0, y0, x1, y1, floorLevel = 0) {
        const dx = x1 - x0, dy = y1 - y0;
        if (Math.hypot(dx, dy) > 48) return true;
        const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) * 2);
        let px = Math.floor(x0), py = Math.floor(y0);
        for (let i = 1; i <= steps; i++) {
            const t = i / steps, x = x0 + dx * t, y = y0 + dy * t;
            const cx = Math.floor(x), cy = Math.floor(y);
            if (cx === px && cy === py) continue;
            const blocked = (tx, ty) => [TILE_TYPES.WALL, TILE_TYPES.CLOSED_DOOR].includes(this.grid[tx]?.[ty]) ||
                (floorLevel > 0 && this.floorWalls.some(wall => wall.floor === floorLevel && wall.x === tx && wall.y === ty));
            if (cx !== px && cy !== py && (blocked(cx, py) || blocked(px, cy))) return false;
            if (blocked(cx, cy)) return false;
            px = cx; py = cy;
        }
        return true;
    }

    isVisibleToPlayer(x, y, playerX, playerY, floorLevel = 0) {
        // 不再以房間編號粗略隱藏整間；視野只受實際牆體阻擋，門洞可通視。
        const origin = `${Math.round(playerX)},${Math.round(playerY)},${floorLevel}`;
        if (origin !== this.visionCacheOrigin) {
            this.visionCacheOrigin = origin;
            this.visionCache.clear();
        }
        const target = `${Math.round(x)},${Math.round(y)}`;
        if (!this.visionCache.has(target)) {
            this.visionCache.set(target, this.hasLineOfSight(playerX, playerY, x, y, floorLevel));
        }
        return this.visionCache.get(target);
    }

    generateWilderness() {
        const riverCenter = y => {
            const bends = [[6, 155], [70, 120], [100, 95], [150, 95], [205, 72], [439, 72]];
            let i = 0;
            while (i < bends.length - 2 && y > bends[i + 1][0]) i++;
            const [y0, x0] = bends[i], [y1, x1] = bends[i + 1];
            const t = Math.max(0, Math.min(1, (y - y0) / (y1 - y0)));
            const smooth = t * t * (3 - 2 * t);
            return Math.round(x0 + (x1 - x0) * smooth + Math.sin(y / 18) * 1.2);
        };
        const eastRiverCenter = y => 220 + Math.round(Math.sin(y / 19) * 10);
        const paintRiver = (x, y, tileType) => {
            if (this.grid[x]?.[y] === undefined) return;
            const protectedTiles = [TILE_TYPES.WALL, TILE_TYPES.DOORWAY, TILE_TYPES.STORE_FLOOR,
                TILE_TYPES.CLINIC_FLOOR, TILE_TYPES.POLICE_FLOOR, TILE_TYPES.WORKSHOP_FLOOR,
                TILE_TYPES.RESIDENTIAL_FLOOR, TILE_TYPES.MILITARY_FLOOR, TILE_TYPES.SUBURB_FLOOR,
                TILE_TYPES.SAND_CITY_FLOOR];
            if (protectedTiles.includes(this.grid[x][y]) || this.buildings.some(b =>
                x >= b.x1 && x <= b.x2 && y >= b.y1 && y <= b.y2)) return;
            const isUrbanCanal = y >= 100 && y <= 150 && tileType === TILE_TYPES.RIVER_BANK;
            this.grid[x][y] = isUrbanCanal ? TILE_TYPES.CANAL_BANK : tileType;
        };
        let randomSeed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
        const random = () => {
            randomSeed = (randomSeed * 1664525 + 1013904223) >>> 0;
            return randomSeed / 4294967296;
        };
        this.fruitTreeTiles = [];
        this.snowPineTiles.clear();

        const routeRiver = (centerAt, startY, endY) => {
            const path = new Map();
            const protectedTiles = new Set([TILE_TYPES.WALL, TILE_TYPES.DOORWAY, TILE_TYPES.STORE_FLOOR,
                TILE_TYPES.CLINIC_FLOOR, TILE_TYPES.POLICE_FLOOR, TILE_TYPES.WORKSHOP_FLOOR,
                TILE_TYPES.RESIDENTIAL_FLOOR, TILE_TYPES.MILITARY_FLOOR, TILE_TYPES.SUBURB_FLOOR,
                TILE_TYPES.SAND_CITY_FLOOR]);
            let previous = centerAt(startY);
            for (let y = startY; y < endY; y++) {
                const desired = centerAt(y);
                const candidates = [];
                for (let shift = -42; shift <= 42; shift++) {
                    const center = desired + shift;
                    if (Math.abs(center - previous) > 2) continue;
                    let blocked = false;
                    for (let offset = -2; offset <= 2 && !blocked; offset++) {
                        const x = center + offset, tile = this.grid[x]?.[y];
                        if (tile === undefined || protectedTiles.has(tile) || this.buildings.some(b =>
                            x >= b.x1 && x <= b.x2 && y >= b.y1 && y <= b.y2)) blocked = true;
                    }
                    if (!blocked) candidates.push({ center, score: Math.abs(center - desired) * 1.6 + Math.abs(center - previous) * 0.35 });
                }
                const selected = candidates.sort((a, b) => a.score - b.score)[0]?.center ?? desired;
                path.set(y, selected);
                previous = selected;
            }
            return path;
        };
        const westRiverPath = routeRiver(riverCenter, 6, this.rows - 5);
        const eastRiverPath = routeRiver(eastRiverCenter, 74, this.rows - 5);

        // 北境山脈與南方海岸擴展世界邊界，保留可通行山麓與港區陸地。
        for (let x = 4; x < this.cols - 4; x++) {
            for (let y = 4; y < this.rows - 4; y++) {
                const isCityOrLegacyFarm = x >= 18 && x <= 108 && y >= 18 && y <= 150;
                const ridgeLimit = 47 + Math.round(Math.sin(x / 16) * 9 + Math.sin(x / 7) * 2);
                if (!isCityOrLegacyFarm && y <= ridgeLimit && x >= 35 && x <= this.cols - 8 && this.grid[x][y] === TILE_TYPES.GRASS_RUBBLE) {
                    this.grid[x][y] = TILE_TYPES.MOUNTAIN;
                } else if (!isCityOrLegacyFarm && x >= 35 && x <= this.cols - 8 && y <= ridgeLimit + 48 && this.grid[x][y] === TILE_TYPES.GRASS_RUBBLE) {
                    this.grid[x][y] = TILE_TYPES.SNOW;
                }
                if (y >= 440 && this.grid[x][y] === TILE_TYPES.GRASS_RUBBLE) this.grid[x][y] = TILE_TYPES.OCEAN;
            }
        }

        for (let y = 6; y < this.rows - 5; y++) {
            const center = westRiverPath.get(y) ?? riverCenter(y);
            for (let offset = -2; offset <= 2; offset++) {
                const x = center + offset;
                paintRiver(x, y, Math.abs(offset) <= 1 ? TILE_TYPES.RIVER : TILE_TYPES.RIVER_BANK);
            }
        }

        // 東側河谷穿過闊葉林，與南方海灣相接。
        for (let y = 74; y < this.rows - 5; y++) {
            const center = eastRiverPath.get(y) ?? eastRiverCenter(y);
            for (let offset = -2; offset <= 2; offset++) {
                const x = center + offset;
                paintRiver(x, y, Math.abs(offset) <= 1 ? TILE_TYPES.RIVER : TILE_TYPES.RIVER_BANK);
            }
        }
        for (let x = 0; x < this.cols; x++) {
            for (let y = 440; y < this.rows - 1; y++) {
                if (this.grid[x]?.[y] !== TILE_TYPES.WALL &&
                    ![TILE_TYPES.RIVER, TILE_TYPES.RIVER_BANK, TILE_TYPES.BRIDGE].includes(this.grid[x][y])) {
                    this.grid[x][y] = TILE_TYPES.OCEAN;
                }
            }
        }

        // 河上橋面採透水格，讓水面視覺上不會被道路切斷。
        for (const y of [41, 110, 140]) {
            const center = westRiverPath.get(y) ?? riverCenter(y);
            for (let offset = -2; offset <= 2; offset++) {
                this.grid[center + offset][y] = Math.abs(offset) <= 1 ? TILE_TYPES.RIVER_BRIDGE : TILE_TYPES.BRIDGE;
            }
        }

        for (let x = 4; x < this.cols - 4; x++) {
            for (let y = 4; y < this.rows - 4; y++) {
                const sawmillForest = x >= 140 && x <= 220 && y >= 142 && y <= 222;
                const broadNorthernPineForest = x >= 112 && x <= this.cols - 8 &&
                    y >= 44 + Math.round(Math.sin(x / 15) * 7) && y <= 177 + Math.round(Math.sin(x / 18) * 10);
                const northPineForest = (x >= 6 && x <= 112 && y >= 8 && y <= 20) ||
                    (x >= 6 && x <= 22 && y >= 21 && y <= 166) ||
                    (x >= 92 && x <= 128 && y >= 8 && y <= 112) ||
                    (x >= 108 && x <= 178 && y >= 82 && y <= 158) ||
                    (x >= 126 && x <= 188 && y >= 48 && y <= 118) || broadNorthernPineForest;
                const eastDeciduousForest = x >= 365 && x <= this.cols - 8 && y >= 96 && y <= 276;
                const prairie = (x >= 12 && x <= 94 && y >= 112 && y <= 228) ||
                    (x >= 120 && x <= 169 && y >= 82 && y <= 158);
                const desertWest = 4 + Math.round(Math.sin(y / 17) * 3);
                const desertEast = 178 + Math.round(Math.sin(y / 19) * 8 + Math.sin(y / 7) * 3);
                const desertNorth = 155 + Math.round(Math.sin(x / 13) * 6 + Math.sin(x / 29) * 4);
                const desert = x >= desertWest && x <= desertEast && y >= desertNorth && y <= 438;
                const wasteland = x >= 4 && x <= 192 + Math.round(Math.sin(y / 23) * 7) &&
                    y >= 138 + Math.round(Math.sin(x / 14) * 8) && y <= 438;
                if (this.grid[x][y] === TILE_TYPES.MOUNTAIN || this.grid[x][y] === TILE_TYPES.OCEAN ||
                    this.grid[x][y] === TILE_TYPES.RIVER || this.grid[x][y] === TILE_TYPES.RIVER_BANK || this.grid[x][y] === TILE_TYPES.CANAL_BANK ||
                    this.grid[x][y] === TILE_TYPES.LAKE) continue;
                if (this.grid[x][y] === TILE_TYPES.SNOW) {
                    if (northPineForest && random() < 0.085) {
                        this.grid[x][y] = TILE_TYPES.TREE;
                        this.snowPineTiles.add(`${x},${y}`);
                        this.scenery.push({ type: 'tree', species: 'pine', snowCovered: true, x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
                    }
                    continue;
                }
                if (desert && this.grid[x][y] === TILE_TYPES.GRASS_RUBBLE) {
                    const edgeDistance = Math.min(x - desertWest, desertEast - x, y - desertNorth, 318 - y);
                    const terrainNoise = (Math.sin(x * 0.19 + Math.sin(y * 0.08) * 2) + Math.sin(y * 0.16 + x * 0.035) + 2) / 4;
                    this.grid[x][y] = edgeDistance < 10 && terrainNoise > Math.max(0.08, edgeDistance / 12) ? TILE_TYPES.WASTELAND : TILE_TYPES.DESERT;
                    continue;
                }
                if (prairie) {
                    if (this.grid[x][y] === TILE_TYPES.GRASS_RUBBLE) this.grid[x][y] = TILE_TYPES.GRASSLAND;
                    continue;
                }
                if (wasteland && this.grid[x][y] === TILE_TYPES.GRASS_RUBBLE) {
                    this.grid[x][y] = TILE_TYPES.WASTELAND;
                    continue;
                }
                const nearEntrance = this.buildings.some(building => building.doors?.some(door =>
                    Math.abs(x - door.x) <= 3 && Math.abs(y - door.y) <= 3));
                const inGrove = northPineForest || eastDeciduousForest || sawmillForest;
                if (!inGrove || nearEntrance || this.grid[x][y] !== TILE_TYPES.GRASS_RUBBLE) continue;

                const adjacentTree = [[-1, 0], [0, -1], [-1, -1], [1, -1]].some(([dx, dy]) =>
                    this.grid[x + dx]?.[y + dy] === TILE_TYPES.TREE
                );
                const roll = random();
                const pineEdge = Math.min(x - 112, 276 - x,
                    y - (44 + Math.round(Math.sin(x / 15) * 7)), 187 + Math.round(Math.sin(x / 18) * 10) - y);
                const edgeDensity = broadNorthernPineForest ? Math.max(0.25, Math.min(1, pineEdge / 10)) : 1;
                if (broadNorthernPineForest && random() > edgeDensity) continue;
                const treeChance = (northPineForest || sawmillForest ? 0.19 : 0.12) * edgeDensity;
                if (!adjacentTree && roll < treeChance) {
                    this.grid[x][y] = TILE_TYPES.TREE;
                    this.scenery.push({ type: 'tree', species: northPineForest || sawmillForest ? 'pine' : 'broadleaf', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
                } else if (!adjacentTree && roll < treeChance + 0.035) {
                    this.grid[x][y] = TILE_TYPES.TREE;
                    this.fruitTreeTiles.push({ x, y });
                } else if (roll < treeChance + 0.05) {
                    this.grid[x][y] = TILE_TYPES.ROCK;
                    this.scenery.push({ type: 'rock', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.35) });
                } else {
                    this.grid[x][y] = TILE_TYPES.FOREST_FLOOR;
                }
            }
        }

        // 北境東側冰湖：外圈保留岸邊，湖面可涉水並供捕魚。
        const lakeX = 240, lakeY = 26, radiusX = 12, radiusY = 9;
        for (let x = lakeX - radiusX - 1; x <= lakeX + radiusX + 1; x++) {
            for (let y = lakeY - radiusY - 1; y <= lakeY + radiusY + 1; y++) {
                const normalized = ((x - lakeX) / radiusX) ** 2 + ((y - lakeY) / radiusY) ** 2;
                if (normalized <= 1) this.grid[x][y] = TILE_TYPES.LAKE;
                else if (normalized <= 1.45) this.grid[x][y] = TILE_TYPES.RIVER_BANK;
                this.scenery = this.scenery.filter(prop => prop.x !== x || prop.y !== y);
            }
        }
    }

    /**
     * 建造外圍建築實體，並記錄至建築列表供屋頂遮蔽系統管理
     */
    buildBuilding(x1, y1, x2, y2, floorType, doors = [], name = '建築物', roofColor = '#475569', wallHeight = ISO_CONFIG.WALL_HEIGHT) {
        const minX = Math.min(x1, x2);
        const maxX = Math.max(x1, x2);
        const minY = Math.min(y1, y2);
        const maxY = Math.max(y1, y2);

        for (let x = minX; x <= maxX; x++) {
            for (let y = minY; y <= maxY; y++) {
                this.grid[x][y] = floorType;
            }
        }

        for (let x = minX; x <= maxX; x++) {
            this.setWall(x, minY, wallHeight);
            this.setWall(x, maxY, wallHeight);
        }
        for (let y = minY; y <= maxY; y++) {
            this.setWall(minX, y, wallHeight);
            this.setWall(maxX, y, wallHeight);
        }

        doors.forEach(d => this.addDoor(d.x, d.y));

        // 記錄建築資訊與屋頂遮蔽透明度狀態
        this.buildings.push({
            id: `bld_${this.buildings.length + 1}`,
            name,
            x1: minX,
            y1: minY,
            x2: maxX,
            y2: maxY,
            floorType,
            roofColor,
            wallHeight,
            floorCount: wallHeight >= 90 ? Math.max(2, Math.round(wallHeight / 36)) : 1,
            doors: doors.map(door => ({ x: door.x, y: door.y })),
            roofAlpha: 1.0,     // 初始在戶外，屋頂完全遮蓋看不到內部
            targetAlpha: 1.0,
            isoDepth: IsoEngine.getDepth((minX + maxX) / 2, (minY + maxY) / 2, 1.2)
        });
        const building = this.buildings[this.buildings.length - 1];
        for (const door of building.doors) this.addDoor(door.x, door.y);
        for (let x = minX; x <= maxX; x++) {
            this.buildingFacadeByTile.set(`${x},${minY}`, building);
            this.buildingFacadeByTile.set(`${x},${maxY}`, building);
        }
        for (let y = minY; y <= maxY; y++) {
            this.buildingFacadeByTile.set(`${minX},${y}`, building);
            this.buildingFacadeByTile.set(`${maxX},${y}`, building);
        }
    }

    addPartition(x1, y1, x2, y2, doorPos = null) {
        const startX = Math.min(x1, x2);
        const endX = Math.max(x1, x2);
        const startY = Math.min(y1, y2);
        const endY = Math.max(y1, y2);

        for (let x = startX; x <= endX; x++) {
            for (let y = startY; y <= endY; y++) {
                this.setWall(x, y);
            }
        }

        if (doorPos) {
            this.addDoor(doorPos.x, doorPos.y);
        }
    }

    addDoor(x, y) {
        const building = this.buildings.find(candidate => x >= candidate.x1 && x <= candidate.x2 && y >= candidate.y1 && y <= candidate.y2);
        let doorRecord = building?.doors?.find(door => door.x === x && door.y === y);
        if (building && !doorRecord) {
            building.doors ||= [];
            doorRecord = { x, y };
            building.doors.push(doorRecord);
        }
        const openedTiles = [{ x, y }];
        const openTile = (doorX, doorY) => {
            if (doorX < 0 || doorX >= this.cols || doorY < 0 || doorY >= this.rows) return;
            this.grid[doorX][doorY] = TILE_TYPES.DOORWAY;
            this.walls = this.walls.filter(w => !(w.x === doorX && w.y === doorY));
            if (!openedTiles.some(tile => tile.x === doorX && tile.y === doorY)) openedTiles.push({ x: doorX, y: doorY });
        };

        const horizontalPassage = [x - 1, x + 1].some(nx => nx >= 0 && nx < this.cols && this.grid[nx][y] !== TILE_TYPES.WALL);
        const verticalPassage = [y - 1, y + 1].some(ny => ny >= 0 && ny < this.rows && this.grid[x][ny] !== TILE_TYPES.WALL);
        openTile(x, y);

        // 玩家碰撞半徑約 0.38 格，兩格寬的門才能避免擦到相鄰牆角。
        const clearance = horizontalPassage && !verticalPassage
            ? [{ x, y: y + 1 }, { x, y: y - 1 }]
            : [{ x: x + 1, y }, { x: x - 1, y }];
        const extraOpening = clearance.find(tile => this.grid[tile.x]?.[tile.y] === TILE_TYPES.WALL);
        if (extraOpening) openTile(extraOpening.x, extraOpening.y);
        if (doorRecord) doorRecord.tiles = openedTiles;
    }

    setWall(x, y, height = ISO_CONFIG.WALL_HEIGHT) {
        this.grid[x][y] = TILE_TYPES.WALL;
        const existingWall = this.walls.find(w => w.x === x && w.y === y);
        if (existingWall) {
            existingWall.height = Math.max(existingWall.height || ISO_CONFIG.WALL_HEIGHT, height);
        } else {
            this.walls.push({
                x,
                y,
                height,
                isoDepth: IsoEngine.getDepth(x, y, 0.5)
            });
        }
    }

    /**
     * 生成遍布三大區域的物資與農產採收點
     */
    spawnContainers() {
        this.containers = [];
        const addGroundLoot = (id, x, y, name, lootPool) => {
            const baseTile = this.grid[x]?.[y];
            for (let attempt = 0; attempt < 24; attempt++) {
                const candidateX = Math.max(1, Math.min(this.cols - 2, x + Math.round((Math.random() - 0.5) * 4)));
                const candidateY = Math.max(1, Math.min(this.rows - 2, y + Math.round((Math.random() - 0.5) * 4)));
                const occupied = this.isBlockedTile(this.grid[candidateX][candidateY]) || this.grid[candidateX][candidateY] !== baseTile ||
                    this.containers.some(c => Math.hypot(c.x - candidateX, c.y - candidateY) < 0.85) ||
                    this.scenery.some(prop => prop.x === candidateX && prop.y === candidateY);
                if (!occupied) { x = candidateX; y = candidateY; break; }
            }
            this.containers.push(new Container({ id, x, y, type: 'ground_loot', name, lootPool }));
        };

        // 1. 荒野農莊作物與水井
        this.containers.push(new Container({
            id: 'c_crop_corn_1', x: 6, y: 13, type: 'crop_corn', name: '玉米採收點 A', searchTime: 1.2,
            lootPool: [
                { itemId: 'corn', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'corn_seeds', minCount: 1, maxCount: 2, chance: 0.9 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_crop_corn_2', x: 10, y: 14, type: 'crop_corn', name: '玉米採收點 B', searchTime: 1.2,
            lootPool: [
                { itemId: 'corn', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'corn_seeds', minCount: 1, maxCount: 2, chance: 0.9 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_crop_corn_3', x: 14, y: 13, type: 'crop_corn', name: '玉米採收點 C', searchTime: 1.2,
            lootPool: [
                { itemId: 'corn', minCount: 3, maxCount: 5, chance: 1.0 },
                { itemId: 'corn_seeds', minCount: 2, maxCount: 3, chance: 0.9 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_well_nw', x: 8, y: 10, type: 'farm_well', name: '農莊深水古井', searchTime: 1.0,
            lootPool: [{ itemId: 'fresh_water', minCount: 2, maxCount: 4, chance: 1.0 }]
        }));
        this.containers.push(new Container({
            id: 'c_barn_nw', x: 14, y: 6, type: 'crate', name: '穀倉農具雜物箱',
            lootPool: [
                { itemId: 'wood_plank', minCount: 3, maxCount: 6, chance: 1.0 },
                { itemId: 'wheat', minCount: 3, maxCount: 6, chance: 1.0 },
                { itemId: 'wheat_seeds', minCount: 2, maxCount: 4, chance: 0.9 },
                { itemId: 'crowbar', minCount: 1, maxCount: 1, chance: 0.8 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_crop_pump_1', x: 6, y: 103, type: 'crop_pumpkin', name: '成熟南瓜地塊', searchTime: 1.2,
            lootPool: [
                { itemId: 'pumpkin', minCount: 1, maxCount: 2, chance: 1.0 },
                { itemId: 'pumpkin_seeds', minCount: 1, maxCount: 2, chance: 0.9 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_crop_pump_2', x: 9, y: 104, type: 'crop_pumpkin', name: '特大金瓜堆', searchTime: 1.2,
            lootPool: [
                { itemId: 'pumpkin', minCount: 2, maxCount: 3, chance: 1.0 },
                { itemId: 'pumpkin_seeds', minCount: 2, maxCount: 3, chance: 0.9 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_crop_wheat_1', x: 14, y: 103, type: 'crops', name: '小麥收割點', searchTime: 1.2,
            lootPool: [
                { itemId: 'wheat', minCount: 3, maxCount: 6, chance: 1.0 },
                { itemId: 'wheat_seeds', minCount: 2, maxCount: 3, chance: 0.85 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_well_sw', x: 8, y: 100, type: 'farm_well', name: '山泉水井', searchTime: 1.0,
            lootPool: [{ itemId: 'fresh_water', minCount: 2, maxCount: 4, chance: 1.0 }]
        }));

        this.containers.push(new Container({
            id: 'c_timber_box', x: 100, y: 7, type: 'crate', name: '伐木工備用箱',
            lootPool: [
                { itemId: 'wood_plank', minCount: 4, maxCount: 8, chance: 1.0 },
                { itemId: 'baseball_bat', minCount: 1, maxCount: 1, chance: 0.8 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_well_ne', x: 103, y: 8, type: 'farm_well', name: '東南農場水井', searchTime: 1.0,
            lootPool: [{ itemId: 'fresh_water', minCount: 2, maxCount: 3, chance: 1.0 }]
        }));
        this.containers.push(new Container({
            id: 'c_orchard_box', x: 100, y: 97, type: 'crate', name: '果農物資箱',
            lootPool: [
                { itemId: 'corn', minCount: 2, maxCount: 3, chance: 0.9 },
                { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.85 }
            ]
        }));

        // 2. 郊區住宅
        this.containers.push(new Container({
            id: 'c_suburb_fridge_1', x: 26, y: 20, type: 'suburb_fridge', name: '郊區家庭雙門冰箱',
            lootPool: [
                { itemId: 'canned_food', minCount: 1, maxCount: 2, chance: 0.85 },
                { itemId: 'soda', minCount: 1, maxCount: 2, chance: 0.8 },
                { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.85 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_suburb_desk_1', x: 28, y: 24, type: 'desk', name: '臥室書桌抽屜',
            lootPool: [
                { itemId: 'bandage', minCount: 1, maxCount: 2, chance: 0.8 },
                { itemId: 'pistol_ammo', minCount: 1, maxCount: 1, chance: 0.7 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_suburb_fridge_2', x: 83, y: 20, type: 'suburb_fridge', name: '別墅冷藏冰箱',
            lootPool: [
                { itemId: 'canned_food', minCount: 1, maxCount: 2, chance: 0.85 },
                { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.8 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_suburb_crate_3', x: 26, y: 88, type: 'crate', name: '車庫收納整理箱',
            lootPool: [
                { itemId: 'scrap_metal', minCount: 2, maxCount: 4, chance: 0.85 },
                { itemId: 'wood_plank', minCount: 2, maxCount: 3, chance: 0.85 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_suburb_car_1', x: 34, y: 26, type: 'car_trunk', name: '郊區家庭休旅車',
            lootPool: [
                { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.8 },
                { itemId: 'canned_food', minCount: 1, maxCount: 2, chance: 0.8 },
                { itemId: 'diesel_fuel', minCount: 1, maxCount: 1, chance: 0.18 }
            ]
        }));

        // 3. 都市核心區
        this.containers.push(new Container({
            id: 'c_store_shelf', x: 27, y: 34, type: 'shelf', name: '超商食品貨架',
            lootPool: [
                { itemId: 'canned_food', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'water_bottle', minCount: 2, maxCount: 3, chance: 1.0 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_store_fridge', x: 34, y: 34, type: 'shelf', name: '飲料冰櫃',
            lootPool: [
                { itemId: 'soda', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'water_bottle', minCount: 1, maxCount: 3, chance: 0.9 }
            ]
        }));
        const marketShelves = [
            { id: 'c_store_shelf_a', x: 26, y: 26, name: '罐頭食品架', loot: [['canned_food', 2, 4], ['bandage', 1, 2]] },
            { id: 'c_store_shelf_b', x: 28, y: 28, name: '零食貨架', loot: [['canned_food', 1, 3], ['wild_berries', 1, 2]] },
            { id: 'c_store_shelf_c', x: 32, y: 26, name: '乾糧貨架', loot: [['canned_food', 1, 3], ['water_bottle', 1, 2]] },
            { id: 'c_store_shelf_d', x: 35, y: 29, name: '麵包點心架', loot: [['canned_food', 1, 2], ['soda', 1, 2]] },
            { id: 'c_store_shelf_e', x: 26, y: 32, name: '冷藏食品櫃', loot: [['canned_food', 1, 3], ['water_bottle', 1, 2]] },
            { id: 'c_store_shelf_f', x: 30, y: 34, name: '飲料貨架', loot: [['soda', 2, 4], ['water_bottle', 1, 3]] },
            { id: 'c_store_shelf_g', x: 35, y: 33, name: '即食食品架', loot: [['canned_food', 1, 3], ['soda', 1, 2]] }
        ];
        for (const shelf of marketShelves) {
            this.containers.push(new Container({
                id: shelf.id, x: shelf.x, y: shelf.y, type: 'shelf', name: shelf.name,
                lootPool: shelf.loot.map(([itemId, minCount, maxCount]) => ({ itemId, minCount, maxCount, chance: 1.0 }))
            }));
        }
        this.containers.push(new Container({
            id: 'c_store_safe', x: 34, y: 27, type: 'vault', name: '經理保險箱',
            lootPool: [
                { itemId: 'pistol_ammo', minCount: 2, maxCount: 3, chance: 1.0 },
                { itemId: 'crowbar', minCount: 1, maxCount: 1, chance: 0.9 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_farm_tool_rack', x: 14, y: 6, type: 'shelf', name: '農具工具架',
            lootPool: [
                { itemId: 'hoe', minCount: 1, maxCount: 1, chance: 1.0 },
                { itemId: 'axe', minCount: 1, maxCount: 1, chance: 1.0 },
                { itemId: 'pickaxe', minCount: 1, maxCount: 1, chance: 1.0 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_prairie_farm_seeds', x: 36, y: 121, type: 'crate', name: '草原農舍種子櫃',
            lootPool: [
                { itemId: 'corn_seeds', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'wheat_seeds', minCount: 2, maxCount: 4, chance: 1.0 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_river_farm_store', x: 62, y: 143, type: 'crate', name: '河畔農舍儲物箱',
            lootPool: [
                { itemId: 'pumpkin_seeds', minCount: 2, maxCount: 3, chance: 1.0 },
                { itemId: 'wood_plank', minCount: 1, maxCount: 3, chance: 0.8 }
            ]
        }));

        // 室內地面散落物資：每一堆都可單獨瞄準並以左鍵拾取。
        const floorDrops = [
            ['store_floor_a', 25, 28, '散落罐頭', 'canned_food', 1, 2],
            ['store_floor_b', 29, 26, '掉落礦泉水', 'water_bottle', 1, 2],
            ['store_floor_c', 33, 28, '散落飲料', 'soda', 1, 2],
            ['store_floor_d', 25, 35, '遺落乾糧', 'canned_food', 1, 2],
            ['clinic_floor_a', 49, 28, '散落繃帶', 'bandage', 1, 2],
            ['clinic_floor_b', 61, 28, '掉落急救包', 'medkit', 1, 1],
            ['clinic_floor_c', 50, 35, '遺落礦泉水', 'water_bottle', 1, 2],
            ['clinic_floor_d', 61, 35, '散落藥品', 'bandage', 1, 2],
            ['police_floor_a', 75, 27, '掉落手槍彈藥', 'pistol_ammo', 1, 2],
            ['police_floor_b', 83, 27, '散落繃帶', 'bandage', 1, 2],
            ['police_floor_c', 75, 35, '掉落罐頭', 'canned_food', 1, 2],
            ['police_floor_d', 84, 34, '散落金屬零件', 'scrap_metal', 1, 2],
            ['factory_floor_a', 75, 50, '散落金屬零件', 'scrap_metal', 1, 3],
            ['factory_floor_b', 84, 50, '掉落木板', 'wood_plank', 1, 2],
            ['factory_floor_c', 75, 60, '遺落手槍彈藥', 'pistol_ammo', 1, 2],
            ['factory_floor_d', 84, 60, '散落石塊', 'stone', 1, 2],
            ['club_floor_a', 26, 76, '掉落步槍彈藥', 'rifle_ammo', 1, 2],
            ['club_floor_b', 35, 76, '散落球棒', 'wood_plank', 1, 2],
            ['club_floor_c', 26, 83, '遺落礦泉水', 'water_bottle', 1, 2],
            ['gas_floor_a', 50, 76, '掉落罐頭', 'canned_food', 1, 2],
            ['gas_floor_b', 60, 76, '散落散彈', 'shotgun_ammo', 1, 2],
            ['gas_floor_c', 51, 83, '遺落金屬零件', 'scrap_metal', 1, 2],
            ['lab_floor_a', 75, 75, '掉落急救包', 'medkit', 1, 1],
            ['lab_floor_b', 84, 75, '散落醫療繃帶', 'bandage', 1, 2],
            ['lab_floor_c', 75, 84, '遺落飲料', 'soda', 1, 2],
            ['lab_floor_d', 84, 84, '掉落金屬零件', 'scrap_metal', 1, 2]
        ];
        for (const [id, x, y, name, itemId, minCount, maxCount] of floorDrops) {
            addGroundLoot(id, x, y, name, [{ itemId, minCount, maxCount, chance: 1.0 }]);
        }

        const { bedsideCabinet, supplyCabinet } = STARTER_APARTMENT;
        this.containers.push(new Container({
            id: 'starter_bedside_cabinet', x: bedsideCabinet.x, y: bedsideCabinet.y, type: 'nightstand', name: '床頭櫃', searchTime: 0.8,
            lootPool: [
                { itemId: 'survival_knife', minCount: 1, maxCount: 1, chance: 1.0 },
                { itemId: 'survival_guide', minCount: 1, maxCount: 1, chance: 1.0 }
            ]
        }));
        this.containers.push(new Container({
            id: 'starter_supply_cabinet', x: supplyCabinet.x, y: supplyCabinet.y, type: 'apartment_cabinet', name: '套房櫥櫃', searchTime: 1.0,
            lootPool: [
                { itemId: 'canned_food', minCount: 2, maxCount: 3, chance: 1.0 },
                { itemId: 'water_bottle', minCount: 2, maxCount: 3, chance: 1.0 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_hosp_desk', x: 55, y: 34, type: 'desk', name: '急診值勤總台',
            lootPool: [
                { itemId: 'bandage', minCount: 2, maxCount: 3, chance: 1.0 },
                { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.85 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_hosp_pharmacy', x: 51, y: 27, type: 'med_cabinet', name: '中央管制藥品櫃',
            lootPool: [
                { itemId: 'medkit', minCount: 1, maxCount: 2, chance: 1.0 },
                { itemId: 'bandage', minCount: 2, maxCount: 4, chance: 1.0 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_hosp_icu', x: 59, y: 27, type: 'med_cabinet', name: 'ICU 急救藥櫃',
            lootPool: [
                { itemId: 'medkit', minCount: 1, maxCount: 2, chance: 0.9 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_pol_lobby', x: 79, y: 34, type: 'desk', name: '警局值勤辦公桌',
            lootPool: [{ itemId: 'pistol_ammo', minCount: 2, maxCount: 3, chance: 1.0 }]
        }));
        this.containers.push(new Container({
            id: 'c_pol_vault', x: 83, y: 27, type: 'vault', name: '特警防爆軍火金庫',
            lootPool: [
                { itemId: 'shotgun_ammo', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'pistol_ammo', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'medkit', minCount: 1, maxCount: 1, chance: 0.8 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_apt_1', x: 27, y: 50, type: 'desk', name: '套房廚房碗櫃',
            lootPool: [
                { itemId: 'canned_food', minCount: 1, maxCount: 3, chance: 0.9 },
                { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.85 }
            ]
        }));
        this.containers.push(new Container({
            id: 'c_apt_2', x: 27, y: 60, type: 'crate', name: '倖存者物資箱',
            lootPool: [
                { itemId: 'wood_plank', minCount: 2, maxCount: 5, chance: 1.0 },
                { itemId: 'baseball_bat', minCount: 1, maxCount: 1, chance: 0.8 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_center_bunker', x: 53, y: 53, type: 'military_crate', name: '避難所軍事指揮箱',
            lootPool: [
                { itemId: 'rifle_ammo', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'medkit', minCount: 1, maxCount: 2, chance: 1.0 },
                { itemId: 'canned_food', minCount: 2, maxCount: 4, chance: 1.0 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_mech_assembly', x: 79, y: 51, type: 'crate', name: '裝配工具箱',
            lootPool: [
                { itemId: 'scrap_metal', minCount: 3, maxCount: 6, chance: 1.0 },
                { itemId: 'wood_plank', minCount: 3, maxCount: 6, chance: 1.0 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_gun_vault', x: 34, y: 83, type: 'vault', name: '俱樂部絕密軍火金庫',
            lootPool: [
                { itemId: 'rifle_ammo', minCount: 3, maxCount: 5, chance: 1.0 },
                { itemId: 'shotgun_ammo', minCount: 2, maxCount: 4, chance: 1.0 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_gas_mart', x: 55, y: 76, type: 'shelf', name: '加油站零食架',
            lootPool: [
                { itemId: 'soda', minCount: 2, maxCount: 4, chance: 1.0 },
                { itemId: 'canned_food', minCount: 1, maxCount: 3, chance: 0.9 }
            ]
        }));

        this.containers.push(new Container({
            id: 'c_bio_lab', x: 76, y: 83, type: 'med_cabinet', name: '核心病毒冷藏儲存箱',
            lootPool: [
                { itemId: 'medkit', minCount: 2, maxCount: 3, chance: 1.0 },
                { itemId: 'bandage', minCount: 2, maxCount: 4, chance: 1.0 }
            ]
        }));

        let forageIndex = 0;
        for (let y = 18; y < this.rows - 8; y += 23) {
            const x = 100 + ((y * 7) % 49);
            if (this.grid[x][y] !== TILE_TYPES.FOREST_FLOOR) continue;
            this.containers.push(new Container({
                id: `wild_berries_${forageIndex++}`,
                x, y, type: 'berry_bush', name: '野生莓果灌木', searchTime: 0.8,
                lootPool: [{ itemId: 'wild_berries', minCount: 2, maxCount: 5, chance: 1.0 }]
            }));
        }

        for (const [index, tree] of (this.fruitTreeTiles || []).entries()) {
            this.containers.push(new Container({
                id: `forest_fruit_tree_${index}`, x: tree.x, y: tree.y, type: 'fruit_tree', name: '野生果樹', searchTime: 1.1,
                lootPool: [{ itemId: 'wild_berries', minCount: 2, maxCount: 5, chance: 1.0 }]
            }));
        }
        for (const [index, [x, y]] of [[237, 24], [243, 27], [247, 25]].entries()) {
            this.containers.push(new Container({
                id: `ice_lake_fish_${index}`, x, y, type: 'fishing_spot', name: '冰湖魚群', searchTime: 1.8,
                lootPool: [{ itemId: 'raw_fish', minCount: 1, maxCount: 3, chance: 1.0 }]
            }));
        }
        for (const [index, [x, y]] of [[148, 340], [153, 343], [161, 345]].entries()) {
            this.containers.push(new Container({
                id: `port_fishing_${index}`, x, y, type: 'fishing_spot', name: '港灣魚群', searchTime: 1.8,
                lootPool: [{ itemId: 'raw_fish', minCount: 1, maxCount: 3, chance: 1.0 }]
            }));
        }

        // 草原間零星分布乾草叢，可徒手長按左鍵採集。
        const dryWeedSpots = [];
        let dryWeedIndex = 0;
        for (let x = 5; x < this.cols - 5; x++) {
            for (let y = 5; y < this.rows - 5; y++) {
                if (this.grid[x][y] !== TILE_TYPES.GRASSLAND || Math.random() > 0.024) continue;
                if (dryWeedSpots.some(point => Math.hypot(point.x - x, point.y - y) < 2.8)) continue;
                if (this.containers.some(container => Math.hypot(container.x - x, container.y - y) < 2.0)) continue;
                dryWeedSpots.push({ x, y });
                this.scenery.push({ type: 'grass_tuft', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.25) });
                this.containers.push(new Container({
                    id: `dry_weeds_${dryWeedIndex++}`, x, y, type: 'dry_weeds', name: '乾枯雜草', searchTime: 0.8,
                    lootPool: [{ itemId: 'dry_weeds', minCount: 1, maxCount: 3, chance: 1.0 }]
                }));
            }
        }

        // 草原與林地空地增加可採集的小石子，右鍵可撿起並放入背包。
        let smallStoneIndex = 0, stoneAttempts = 0;
        while (smallStoneIndex < 300 && stoneAttempts++ < 24000) {
            const x = 140 + Math.floor(Math.random() * Math.max(1, Math.min(280, this.cols - 142)));
            const y = 325 + Math.floor(Math.random() * Math.max(1, Math.min(210, this.rows - 327)));
            const tile = this.grid[x]?.[y];
            if (![TILE_TYPES.GRASSLAND, TILE_TYPES.WASTELAND, TILE_TYPES.FOREST_FLOOR].includes(tile) || this.isBlockedTile(tile)) continue;
            if (this.buildings.some(building => x >= building.x1 && x <= building.x2 && y >= building.y1 && y <= building.y2)) continue;
            if (this.containers.some(container => Math.hypot(container.x - x, container.y - y) < 1.8)) continue;
            const id = `loose_stone_${smallStoneIndex++}`;
            this.containers.push(new Container({
                id, x, y, type: 'ground_loot', name: '地上的小石子', searchTime: 0.2,
                lootPool: [{ itemId: 'stone', minCount: 1, maxCount: 2, chance: 1 }]
            }));
        }

        // 草原空地點綴更多雜草叢，與可採集的乾枯雜草相互分布。
        for (let x = 1; x < this.cols - 1; x += 3) for (let y = 300; y < Math.min(550, this.rows - 1); y += 3) {
            if (this.grid[x]?.[y] !== TILE_TYPES.GRASSLAND || Math.random() > 0.2) continue;
            if (this.scenery.some(prop => prop.type === 'grass_tuft' && Math.hypot(prop.x - x, prop.y - y) < 2.2)) continue;
            this.scenery.push({ type: 'grass_tuft', x, y, isoDepth: IsoEngine.getDepth(x, y, 0.25) });
        }

        const roomShelves = [
            ['c_hosp_supply_shelf', 51, 30, '醫院耗材架', [['bandage', 2, 4], ['medkit', 1, 2]]],
            ['c_hosp_food_shelf', 59, 30, '醫院備餐架', [['canned_food', 1, 3], ['water_bottle', 1, 2]]],
            ['c_police_evidence_shelf', 79, 30, '警局證物架', [['pistol_ammo', 1, 3], ['bandage', 1, 2]]],
            ['c_police_armory_shelf', 84, 32, '警局裝備架', [['pistol_ammo', 1, 3], ['shotgun_ammo', 1, 2]]],
            ['c_apt_pantry_shelf', 31, 54, '公寓食品櫃', [['canned_food', 2, 4], ['soda', 1, 2]]],
            ['c_apt_kitchen_shelf', 29, 62, '公寓廚房架', [['canned_food', 1, 3], ['water_bottle', 1, 2]]],
            ['c_factory_parts_shelf', 83, 55, '工廠零件架', [['scrap_metal', 3, 6], ['wrench', 1, 1, 0.025]]],
            ['c_factory_tool_shelf', 76, 58, '工廠工具架', [['scrap_metal', 2, 4], ['broken_welding_torch', 1, 1, 0.015]]],
            ['c_sawmill_lumber_shelf', 171, 172, '鋸木廠木料堆', [['wood_plank', 4, 8], ['scrap_metal', 1, 3]]],
            ['c_sawmill_tool_shelf', 180, 172, '鋸木廠工具架', [['wood_plank', 2, 5], ['axe', 1, 1, 0.12]]],
            ['c_sawmill_supply_shelf', 171, 179, '鋸木廠維修物資', [['generator_parts', 1, 3, 0.6], ['dry_weeds', 2, 4]]],
            ['c_sawmill_sawbench', 151, 163, '鋸木工棚工具台', [['saw', 1, 1], ['scrap_metal', 2, 5]]],
            ['c_sawmill_drying_stock', 194, 164, '乾燥倉木板堆', [['wood_plank', 8, 14], ['wood_plank', 5, 10]]],
            ['c_sawmill_repair_rack', 151, 192, '鋸片維修料架', [['saw', 1, 1, 0.2], ['scrap_metal', 3, 8]]],
            ['c_sawmill_bunkhouse_locker', 169, 194, '伐木工置物櫃', [['wood_plank', 4, 9], ['canned_food', 1, 2]]],
            ['c_sawmill_machine_parts', 195, 190, '林場機具零件架', [['generator_parts', 1, 4], ['scrap_metal', 4, 9]]],
            ['c_mine_tools', 190, 60, '礦工採掘工具架', [['pickaxe', 1, 1], ['crowbar', 1, 1, 0.25], ['saw', 1, 1, 0.08]]],
            ['c_mine_supply', 207, 60, '煤礦工具間物資箱', [['pickaxe', 1, 1], ['scrap_metal', 6, 12], ['coal', 8, 15]]],
            ['c_mine_barracks', 225, 60, '礦工宿舍置物櫃', [['canned_food', 2, 5], ['water_bottle', 1, 3], ['coal', 4, 8]]],
            ['c_mine_stockpile', 191, 80, '煤礦燃料與廢鐵庫', [['coal', 12, 20], ['scrap_metal', 8, 16]]],
            ['c_desert_armory_rack', 49, 345, '基地武器架', [['pistol_ammo', 6, 12], ['rifle_ammo', 5, 10], ['shotgun_ammo', 3, 8], ['medkit', 1, 2], ['scrap_metal', 3, 6]]],
            ['c_desert_armory_locker', 56, 348, '基地軍械櫃', [['pistol_ammo', 4, 10], ['crowbar', 1, 1, 0.2], ['wrench', 1, 1, 0.12], ['generator_parts', 1, 3]]],
            ['c_desert_barracks_locker', 89, 345, '基地士兵置物櫃', [['bandage', 1, 3], ['pistol_ammo', 2, 6], ['water_bottle', 1, 2]]],
            ['c_desert_barracks_footlocker', 94, 348, '基地行軍背包', [['canned_food', 2, 4], ['water_bottle', 1, 3], ['rifle_ammo', 2, 6]]],
            ['c_desert_mess_rations', 89, 375, '基地伙房乾糧架', [['canned_food', 3, 6], ['water_bottle', 2, 4], ['soda', 1, 3]]],
            ['c_desert_mess_medkit', 94, 378, '基地急救櫃', [['bandage', 2, 5], ['medkit', 1, 2]]],
            ['c_desert_maintenance_parts', 49, 375, '基地維修零件架', [['scrap_metal', 6, 12], ['generator_parts', 2, 5], ['battery', 1, 3]]],
            ['c_gas_tools_shelf', 59, 76, '加油站工具架', [['scrap_metal', 1, 3], ['wrench', 1, 1, 0.015]]],
            ['c_gas_repair_shelf', 61, 75, '加油站維修櫃', [['scrap_metal', 1, 3], ['broken_welding_torch', 1, 1, 0.01]]]
        ];
        for (const [id, x, y, name, loot] of roomShelves) {
            this.containers.push(new Container({
                id, x, y, type: 'shelf', name,
                lootPool: loot.map(([itemId, minCount, maxCount, chance = 1.0]) => ({ itemId, minCount, maxCount, chance }))
            }));
        }

        for (const [id, x, y, name, loot] of [
            ['c_sand_clinic_cabinet', 26, 242, '黃沙城診所藥櫃', [['bandage', 1, 3], ['water_bottle', 1, 2]]],
            ['c_sand_market_shelf', 44, 242, '黃沙城雜貨架', [['canned_food', 2, 5], ['soda', 1, 3]]],
            ['c_sand_inn_locker', 26, 261, '沙漠旅店置物櫃', [['water_bottle', 2, 4], ['scrap_metal', 1, 3]]],
            ['c_sand_warehouse', 44, 261, '舊市集儲藏箱', [['canned_food', 1, 3], ['crowbar', 1, 1, 0.08]]]
        ]) {
            this.containers.push(new Container({
                id, x, y, type: 'shelf', name,
                lootPool: loot.map(([itemId, minCount, maxCount, chance = 1.0]) => ({ itemId, minCount, maxCount, chance }))
            }));
        }

        // 港區遺留的標準貨櫃與少數上鎖貨櫃；撬棍可打開上鎖貨櫃。
        const cargoContainers = [
            ['port_cargo_01', 130, 317, '港區食品貨櫃', false, [['canned_food', 5, 9], ['water_bottle', 3, 6]]],
            ['port_cargo_02', 136, 324, '上鎖的軍需貨櫃', true, [['pistol_ammo', 3, 7], ['shotgun_ammo', 2, 4], ['medkit', 1, 2]]],
            ['port_cargo_03', 178, 319, '港區木材貨櫃', false, [['wood_plank', 8, 14], ['scrap_metal', 2, 5]]],
            ['port_cargo_04', 184, 326, '上鎖的機具貨櫃', true, [['generator_parts', 3, 6], ['scrap_metal', 8, 14], ['broken_welding_torch', 1, 1, 0.25]]],
            ['port_cargo_05', 125, 326, '港區救援物資貨櫃', false, [['bandage', 2, 5], ['canned_food', 3, 6], ['crowbar', 1, 1, 0.12]]],
            ['port_cargo_06', 194, 317, '港區煤炭貨櫃', false, [['coal', 8, 16], ['scrap_metal', 3, 7]]]
        ];
        for (const [id, x, y, name, locked, loot] of cargoContainers) {
            this.containers.push(new Container({
                id, x, y, type: 'cargo_container', name, locked, searchTime: 2.2,
                lootPool: loot.map(([itemId, minCount, maxCount, chance = 1.0]) => ({ itemId, minCount, maxCount, chance }))
            }));
        }
        for (const [id, x, y, name] of [
            ['hut_supply_snowline', 86, 136, '雪線小屋補給箱'],
            ['hut_supply_north_forest', 369, 149, '林間小屋補給箱'],
            ['hut_supply_east_forest', 456, 209, '東境小屋補給箱']
        ]) {
            this.containers.push(new Container({
                id, x, y, type: 'crate', name, searchTime: 0.8,
                lootPool: [{ itemId: 'canned_food', minCount: 1, maxCount: 2, chance: 0.75 },
                    { itemId: 'bandage', minCount: 1, maxCount: 2, chance: 0.6 }]
            }));
        }
    }

    spawnSalvage() {
        const tryPlace = (type, groundTile, minX, maxX, minY, maxY, count) => {
            const candidates = [];
            for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) {
                if (this.grid[x]?.[y] !== groundTile) continue;
                if (this.containers.some(c => Math.hypot(c.x - x, c.y - y) < 1.8)) continue;
                if (this.scenery.some(p => Math.hypot(p.x - x, p.y - y) < 2.2)) continue;
                if (this.buildings.some(building => building.doors?.some(door => Math.abs(door.x - x) <= 3 && Math.abs(door.y - y) <= 3))) continue;
                if (Math.hypot(x - 155, y - 278) < 5) continue;
                candidates.push({ x, y });
            }
            for (let i = candidates.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
            }
            let placed = 0;
            for (const { x, y } of candidates) {
                if (placed >= count) break;
                if (this.grid[x]?.[y] !== groundTile || this.scenery.some(p => Math.hypot(p.x - x, p.y - y) < 2.7)) continue;
                this.scenery.push({ type, x, y, groundTile, isoDepth: IsoEngine.getDepth(x, y, 0.8) });
                this.grid[x][y] = type === 'car_wreck' ? TILE_TYPES.CAR_WRECK : TILE_TYPES.INDUSTRIAL_MACHINE;
                placed++;
            }
        };
        // Abandoned cars line the sidewalks beside the downtown asphalt roads.
        tryPlace('car_wreck', TILE_TYPES.SIDEWALK, 108, 224, 232, 322, 28);
        tryPlace('industrial_machine', TILE_TYPES.WORKSHOP_FLOOR, 173, 186, 267, 283, 5);
        tryPlace('generator_wreck', TILE_TYPES.WORKSHOP_FLOOR, 173, 186, 267, 283, 2);

        // Small abandoned desert camps: ash rings, collapsed tents, wrecks, and scattered supplies.
        const camps = [
            { x: 108, y: 320, id: 'camp_north' }, { x: 107, y: 367, id: 'camp_mid' },
            { x: 108, y: 418, id: 'camp_south' }, { x: 148, y: 397, id: 'camp_east' }
        ];
        for (const camp of camps) {
            for (let x = camp.x - 5; x <= camp.x + 12; x++) for (let y = camp.y - 5; y <= camp.y + 7; y++) {
                const tile = this.grid[x]?.[y];
                if (tile === undefined || [TILE_TYPES.WALL, TILE_TYPES.DOORWAY, TILE_TYPES.RIVER,
                    TILE_TYPES.RIVER_BANK, TILE_TYPES.CANAL_BANK, TILE_TYPES.OCEAN, TILE_TYPES.LAKE].includes(tile) ||
                    this.buildings.some(b => x >= b.x1 && x <= b.x2 && y >= b.y1 && y <= b.y2)) continue;
                this.grid[x][y] = TILE_TYPES.DESERT;
                this.terrainBlendColors.delete(`${x},${y}`);
            }
            this.scenery.push({ type: 'cold_campfire', x: camp.x, y: camp.y, isoDepth: IsoEngine.getDepth(camp.x, camp.y, 0.25) });
            this.scenery.push({ type: 'camp_tent', x: camp.x - 4, y: camp.y - 2, isoDepth: IsoEngine.getDepth(camp.x - 4, camp.y - 2, 0.6) });
            const wreckX = camp.x + 9, wreckY = camp.y + 3;
            if (![TILE_TYPES.WALL, TILE_TYPES.DOORWAY].includes(this.grid[wreckX]?.[wreckY]) &&
                !this.buildings.some(b => wreckX >= b.x1 && wreckX <= b.x2 && wreckY >= b.y1 && wreckY <= b.y2)) {
                this.grid[wreckX][wreckY] = TILE_TYPES.CAR_WRECK;
                this.scenery.push({ type: 'car_wreck', x: wreckX, y: wreckY, groundTile: TILE_TYPES.DESERT,
                    isoDepth: IsoEngine.getDepth(wreckX, wreckY, 0.8) });
            }
            this.containers.push(new Container({
                id: `${camp.id}_bag`, x: camp.x - 2, y: camp.y + 4, type: 'ground_loot', name: '遺留的補給袋', searchTime: 0.7,
                lootPool: [{ itemId: 'canned_food', minCount: 1, maxCount: 3, chance: 0.9 },
                    { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.85 },
                    { itemId: 'bandage', minCount: 1, maxCount: 2, chance: 0.45 }]
            }));
            this.containers.push(new Container({
                id: `${camp.id}_crate`, x: camp.x + 3, y: camp.y - 3, type: 'ground_loot', name: '散落的營地物資', searchTime: 0.7,
                lootPool: [{ itemId: 'scrap_metal', minCount: 1, maxCount: 4, chance: 0.7 },
                    { itemId: 'wood_plank', minCount: 1, maxCount: 3, chance: 0.75 },
                    { itemId: 'bandage', minCount: 1, maxCount: 1, chance: 0.3 }]
            }));
        }

        // Tower interiors contain searchable supplies at stair-connected floors.
        for (const building of this.buildings.filter(b => b.floorCount >= 3)) {
            const x = Math.min(building.x2 - 2, building.x1 + 4);
            const y = Math.min(building.y2 - 2, building.y1 + 4);
            const firstFloorShelf = new Container({
                id: `${building.id}_interior_shelf`, x, y, type: 'shelf',
                name: `${building.name}室內貨架`, searchTime: 1.1,
                lootPool: [
                    { itemId: 'canned_food', minCount: 1, maxCount: 3, chance: 0.75 },
                    { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.65 },
                    { itemId: 'bandage', minCount: 1, maxCount: 2, chance: 0.4 },
                    { itemId: 'scrap_metal', minCount: 1, maxCount: 2, chance: 0.25 }
                ]
            });
            firstFloorShelf.floorLevel = 1;
            this.containers.push(firstFloorShelf);
            for (let floor = 2; floor < building.floorCount; floor++) {
                const shelf = new Container({
                    id: `${building.id}_interior_shelf_${floor + 1}`, x: Math.min(building.x2 - 2, building.x1 + 4 + (floor % 2) * 2),
                    y: Math.min(building.y2 - 2, building.y1 + 4 + (floor % 2) * 2), type: 'shelf',
                    name: `${building.name}${floor + 1}樓貨架`, searchTime: 1.1,
                    lootPool: [
                        { itemId: 'canned_food', minCount: 1, maxCount: 3, chance: 0.65 },
                        { itemId: 'water_bottle', minCount: 1, maxCount: 2, chance: 0.55 },
                        { itemId: 'bandage', minCount: 1, maxCount: 2, chance: 0.35 },
                        { itemId: 'scrap_metal', minCount: 1, maxCount: 2, chance: 0.25 }
                    ]
                });
                shelf.floorLevel = floor;
                this.containers.push(shelf);
            }
        }
    }

    isWalkable(wx, wy, radius = 0.35, floorLevel = 0) {
        const minX = Math.floor(wx - radius);
        const maxX = Math.floor(wx + radius);
        const minY = Math.floor(wy - radius);
        const maxY = Math.floor(wy + radius);

        for (let x = minX; x <= maxX; x++) {
            for (let y = minY; y <= maxY; y++) {
                if (x < 0 || x >= this.cols || y < 0 || y >= this.rows) {
                    return false;
                }
                if (this.grid[x][y] === TILE_TYPES.TREE) {
                    const dx = wx - (x + 0.5), dy = wy - (y + 0.5);
                    if (dx * dx + dy * dy < (radius + TREE_COLLISION_RADIUS) ** 2) return false;
                    continue;
                }
                if (this.isBlockedTile(this.grid[x][y])) {
                    const closestX = Math.max(x, Math.min(wx, x + 1));
                    const closestY = Math.max(y, Math.min(wy, y + 1));
                    if ((wx - closestX) ** 2 + (wy - closestY) ** 2 < radius ** 2) return false;
                }
                if (floorLevel > 0 && this.floorWalls.some(wall => wall.floor === floorLevel && x === wall.x && y === wall.y)) return false;
            }
        }
        return true;
    }

    isWithinPlacementRange(tileX, tileY, playerX, playerY, radius = 5) {
        const centerX = Math.round(playerX), centerY = Math.round(playerY);
        if (radius === 5) return tileX >= centerX - 5 && tileX < centerX + 5 && tileY >= centerY - 5 && tileY < centerY + 5;
        return Math.abs(tileX - centerX) <= radius && Math.abs(tileY - centerY) <= radius;
    }

    isValidPlacementTile(x, y) {
        if (!Number.isInteger(x) || !Number.isInteger(y) || x < 1 || x >= this.cols - 1 || y < 1 || y >= this.rows - 1) return false;
        const tile = this.grid[x]?.[y];
        return tile !== undefined && !this.isBlockedTile(tile) && tile !== TILE_TYPES.RIVER && tile !== TILE_TYPES.LAKE && tile !== TILE_TYPES.OCEAN;
    }

    isBlockedTile(tileType) {
        return tileType === TILE_TYPES.WALL || tileType === TILE_TYPES.CLOSED_DOOR || tileType === TILE_TYPES.TREE || tileType === TILE_TYPES.ROCK ||
            tileType === TILE_TYPES.CAR_WRECK || tileType === TILE_TYPES.INDUSTRIAL_MACHINE || tileType === TILE_TYPES.MOUNTAIN;
    }

    isOnRiver(wx, wy, radius = 0.25) {
        const minX = Math.floor(wx - radius), maxX = Math.floor(wx + radius);
        const minY = Math.floor(wy - radius), maxY = Math.floor(wy + radius);
        for (let x = minX; x <= maxX; x++) {
            for (let y = minY; y <= maxY; y++) {
                if ([TILE_TYPES.RIVER, TILE_TYPES.LAKE, TILE_TYPES.OCEAN].includes(this.grid[x]?.[y])) return true;
            }
        }
        return false;
    }

    isProjectileBlocked(wx, wy) {
        const x = Math.floor(wx), y = Math.floor(wy);
        return x < 0 || x >= this.cols || y < 0 || y >= this.rows || this.isBlockedTile(this.grid[x][y]);
    }

    /**
     * 繪製 2.5D 可見地面瓦片（螢幕視錐動態裁剪）
     */
    renderGround(ctx, camera, player = null) {
        const canvasW = ctx.canvas.width;
        const canvasH = ctx.canvas.height;

        const viewZ = player?.z || 0;
        const activeBuilding = player?.floorLevel > 0 ? this.getBuildingAt(player.x, player.y) : null;
        if (player?.floorLevel > 0 && !activeBuilding && !player.isFlying) return;
        const c1 = IsoEngine.screenToWorld(0, 0, camera, viewZ);
        const c2 = IsoEngine.screenToWorld(canvasW, 0, camera, viewZ);
        const c3 = IsoEngine.screenToWorld(0, canvasH, camera, viewZ);
        const c4 = IsoEngine.screenToWorld(canvasW, canvasH, camera, viewZ);

        const minX = Math.max(0, Math.floor(Math.min(c1.wx, c2.wx, c3.wx, c4.wx)) - 2);
        const maxX = Math.min(this.cols - 1, Math.ceil(Math.max(c1.wx, c2.wx, c3.wx, c4.wx)) + 2);
        const minY = Math.max(0, Math.floor(Math.min(c1.wy, c2.wy, c3.wy, c4.wy)) - 2);
        const maxY = Math.min(this.rows - 1, Math.ceil(Math.max(c1.wy, c2.wy, c3.wy, c4.wy)) + 2);

        for (let x = minX; x <= maxX; x++) {
            for (let y = minY; y <= maxY; y++) {
                if (player?.floorLevel > 0 && activeBuilding && (x < activeBuilding.x1 || x > activeBuilding.x2 || y < activeBuilding.y1 || y > activeBuilding.y2)) continue;
                let tileType = this.grid[x][y];
                if (player && [TILE_TYPES.STAIRS_UP, TILE_TYPES.STAIRS_DOWN].includes(tileType) &&
                    !this.getStairwellAt(x + 0.5, y + 0.5, player.floorLevel || 0)) {
                    tileType = this.buildings.find(building => x >= building.x1 + 1 && x <= building.x2 - 1 && y >= building.y1 + 1 && y <= building.y2 - 1)?.floorType ?? TILE_TYPES.RESIDENTIAL_FLOOR;
                }
                if (tileType === TILE_TYPES.WALL) continue;
                // Walls block sight indoors and outdoors; uncovered terrain on
                // the far side of a building should not show through it.

                const floorZ = this.getFloorLevelAt(x, y, player);
                const { x: sx, y: sy } = IsoEngine.worldToScreen(x, y, floorZ, camera);

                if (!IsoEngine.isVisible(sx, sy, ISO_CONFIG.TILE_WIDTH, canvasW, canvasH)) {
                    continue;
                }
                // Skip expensive sight traces for tiles outside the viewport.
                const blockedByWall = player && !this.isVisibleToPlayer(x, y, player.x, player.y, player.floorLevel || 0);

                let fillColor = '#1c1917';
                let strokeColor = 'rgba(0, 0, 0, 0.2)';

                switch (tileType) {
                    case TILE_TYPES.ROAD:
                        fillColor = ((x + y) % 2 === 0) ? '#18181b' : '#27272a';
                        break;
                    case TILE_TYPES.SIDEWALK:
                        fillColor = ((x + y) % 2 === 0) ? '#a7adb1' : '#9ba2a6';
                        strokeColor = '#737c81';
                        break;
                    case TILE_TYPES.SUBURB_LAWN:
                        fillColor = ((x + y) % 2 === 0) ? '#2e5b27' : '#35682d';
                        strokeColor = 'rgba(0, 0, 0, 0.15)';
                        break;
                    case TILE_TYPES.SUBURB_FLOOR:
                        fillColor = '#a16207';
                        break;
                    case TILE_TYPES.CITY_PARK:
                        fillColor = ((x + y) % 2 === 0) ? '#397443' : '#43804c';
                        strokeColor = '#285933';
                        break;
                    case TILE_TYPES.STAIRS:
                    case TILE_TYPES.STAIRS_UP:
                    case TILE_TYPES.STAIRS_DOWN:
                        fillColor = '#92400e';
                        strokeColor = '#fbbf24';
                        break;
                    case TILE_TYPES.FARMLAND_SOIL:
                        fillColor = ((x + y) % 2 === 0) ? '#3b2614' : '#2f1e10';
                        strokeColor = '#24160a';
                        break;
                    case TILE_TYPES.WET_SOIL:
                        fillColor = ((x + y) % 2 === 0) ? '#254b50' : '#1e4147';
                        strokeColor = '#16343a';
                        break;
                    case TILE_TYPES.FOREST_FLOOR:
                        fillColor = ((x + y) % 2 === 0) ? '#23452b' : '#1d3a25';
                        strokeColor = '#142b1b';
                        break;
                    case TILE_TYPES.GRASSLAND:
                        fillColor = ((x + y) % 2 === 0) ? '#4b7d35' : '#56883b';
                        strokeColor = '#365c2a';
                        break;
                    case TILE_TYPES.MOUNTAIN:
                        fillColor = ((x + y) % 2 === 0) ? '#899ba3' : '#a7b6bd';
                        strokeColor = '#647780';
                        break;
                    case TILE_TYPES.SNOW:
                        fillColor = ((x + y) % 2 === 0) ? '#dbeafe' : '#bfdbfe';
                        strokeColor = '#93c5fd';
                        break;
                    case TILE_TYPES.DESERT:
                        fillColor = ((x + y) % 2 === 0) ? '#b89556' : '#c8a767';
                        strokeColor = '#8e7140';
                        break;
                    case TILE_TYPES.WASTELAND:
                        fillColor = ((x + y) % 2 === 0) ? '#8b7750' : '#998457';
                        strokeColor = '#6b5c3e';
                        break;
                    case TILE_TYPES.SAND_CITY_FLOOR:
                        fillColor = ((x + y) % 2 === 0) ? '#b89556' : '#c8a767';
                        strokeColor = '#8e7140';
                        break;
                    case TILE_TYPES.RIVER:
                    case TILE_TYPES.LAKE:
                    case TILE_TYPES.OCEAN:
                        fillColor = ((x + y) % 2 === 0) ? '#075985' : '#0c4a6e';
                        strokeColor = '#38bdf8';
                        break;
                    case TILE_TYPES.RIVER_BRIDGE:
                        fillColor = ((x + y) % 2 === 0) ? '#075985' : '#0c4a6e';
                        strokeColor = '#38bdf8';
                        break;
                    case TILE_TYPES.RIVER_BANK:
                        fillColor = '#8b7355';
                        strokeColor = '#6b573f';
                        break;
                    case TILE_TYPES.CANAL_BANK:
                        fillColor = ((x + y) % 2 === 0) ? '#64748b' : '#718096';
                        strokeColor = '#475569';
                        break;
                    case TILE_TYPES.BRIDGE:
                        fillColor = ((x + y) % 2 === 0) ? '#a16207' : '#854d0e';
                        strokeColor = '#713f12';
                        break;
                    case TILE_TYPES.TREE:
                    case TILE_TYPES.ROCK:
                    case TILE_TYPES.CAR_WRECK:
                    case TILE_TYPES.INDUSTRIAL_MACHINE:
                        fillColor = '#23452b';
                        strokeColor = '#142b1b';
                        break;
                    case TILE_TYPES.DIRT_PATH:
                        fillColor = ((x + y) % 2 === 0) ? '#574129' : '#4d3822';
                        strokeColor = '#3d2b19';
                        break;
                    case TILE_TYPES.STORE_FLOOR:
                        fillColor = '#0284c7';
                        break;
                    case TILE_TYPES.CLINIC_FLOOR:
                        fillColor = '#0d9488';
                        break;
                    case TILE_TYPES.POLICE_FLOOR:
                        fillColor = '#475569';
                        break;
                    case TILE_TYPES.WORKSHOP_FLOOR:
                        fillColor = '#78350f';
                        break;
                    case TILE_TYPES.RESIDENTIAL_FLOOR:
                        fillColor = '#9a3412';
                        break;
                    case TILE_TYPES.MILITARY_FLOOR:
                        fillColor = '#1e293b';
                        break;
                    case TILE_TYPES.PLAZA_PAVER:
                        fillColor = '#334155';
                        break;
                    case TILE_TYPES.CONCRETE:
                        fillColor = ((x + y) % 2 === 0) ? '#a7adb1' : '#9ba2a6';
                        strokeColor = '#737c81';
                        break;
                    case TILE_TYPES.DOORWAY:
                        fillColor = '#f59e0b';
                        break;
                    case TILE_TYPES.CLOSED_DOOR:
                        fillColor = '#713f12';
                        strokeColor = '#fbbf24';
                        break;
                    default:
                        fillColor = ((x + y) % 2 === 0) ? '#141416' : '#1c1c1f';
                        break;
                }

                // Natural ground is rendered without checkerboard tile borders.
                // Transition colors are blended across neighboring cells so biome seams read as terrain, not patches.
                if ([TILE_TYPES.FOREST_FLOOR, TILE_TYPES.GRASSLAND, TILE_TYPES.WASTELAND,
                    TILE_TYPES.DESERT, TILE_TYPES.SNOW, TILE_TYPES.MOUNTAIN].includes(tileType)) {
                    const baseTerrain = {
                        [TILE_TYPES.FOREST_FLOOR]: '#25452d', [TILE_TYPES.GRASSLAND]: '#4f7e38',
                        [TILE_TYPES.WASTELAND]: '#907d52', [TILE_TYPES.DESERT]: '#c0a062',
                        [TILE_TYPES.SNOW]: '#cbdff1', [TILE_TYPES.MOUNTAIN]: '#96a6ad'
                    }[tileType];
                    fillColor = this.terrainBlendColors.get(`${x},${y}`) || baseTerrain;
                    strokeColor = 'rgba(0, 0, 0, 0.025)';
                }

                if (blockedByWall) {
                    fillColor = '#020308';
                    strokeColor = '#020308';
                }
                IsoEngine.drawTile(ctx, sx, sy, fillColor, strokeColor);
                if (tileType === TILE_TYPES.CLOSED_DOOR) {
                    ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.5;
                    ctx.fillRect(sx - 7, sy - 25, 14, 24);
                    ctx.strokeRect(sx - 7, sy - 25, 14, 24);
                    ctx.fillStyle = '#fbbf24'; ctx.fillRect(sx + 3, sy - 14, 2, 2);
                }
                if ([TILE_TYPES.STAIRS, TILE_TYPES.STAIRS_UP, TILE_TYPES.STAIRS_DOWN].includes(tileType)) {
                    // Readable 2.5D stairwell: a run of treads with side rails.
                    ctx.save();
                    ctx.strokeStyle = '#fbbf24';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(sx - 7, sy - 7); ctx.lineTo(sx + 7, sy + 7);
                    ctx.moveTo(sx - 10, sy - 8); ctx.lineTo(sx + 4, sy + 6);
                    ctx.moveTo(sx - 4, sy - 10); ctx.lineTo(sx + 10, sy + 4);
                    for (let step = -4; step <= 4; step += 4) {
                        ctx.moveTo(sx + step - 3, sy + step + 1);
                        ctx.lineTo(sx + step + 3, sy + step - 1);
                    }
                    ctx.stroke();
                    ctx.fillStyle = '#fef3c7'; ctx.font = 'bold 11px sans-serif';
                    ctx.fillText(tileType === TILE_TYPES.STAIRS_DOWN ? '下' : '上', sx, sy - 12);
                    ctx.restore();
                }
                if (tileType === TILE_TYPES.MOUNTAIN) {
                    IsoEngine.drawIsoBlock(ctx, sx, sy, 22, '#a7b6bd', '#899ba3', '#647780');
                }
                if (tileType === TILE_TYPES.RIVER_BRIDGE) {
                    ctx.strokeStyle = 'rgba(180, 130, 65, 0.9)';
                    ctx.lineWidth = 2;
                    for (const plankOffset of [-4, 0, 4]) {
                        ctx.beginPath(); ctx.moveTo(sx - 7, sy + plankOffset - 2); ctx.lineTo(sx + 7, sy + plankOffset + 2); ctx.stroke();
                    }
                }

                const isCenterLine = (x === 41 || x === 69 || y === 41 || y === 69);
                if (tileType === TILE_TYPES.ROAD && isCenterLine && (x + y) % 3 === 0) {
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
                    ctx.fillRect(sx - 3, sy - 2, 6, 4);
                }
            }
        }

        for (const crop of this.growingCrops) {
            const { x: sx, y: sy } = IsoEngine.worldToScreen(crop.x, crop.y, 0, camera);
            if (!IsoEngine.isVisible(sx, sy, 32, canvasW, canvasH)) continue;
            ctx.font = `${14 + crop.growth * 10}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(crop.cropType === 'crop_pumpkin' ? '🌿' : '🌱', sx, sy - 4);
        }
    }

    renderActiveFloorDeck(ctx, camera, player) {
        const building = this.getBuildingAt(player?.x ?? -1, player?.y ?? -1);
        if (!building || !(player.floorLevel > 0)) return;
        const elevation = this.getPlayerFloorElevation(player);
        // Draw a full, continuous occupied-storey deck. Ground tiles alone can
        // look like floating props when the source map has only one floor plan.
        ctx.save();
        for (let x = building.x1 + 1; x < building.x2; x++) for (let y = building.y1 + 1; y < building.y2; y++) {
            const pos = IsoEngine.worldToScreen(x + 0.5, y + 0.5, elevation, camera);
            if (!IsoEngine.isVisible(pos.x, pos.y, 40, ctx.canvas.width, ctx.canvas.height)) continue;
            const woodFloor = [TILE_TYPES.RESIDENTIAL_FLOOR, TILE_TYPES.SUBURB_FLOOR].includes(building.floorType);
            const shade = (x + y + player.floorLevel) % 2 === 0;
            const color = woodFloor ? (shade ? '#9a7959' : '#a48564') : (shade ? '#c7cdd1' : '#d0d5d8');
            IsoEngine.drawTile(ctx, pos.x, pos.y, color, 'rgba(15,23,42,0.08)');
            ctx.strokeStyle = woodFloor ? 'rgba(64,42,25,0.28)' : 'rgba(71,85,105,0.2)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            if (woodFloor) {
                const offset = (y % 2) * 3;
                ctx.moveTo(pos.x - ISO_CONFIG.TILE_WIDTH * 0.28, pos.y + offset);
                ctx.lineTo(pos.x + ISO_CONFIG.TILE_WIDTH * 0.28, pos.y + offset);
            } else {
                ctx.moveTo(pos.x - 3, pos.y - ISO_CONFIG.TILE_HEIGHT * 0.18);
                ctx.lineTo(pos.x + 3, pos.y + ISO_CONFIG.TILE_HEIGHT * 0.18);
            }
            ctx.stroke();
        }
        ctx.restore();
        const top = IsoEngine.worldToScreen(building.x1 + 0.5, building.y1 + 0.5, elevation, camera);
        const right = IsoEngine.worldToScreen(building.x2 + 0.5, building.y1 + 0.5, elevation, camera);
        const bottom = IsoEngine.worldToScreen(building.x2 + 0.5, building.y2 + 0.5, elevation, camera);
        const left = IsoEngine.worldToScreen(building.x1 + 0.5, building.y2 + 0.5, elevation, camera);
        const thickness = 11;
        ctx.save();
        // The interior tiles are drawn at this elevation by renderGround; these
        // thick front edges make the occupied storey read as a solid floor deck.
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(bottom.x, bottom.y); ctx.lineTo(right.x, right.y);
        ctx.lineTo(right.x, right.y + thickness); ctx.lineTo(bottom.x, bottom.y + thickness); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.beginPath(); ctx.moveTo(left.x, left.y); ctx.lineTo(bottom.x, bottom.y);
        ctx.lineTo(bottom.x, bottom.y + thickness); ctx.lineTo(left.x, left.y + thickness); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(226,232,240,0.7)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(left.x, left.y); ctx.lineTo(bottom.x, bottom.y); ctx.lineTo(right.x, right.y); ctx.stroke();
        ctx.restore();
    }

    /**
     * 繪製單塊 2.5D 立體牆壁
     */
    renderWall(ctx, camera, x, y, height = ISO_CONFIG.WALL_HEIGHT, z = 0) {
        const { x: sx, y: sy } = IsoEngine.worldToScreen(x, y, z, camera);
        if (!IsoEngine.isVisible(sx, sy, 90, ctx.canvas.width, ctx.canvas.height)) {
            return;
        }

        const elevatedInterior = z > 0;
        IsoEngine.drawIsoBlock(ctx, sx, sy, height,
            elevatedInterior ? '#d8cbb8' : '#475569',
            elevatedInterior ? '#b09d84' : '#334155',
            elevatedInterior ? '#85745f' : '#1e293b');
        const building = this.buildingFacadeByTile?.get(`${x},${y}`);
        if (building && height > 18) {
            // Layered masonry/concrete courses follow both visible 3D faces.
            // Small staggered seams and corner caps give the wall a built-up
            // structure while keeping the original collision footprint.
            const halfW = ISO_CONFIG.TILE_WIDTH / 2, halfH = ISO_CONFIG.TILE_HEIGHT / 2;
            ctx.save();
            ctx.strokeStyle = elevatedInterior ? 'rgba(58,42,29,.28)' : 'rgba(12,18,25,.36)';
            ctx.lineWidth = 1;
            for (let row = 11; row < height - 5; row += 12) {
                const seamY = sy - height + row;
                ctx.beginPath();
                ctx.moveTo(sx - halfW, seamY);
                ctx.lineTo(sx, seamY + halfH);
                ctx.lineTo(sx + halfW, seamY);
                ctx.stroke();
                const stagger = ((x + y + row) % 2) * 6 - 3;
                ctx.beginPath(); ctx.moveTo(sx + stagger, seamY + halfH); ctx.lineTo(sx + stagger, seamY + halfH + 11); ctx.stroke();
            }
            ctx.fillStyle = elevatedInterior ? '#dbcbb3' : '#74818a';
            ctx.fillRect(sx - 2, sy - height - 2, 4, 5);
            ctx.restore();
        }
        // Weathered glass, sills and chipped render give each façade a little
        // readable material detail without altering the house collision grid.
        if (building && ((x * 7 + y * 11) % 4 === 0)) {
            const floorCount = Math.max(1, building.floorCount || 1);
            const top = sy - height;
            const windowY = top + Math.max(9, height / floorCount * 0.42);
            const warmWindow = (x * 13 + y * 5) % 5 === 0;
            ctx.fillStyle = warmWindow ? 'rgba(251,191,36,.78)' : 'rgba(125,211,252,.72)';
            ctx.strokeStyle = 'rgba(15,23,42,.8)'; ctx.lineWidth = 1.5;
            ctx.fillRect(sx - 5, windowY, 10, Math.max(7, Math.min(14, height / floorCount * 0.42)));
            ctx.strokeRect(sx - 5, windowY, 10, Math.max(7, Math.min(14, height / floorCount * 0.42)));
            ctx.strokeStyle = 'rgba(226,232,240,.62)'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(sx, windowY); ctx.lineTo(sx, windowY + 11); ctx.moveTo(sx - 4, windowY + 5); ctx.lineTo(sx + 4, windowY + 5); ctx.stroke();
            ctx.fillStyle = 'rgba(226,232,240,.62)'; ctx.fillRect(sx - 7, windowY + 12, 14, 2);
        }
        if (!elevatedInterior && building?.floorCount > 1) {
            // Horizontal slab bands and lit windows make the tower's storeys
            // visible instead of reading as one oversized solid wall.
            const floors = building.floorCount;
            ctx.save();
            for (let floor = 1; floor < floors; floor++) {
                const bandY = sy - (height * floor / floors);
                ctx.strokeStyle = 'rgba(226,232,240,0.72)';
                ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(sx - 7, bandY); ctx.lineTo(sx + 7, bandY); ctx.stroke();
                if (floor < floors) {
                    ctx.fillStyle = floor % 2 ? '#93c5fd' : '#cbd5e1';
                    ctx.fillRect(sx - 3, bandY - Math.max(7, height / floors * 0.55), 6, 5);
                }
            }
            ctx.restore();
        }
        ctx.fillStyle = '#64748b';
        ctx.fillRect(sx - 2, sy - height - 3, 4, 3);
    }

    renderScenery(ctx, camera, prop, z = 0, isDriven = false) {
        const { x: sx, y: sy } = IsoEngine.worldToScreen(prop.x, prop.y, z, camera);
        if (!IsoEngine.isVisible(sx, sy, 64, ctx.canvas.width, ctx.canvas.height)) return;
        ctx.save();
        const isAnimal = ['rabbit', 'deer', 'lizard', 'goat', 'bear', 'fox', 'boar'].includes(prop.type);
        if (isAnimal) {
            ctx.translate(sx, 0); ctx.scale(prop.facingScreenX || 1, 1); ctx.translate(-sx, 0);
        }
        if (['deer', 'lizard', 'goat', 'bear', 'fox', 'boar'].includes(prop.type)) {
            const palettes = {
                deer: ['#9a633d','#d6aa7d'], goat: ['#d4c5a6','#f1e6d1'], bear: ['#4b382d','#8a6850'],
                fox: ['#c65d2e','#f2bd7c'], boar: ['#625247','#a18a74'], lizard: ['#61804a','#b3c56d']
            };
            const [coat, light] = palettes[prop.type];
            const scale = prop.type === 'bear' ? 1.45 : prop.type === 'lizard' ? .72 : 1;
            ctx.translate(sx, sy); ctx.scale(scale, scale);
            ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0,2,15,5,0,0,Math.PI*2); ctx.fill();
            const fur = ctx.createLinearGradient(-10,-20,12,2); fur.addColorStop(0,light); fur.addColorStop(.45,coat); fur.addColorStop(1,'#352b25');
            ctx.fillStyle = fur; ctx.strokeStyle = 'rgba(24,20,18,.8)'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.ellipse(-1,-7,12,7,-.08,0,Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(10,-11,5.5,5,0,0,Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(13,-9,3.5,2.5,.2,0,Math.PI*2); ctx.fill();
            ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(11,-13,1.15,0,Math.PI*2); ctx.fill();
            ctx.strokeStyle = '#241b16'; ctx.lineWidth = 2;
            const step = Math.sin(prop.walkCycle || 0) * 2.2;
            for (const [index, lx] of [-8,-3,4,8].entries()) {
                const legStep = index % 2 ? -step : step;
                ctx.beginPath(); ctx.moveTo(lx,-3); ctx.lineTo(lx+(lx<0?-1:1),4 + legStep); ctx.stroke();
            }
            if (prop.type === 'deer' || prop.type === 'goat') {
                ctx.strokeStyle = prop.type === 'deer' ? '#d8c1a0' : '#786b55'; ctx.lineWidth = 1.8;
                ctx.beginPath(); ctx.moveTo(10,-15); ctx.lineTo(8,-20); ctx.lineTo(6,-23); ctx.moveTo(8,-20); ctx.lineTo(11,-22); ctx.moveTo(9,-18); ctx.lineTo(13,-20); ctx.stroke();
            } else if (prop.type === 'bear') {
                ctx.fillStyle = '#38291f'; ctx.beginPath(); ctx.arc(5,-17,3.1,0,Math.PI*2); ctx.fill();
                ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(15,-9,1.5,0,Math.PI*2); ctx.fill();
            } else if (prop.type === 'fox') {
                ctx.fillStyle = '#f5d2a3'; ctx.beginPath(); ctx.moveTo(12,-12); ctx.lineTo(19,-9); ctx.lineTo(12,-7); ctx.closePath(); ctx.fill();
            }
            if (Number.isFinite(prop.health) && Number.isFinite(prop.maxHealth) && prop.health < prop.maxHealth) {
                const barW = prop.type === 'bear' ? 28 : 22;
                ctx.fillStyle = '#17212b'; ctx.fillRect(-barW / 2, -29, barW, 4);
                ctx.fillStyle = prop.health / prop.maxHealth > 0.4 ? '#65d278' : '#ef5959';
                ctx.fillRect(-barW / 2, -29, barW * Math.max(0, prop.health / prop.maxHealth), 4);
            }
            ctx.restore(); return;
        }
        if (prop.type === 'apartment_bed') {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
            ctx.beginPath(); ctx.ellipse(sx + 5, sy - 1, 20, 8, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#5b3928';
            ctx.beginPath(); ctx.moveTo(sx - 15, sy - 8); ctx.lineTo(sx + 2, sy - 17); ctx.lineTo(sx + 23, sy - 7); ctx.lineTo(sx + 5, sy + 2); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#dbeafe';
            ctx.beginPath(); ctx.moveTo(sx - 13, sy - 14); ctx.lineTo(sx + 3, sy - 22); ctx.lineTo(sx + 20, sy - 14); ctx.lineTo(sx + 4, sy - 6); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath(); ctx.moveTo(sx - 10, sy - 15); ctx.lineTo(sx - 2, sy - 19); ctx.lineTo(sx + 6, sy - 15); ctx.lineTo(sx - 2, sy - 11); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(sx - 13, sy - 10); ctx.lineTo(sx + 4, sy - 2); ctx.stroke();
        } else if (prop.type === 'rabbit') {
            const hop = Math.max(0, Math.sin(prop.walkCycle || 0)) * (prop.wanderTargetX == null ? 0.4 : 2.1);
            ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(sx, sy + 2, 10, 4, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#c4a484'; ctx.beginPath(); ctx.ellipse(sx, sy - 5 - hop, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(sx + 6, sy - 9 - hop, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#b98f73'; ctx.beginPath(); ctx.ellipse(sx + 4, sy - 17 - hop, 2, 7, -0.2, 0, Math.PI * 2); ctx.ellipse(sx + 9, sy - 17 - hop, 2, 7, 0.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(sx + 8, sy - 10 - hop, 1, 0, Math.PI * 2); ctx.fill();
            if (Number.isFinite(prop.health) && Number.isFinite(prop.maxHealth) && prop.health < prop.maxHealth) {
                ctx.fillStyle = '#17212b'; ctx.fillRect(sx - 11, sy - 26, 22, 4);
                ctx.fillStyle = prop.health / prop.maxHealth > 0.4 ? '#65d278' : '#ef5959';
                ctx.fillRect(sx - 11, sy - 26, 22 * Math.max(0, prop.health / prop.maxHealth), 4);
            }
        } else if (prop.type === 'tree') {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
            ctx.beginPath(); ctx.ellipse(sx, sy, 18, 8, 0, 0, Math.PI * 2); ctx.fill();
            if (prop.species === 'pine') {
                ctx.fillStyle = '#713f12'; ctx.fillRect(sx - 3, sy - 22, 6, 24);
                ctx.fillStyle = '#14532d';
                for (const [baseY, halfW] of [[-34, 18], [-48, 14], [-60, 9]]) {
                    ctx.beginPath(); ctx.moveTo(sx, sy + baseY - 16); ctx.lineTo(sx - halfW, sy + baseY + 6); ctx.lineTo(sx + halfW, sy + baseY + 6); ctx.closePath(); ctx.fill();
                }
                ctx.fillStyle = 'rgba(219, 234, 254, 0.8)'; ctx.beginPath(); ctx.moveTo(sx, sy - 72); ctx.lineTo(sx - 4, sy - 61); ctx.lineTo(sx + 4, sy - 61); ctx.closePath(); ctx.fill();
                ctx.restore(); return;
            }
            if (prop.species === 'palm') {
                ctx.strokeStyle = '#92400e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - 3, sy - 27, sx + 2, sy - 48); ctx.stroke();
                ctx.strokeStyle = '#166534'; ctx.lineWidth = 4;
                for (let i = 0; i < 7; i++) { const a = Math.PI * 2 * i / 7; ctx.beginPath(); ctx.moveTo(sx + 2, sy - 46); ctx.quadraticCurveTo(sx + Math.cos(a) * 12, sy - 62, sx + Math.cos(a) * 24, sy - 52 + Math.sin(a) * 8); ctx.stroke(); }
                ctx.restore(); return;
            }
            ctx.fillStyle = '#713f12'; ctx.fillRect(sx - 4, sy - 28, 8, 30);
            ctx.fillStyle = '#166534';
            ctx.beginPath(); ctx.arc(sx, sy - 42, 19, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#15803d';
            ctx.beginPath(); ctx.arc(sx - 12, sy - 36, 12, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(sx + 12, sy - 36, 12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(187, 247, 208, 0.2)';
            ctx.beginPath(); ctx.arc(sx - 5, sy - 47, 6, 0, Math.PI * 2); ctx.fill();
        } else if (prop.type === 'barbed_wire') {
            ctx.strokeStyle = '#3f4544'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx - 15, sy - 8); ctx.lineTo(sx + 15, sy - 8);
            ctx.moveTo(sx - 15, sy - 4); ctx.lineTo(sx + 15, sy - 4); ctx.stroke();
            ctx.strokeStyle = '#8b9290'; ctx.lineWidth = 1;
            for (let dx = -12; dx <= 12; dx += 8) {
                ctx.beginPath(); ctx.moveTo(sx + dx - 3, sy - 11); ctx.lineTo(sx + dx + 3, sy - 1);
                ctx.moveTo(sx + dx + 3, sy - 11); ctx.lineTo(sx + dx - 3, sy - 1); ctx.stroke();
            }
        } else if (prop.type === 'camp_tent') {
            ctx.fillStyle = '#776443'; ctx.strokeStyle = '#3d3324'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx - 17, sy); ctx.lineTo(sx, sy - 24); ctx.lineTo(sx + 18, sy); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#413b2d'; ctx.beginPath(); ctx.moveTo(sx - 5, sy); ctx.lineTo(sx, sy - 12); ctx.lineTo(sx + 6, sy); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#c2ad7b'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(sx - 22, sy + 2); ctx.lineTo(sx + 22, sy + 2); ctx.stroke();
        } else if (prop.type === 'cold_campfire') {
            ctx.fillStyle = '#77746c'; ctx.beginPath(); ctx.ellipse(sx, sy - 1, 12, 6, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#282521'; ctx.beginPath(); ctx.ellipse(sx, sy - 2, 7, 3, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#493628'; ctx.lineWidth = 3; ctx.beginPath();
            ctx.moveTo(sx - 7, sy - 4); ctx.lineTo(sx + 7, sy + 3); ctx.moveTo(sx - 6, sy + 3); ctx.lineTo(sx + 6, sy - 4); ctx.stroke();
            ctx.fillStyle = '#b8afa0'; ctx.beginPath(); ctx.arc(sx - 2, sy - 4, 1.5, 0, Math.PI * 2); ctx.fill();
        } else if (prop.type === 'collapsed_building') {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
            ctx.beginPath(); ctx.ellipse(sx, sy, 37, 13, 0, 0, Math.PI * 2); ctx.fill();
            IsoEngine.drawIsoBlock(ctx, sx - 18, sy + 3, 30, '#aeb3b7', '#777e83', '#555c61');
            IsoEngine.drawIsoBlock(ctx, sx + 16, sy - 4, 23, '#c3c7ca', '#858b8f', '#62696e');
            IsoEngine.drawIsoBlock(ctx, sx - 1, sy - 14, 15, '#d0d2d3', '#969a9c', '#6a7073');
            IsoEngine.drawIsoBlock(ctx, sx + 2, sy + 9, 10, '#8b9296', '#62696e', '#4b5155');
            ctx.strokeStyle = '#8b3f32'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx - 20, sy - 19); ctx.lineTo(sx - 27, sy - 35); ctx.lineTo(sx - 34, sy - 36);
            ctx.moveTo(sx + 10, sy - 20); ctx.lineTo(sx + 20, sy - 37); ctx.lineTo(sx + 29, sy - 34);
            ctx.moveTo(sx + 22, sy - 9); ctx.lineTo(sx + 31, sy - 18); ctx.stroke();
            ctx.strokeStyle = '#e2e4e5'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(sx - 29, sy - 10); ctx.lineTo(sx - 10, sy - 4); ctx.moveTo(sx + 5, sy - 2); ctx.lineTo(sx + 25, sy - 10); ctx.stroke();
        } else if (prop.type === 'damaged_house') {
            ctx.fillStyle = 'rgba(0,0,0,0.38)';
            ctx.beginPath(); ctx.ellipse(sx, sy, 29, 10, 0, 0, Math.PI * 2); ctx.fill();
            // Broken corner walls with a roof section fallen into the room.
            IsoEngine.drawIsoBlock(ctx, sx - 12, sy + 1, 32, '#b0aaa0', '#777873', '#505351');
            IsoEngine.drawIsoBlock(ctx, sx + 7, sy - 3, 20, '#898b86', '#626662', '#444a49');
            IsoEngine.drawIsoBlock(ctx, sx + 3, sy + 5, 9, '#c2b7a6', '#858078', '#62615b');
            ctx.fillStyle = '#1b2a33'; ctx.fillRect(sx - 16, sy - 19, 7, 10); ctx.fillRect(sx + 5, sy - 17, 6, 8);
            ctx.strokeStyle = '#c7b897'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx - 15, sy - 14); ctx.lineTo(sx - 10, sy - 14); ctx.moveTo(sx + 6, sy - 13); ctx.lineTo(sx + 10, sy - 13); ctx.stroke();
            ctx.fillStyle = '#963f33'; ctx.beginPath(); ctx.moveTo(sx - 22, sy - 22); ctx.lineTo(sx - 8, sy - 28); ctx.lineTo(sx + 3, sy - 23); ctx.lineTo(sx - 12, sy - 17); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#d1c2a6'; ctx.lineWidth = 1;
            for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(sx - 21 + i * 5, sy - 22 + i * .8); ctx.lineTo(sx - 13 + i * 5, sy - 18 + i * .8); ctx.stroke(); }
            ctx.strokeStyle = '#9a4b3d'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx - 7, sy - 22); ctx.lineTo(sx - 13, sy - 34);
            ctx.moveTo(sx + 11, sy - 15); ctx.lineTo(sx + 18, sy - 27); ctx.stroke();
            ctx.fillStyle = '#c7b89b'; ctx.fillRect(sx - 2, sy - 10, 3, 2); ctx.fillRect(sx + 13, sy - 7, 4, 2);
        } else if (prop.type === 'rubble') {
            ctx.fillStyle = '#766957';
            for (const [dx, dy, w, h] of [[-8, -1, 6, 3], [1, -4, 5, 4], [7, 1, 7, 3], [-2, 2, 4, 3]]) {
                ctx.fillRect(sx + dx, sy + dy, w, h);
            }
            ctx.strokeStyle = '#4c4439'; ctx.lineWidth = 1; ctx.strokeRect(sx - 8, sy - 1, 6, 3);
        } else if (prop.type === 'grass_tuft') {
            ctx.strokeStyle = '#4d7c0f'; ctx.lineWidth = 2;
            for (const [dx, height] of [[-5, 8], [-2, 12], [2, 9], [5, 7]]) {
                ctx.beginPath(); ctx.moveTo(sx + dx, sy); ctx.quadraticCurveTo(sx + dx - 2, sy - height / 2, sx + dx + 1, sy - height); ctx.stroke();
            }
        } else if (prop.type === 'coal_vein') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 12, '#475569', '#334155', '#1e293b');
            ctx.fillStyle = '#111827';
            for (const [ox, oy, r] of [[-5, -9, 4], [2, -12, 4], [7, -6, 3]]) { ctx.beginPath(); ctx.arc(sx + ox, sy + oy, r, 0, Math.PI * 2); ctx.fill(); }
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx - 7, sy - 8); ctx.lineTo(sx - 3, sy - 13); ctx.stroke();
        } else if (prop.type === 'timber_stack') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 13, '#92400e', '#713f12', '#542e0c');
            ctx.strokeStyle = '#d6a45b'; ctx.lineWidth = 2;
            for (let row = 0; row < 3; row++) { ctx.beginPath(); ctx.moveTo(sx - 10, sy - 12 + row * 4); ctx.lineTo(sx + 10, sy - 12 + row * 4); ctx.stroke(); }
        } else if (prop.type === 'crane') {
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy - 78); ctx.lineTo(sx + 36, sy - 78); ctx.lineTo(sx + 36, sy - 50); ctx.stroke();
            ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 17, sy - 75); ctx.lineTo(sx + 8, sy - 55); ctx.moveTo(sx + 36, sy - 52); ctx.lineTo(sx + 36, sy - 31); ctx.lineTo(sx + 31, sy - 25); ctx.stroke();
            IsoEngine.drawIsoBlock(ctx, sx, sy, 10, '#475569', '#334155', '#1e293b');
        } else if (prop.type === 'ship_wreck' || prop.type === 'fishing_boat') {
            const cargoShip = prop.type === 'ship_wreck';
            ctx.fillStyle = cargoShip ? '#7c2d12' : '#1e3a8a'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx - (cargoShip ? 38 : 23), sy - 5); ctx.lineTo(sx + (cargoShip ? 38 : 23), sy - 5); ctx.lineTo(sx + (cargoShip ? 28 : 17), sy + 9); ctx.lineTo(sx - (cargoShip ? 30 : 18), sy + 9); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(sx - 7, sy - 23, 15, 17);
            ctx.strokeStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(sx - 14, sy - 5); ctx.lineTo(sx + 15, sy - 5); ctx.moveTo(sx + 21, sy - 4); ctx.lineTo(sx + 34, sy - 15); ctx.stroke();
        } else if (prop.type === 'mine_entrance') {
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.roundRect(sx - 21, sy - 34, 42, 38, 16); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#d6a45b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 16, sy - 5); ctx.lineTo(sx + 16, sy - 5); ctx.moveTo(sx - 9, sy - 27); ctx.lineTo(sx - 9, sy - 4); ctx.moveTo(sx + 9, sy - 27); ctx.lineTo(sx + 9, sy - 4); ctx.stroke();
        } else if (prop.type === 'rock') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 7, '#94a3b8', '#64748b', '#475569');
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(sx - 3, sy - 8, 5, 1.5);
        } else if (prop.type === 'car_wreck') {
            ctx.fillStyle = 'rgba(0,0,0,.30)'; ctx.beginPath(); ctx.ellipse(sx, sy + 4, 29, 11, 0, 0, Math.PI * 2); ctx.fill();
            IsoEngine.drawIsoBlock(ctx, sx, sy, 18, '#b15a3e', '#69352d', '#422724');
            IsoEngine.drawIsoBlock(ctx, sx - 1, sy - 11, 12, '#89513d', '#49332e', '#302623');
            ctx.fillStyle = '#1f2937';
            for (const [wx, wy] of [[-18, -2], [17, -2]]) { ctx.beginPath(); ctx.ellipse(sx + wx, sy + wy, 5, 8, -.18, 0, Math.PI * 2); ctx.fill(); }
            ctx.fillStyle = '#233746'; ctx.beginPath(); ctx.moveTo(sx - 10, sy - 20); ctx.lineTo(sx + 4, sy - 20); ctx.lineTo(sx + 11, sy - 13); ctx.lineTo(sx - 7, sy - 13); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#7dd3fc'; ctx.globalAlpha = .72; ctx.fillRect(sx - 8, sy - 19, 8, 5); ctx.fillRect(sx + 1, sy - 19, 7, 5); ctx.globalAlpha = 1;
            ctx.fillStyle = '#d8d0b6'; ctx.fillRect(sx - 22, sy - 11, 5, 3); ctx.fillRect(sx + 18, sy - 11, 5, 3);
            ctx.strokeStyle = '#ed7b43'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx - 7, sy - 8); ctx.lineTo(sx + 5, sy - 3); ctx.moveTo(sx + 10, sy - 23); ctx.lineTo(sx + 16, sy - 29); ctx.stroke();
            ctx.fillStyle = '#292825'; ctx.fillRect(sx - 3, sy - 8, 8, 3); ctx.fillRect(sx + 6, sy - 28, 9, 3);
        } else if (prop.type === 'vehicle') {
            ctx.save();
            ctx.translate(sx, sy); ctx.scale(1.35, 1.22); ctx.translate(-sx, -sy);
            ctx.fillStyle = 'rgba(0,0,0,.34)'; ctx.beginPath(); ctx.ellipse(sx, sy + 5, 31, 12, 0, 0, Math.PI * 2); ctx.fill();
            IsoEngine.drawIsoBlock(ctx, sx, sy, 22, '#3d9277', '#1c594c', '#123b34');
            IsoEngine.drawIsoBlock(ctx, sx, sy - 10, 15, '#367766', '#1b4c42', '#10362f');
            ctx.fillStyle = '#1e293b';
            for (const [wx, wy] of [[-20, -2], [19, -2]]) { ctx.beginPath(); ctx.ellipse(sx + wx, sy + wy, 5, 8, -.18, 0, Math.PI * 2); ctx.fill(); }
            if (isDriven) {
                // Draw the player seated behind the windscreen instead of over the car.
                ctx.fillStyle = '#273548'; ctx.beginPath();
                ctx.moveTo(sx - 5, sy - 16); ctx.lineTo(sx - 4, sy - 22); ctx.lineTo(sx + 3, sy - 22);
                ctx.lineTo(sx + 6, sy - 16); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#d6aa83'; ctx.beginPath(); ctx.arc(sx, sy - 21, 3.2, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#342b2a'; ctx.beginPath(); ctx.arc(sx, sy - 22, 3.3, Math.PI, Math.PI * 2); ctx.fill();
            }
            ctx.fillStyle = 'rgba(132,207,224,0.74)'; ctx.beginPath(); ctx.moveTo(sx - 10, sy - 23); ctx.lineTo(sx + 7, sy - 23); ctx.lineTo(sx + 13, sy - 15); ctx.lineTo(sx - 6, sy - 15); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#c9d9d6'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx + 1, sy - 23); ctx.lineTo(sx + 3, sy - 15); ctx.stroke();
            ctx.fillStyle = prop.running ? '#fde68a' : '#f8fafc'; ctx.fillRect(sx - 24, sy - 10, 6, 4); ctx.fillRect(sx + 18, sy - 10, 6, 4);
            ctx.fillStyle = '#8a3f35'; ctx.fillRect(sx - 13, sy - 9, 6, 2); ctx.fillRect(sx + 6, sy - 9, 6, 2);
            ctx.strokeStyle = 'rgba(220,226,218,.65)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx - 23, sy - 3); ctx.lineTo(sx + 23, sy - 3); ctx.stroke();
            const modules = prop.vehicleEquipment || [];
            if (modules.includes('vehicle_headlights')) {
                ctx.fillStyle = '#fef3c7'; ctx.fillRect(sx - 21, sy - 11, 6, 4); ctx.fillRect(sx + 15, sy - 11, 6, 4);
                if (prop.running) { ctx.fillStyle = 'rgba(253,230,138,0.3)'; ctx.beginPath(); ctx.moveTo(sx - 18, sy - 10); ctx.lineTo(sx - 38, sy - 2); ctx.lineTo(sx + 38, sy - 2); ctx.lineTo(sx + 18, sy - 10); ctx.closePath(); ctx.fill(); }
            }
            if (modules.includes('vehicle_turret')) {
                ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.arc(sx, sy - 18, 5, 0, Math.PI * 2); ctx.fill();
                const aim = Number.isFinite(prop.turretAimAngle) ? prop.turretAimAngle : 0;
                const aimScreen = IsoEngine.worldToScreen(prop.x + Math.cos(aim), prop.y + Math.sin(aim), z, camera);
                const screenAngle = Math.atan2(aimScreen.y - sy, aimScreen.x - sx);
                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, sy - 18);
                ctx.lineTo(sx + Math.cos(screenAngle) * 13, sy - 18 + Math.sin(screenAngle) * 13); ctx.stroke();
            }
            if (modules.includes('vehicle_ram')) {
                ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(sx - 15, sy - 8); ctx.lineTo(sx + 15, sy - 8); ctx.lineTo(sx + 19, sy - 4); ctx.lineTo(sx - 19, sy - 4); ctx.closePath(); ctx.fill();
            }
            ctx.restore();
        } else if (prop.type === 'industrial_machine') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 22, '#8a9699', '#536168', '#354249');
            IsoEngine.drawIsoBlock(ctx, sx - 2, sy - 15, 13, '#66777b', '#3c4b50', '#29363a');
            ctx.fillStyle = '#f59e0b'; ctx.fillRect(sx - 12, sy - 25, 7, 3); ctx.fillRect(sx + 8, sy - 25, 7, 3);
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(sx, sy - 11, 6, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy - 11, 3, 0, Math.PI * 2); ctx.moveTo(sx - 4, sy - 11); ctx.lineTo(sx + 4, sy - 11); ctx.moveTo(sx, sy - 15); ctx.lineTo(sx, sy - 7); ctx.stroke();
            ctx.strokeStyle = '#bfc7c5'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx - 15, sy - 4); ctx.lineTo(sx + 15, sy + 1); ctx.stroke();
        } else if (prop.type === 'generator_wreck') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 22, '#697980', '#38474f', '#27343a');
            IsoEngine.drawIsoBlock(ctx, sx - 2, sy - 15, 10, '#89999a', '#4d6065', '#34454b');
            ctx.fillStyle = '#f97316'; ctx.fillRect(sx - 12, sy - 26, 18, 4);
            ctx.strokeStyle = '#d0d9d7'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(sx - 1, sy - 11, 7, 0, Math.PI * 2); ctx.moveTo(sx - 7, sy - 11); ctx.lineTo(sx + 5, sy - 11); ctx.moveTo(sx - 1, sy - 17); ctx.lineTo(sx - 1, sy - 5); ctx.stroke();
            ctx.fillStyle = '#ef4444'; ctx.fillRect(sx + 9, sy - 18, 4, 8); ctx.fillStyle = '#facc15'; ctx.fillRect(sx - 14, sy - 13, 4, 4);
        }
        ctx.restore();
    }

    /**
     * 繪製建築物立體屋頂（進入前完全遮蓋內部，進入後透明移開）
     * @param {CanvasRenderingContext2D} ctx 
     * @param {{x: number, y: number}} camera 
     * @param {object} bld 建築資訊
     */
    renderBuildingRoof(ctx, camera, bld) {
        if (bld.roofAlpha <= 0.02) return;

        const roofLevel = (bld.wallHeight || ISO_CONFIG.WALL_HEIGHT) / ISO_CONFIG.WALL_HEIGHT;
        const pTop = IsoEngine.worldToScreen(bld.x1, bld.y1, roofLevel, camera);
        const pRight = IsoEngine.worldToScreen(bld.x2 + 1, bld.y1, roofLevel, camera);
        const pBottom = IsoEngine.worldToScreen(bld.x2 + 1, bld.y2 + 1, roofLevel, camera);
        const pLeft = IsoEngine.worldToScreen(bld.x1, bld.y2 + 1, roofLevel, camera);

        // 螢幕能見度檢測
        const minScreenX = Math.min(pTop.x, pRight.x, pBottom.x, pLeft.x);
        const maxScreenX = Math.max(pTop.x, pRight.x, pBottom.x, pLeft.x);
        const minScreenY = Math.min(pTop.y, pRight.y, pBottom.y, pLeft.y);
        const maxScreenY = Math.max(pTop.y, pRight.y, pBottom.y, pLeft.y);

        if (maxScreenX < 0 || minScreenX > ctx.canvas.width || maxScreenY < 0 || minScreenY > ctx.canvas.height) {
            return;
        }

        ctx.save();
        ctx.globalAlpha = bld.roofAlpha;

        // 1. 繪製封閉屋頂天花板多邊形
        ctx.fillStyle = bld.roofColor || '#334155';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pTop.x, pTop.y);
        ctx.lineTo(pRight.x, pRight.y);
        ctx.lineTo(pBottom.x, pBottom.y);
        ctx.lineTo(pLeft.x, pLeft.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Roof seams, patched plates and subtle grit make metal roofs read as
        // assembled structures rather than a single flat colored polygon.
        ctx.save(); ctx.globalAlpha = bld.roofAlpha * 0.45;
        ctx.strokeStyle = 'rgba(226,232,240,.45)'; ctx.lineWidth = 1;
        for (let seam = 1; seam < 6; seam++) {
            const t = seam / 6;
            const ax = pTop.x + (pRight.x - pTop.x) * t, ay = pTop.y + (pRight.y - pTop.y) * t;
            const bx = pLeft.x + (pBottom.x - pLeft.x) * t, by = pLeft.y + (pBottom.y - pLeft.y) * t;
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        }
        ctx.restore();

        // 2. 屋頂立體瓦片脊線裝飾
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo((pTop.x + pLeft.x) / 2, (pTop.y + pLeft.y) / 2);
        ctx.lineTo((pRight.x + pBottom.x) / 2, (pRight.y + pBottom.y) / 2);
        ctx.stroke();

        // 3. 屋頂中心醒目標識標籤（例如【超級市場】、【綜合醫院】）
        const centerX = (pTop.x + pBottom.x) / 2;
        const centerY = (pTop.y + pBottom.y) / 2;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(centerX - 60, centerY - 14, 120, 26, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`🏠 ${bld.name}`, centerX, centerY + 4);

        ctx.restore();
    }
}


// --- File: js\entities\Entity.js ---
/**
 * js/entities/Entity.js
 * 2.5D 實體抽象基類
 */
class Entity {
    constructor(x = 0, y = 0, z = 0, radius = 0.4) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.radius = radius;
        this.isActive = true;
    }

    /**
     * 計算 2.5D 深度鍵值以進行正確繪製遮擋排序
     */
    get isoDepth() {
        return IsoEngine.getDepth(this.x, this.y, this.z * 0.1);
    }

    /**
     * 計算與另一實體或點的二維歐氏世界距離
     * @param {{x: number, y: number}} target 
     * @returns {number}
     */
    distanceTo(target) {
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        return Math.hypot(dx, dy);
    }

    /**
     * 計算朝向目標的角度（弧度）
     * @param {{x: number, y: number}} target 
     * @returns {number}
     */
    angleTo(target) {
        return Math.atan2(target.y - this.y, target.x - this.x);
    }
}


// --- File: js\entities\Bullet.js ---
/**
 * js/entities/Bullet.js
 * 槍械子彈飛行軌跡、擊退力與貫穿碰撞實體
 */
class Bullet extends Entity {
    constructor({ x, y, z = 0.4, angle, speed = 20, damage = 35, range = 14, shooter = 'player', projectileType = null, floorLevel = 0, buildingId = null, targetX = null, targetY = null, targetZ = 0 }) {
        super(x, y, z, 0.15);
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.damage = damage;
        this.range = range;
        this.traveled = 0;
        this.shooter = shooter;
        this.projectileType = projectileType;
        this.angle = angle;
        this.floorLevel = floorLevel;
        this.buildingId = buildingId;
        this.targetX = Number.isFinite(targetX) ? targetX : null;
        this.targetY = Number.isFinite(targetY) ? targetY : null;
        this.targetZ = targetZ;
        this.startZ = z;
        this.aimDistance = this.targetX === null ? 0 : Math.hypot(this.targetX - x, this.targetY - y);
    }

    /**
     * 子彈物理推進
     * @param {number} dt 
     * @param {object} cityMap 
     * @returns {boolean} 若撞牆或超出射程則返回 false (標記銷毀)
     */
    update(dt, cityMap) {
        if (!this.isActive) return false;

        const stepX = this.vx * dt;
        const stepY = this.vy * dt;
        const dist = Math.hypot(stepX, stepY);

        this.x += stepX;
        this.y += stepY;
        this.traveled += dist;
        if (this.aimDistance > 0) {
            const progress = Math.min(1, this.traveled / this.aimDistance);
            this.z = this.targetZ + (this.startZ - this.targetZ) * (1 - progress);
        }

        // 撞擊實體牆壁銷毀
        if (cityMap.isProjectileBlocked(this.x, this.y)) {
            this.isActive = false;
            return false;
        }

        // 超出最大射程銷毀
        if (this.traveled >= this.range) {
            this.isActive = false;
            return false;
        }

        return true;
    }

    /**
     * 繪製高亮曳光彈軌跡
     * @param {CanvasRenderingContext2D} ctx 
     * @param {{x: number, y: number}} camera 
     */
    render(ctx, camera) {
        const { x: sx, y: sy } = IsoEngine.worldToScreen(this.x, this.y, this.z, camera);
        if (!IsoEngine.isVisible(sx, sy, 30, ctx.canvas.width, ctx.canvas.height)) {
            return;
        }

        ctx.save();
        ctx.fillStyle = '#fef08a';
        ctx.shadowColor = '#eab308';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}


// --- File: js\entities\Barricade.js ---
/**
 * js/entities/Barricade.js
 * 玩家可部署之木質防禦拒馬與木工工作台實體
 */
class Barricade extends Entity {
    constructor(x, y, maxHealth = 180, type = 'barricade') {
        super(x, y, 0, 0.45);
        this.maxHealth = maxHealth;
        this.health = maxHealth;
        this.type = type; // 'barricade' | 'workbench'
        this.shaftDirection = 0;
        this.addon = null;
        this.connections = [];
        this.rotorAngle = 0;
        if (type === 'campfire') {
            this.isLit = false;
            this.burnTimer = 0;
            this.burnDamageTimer = 0;
            this.fuelLogs = 0;
            this.fuelCharcoal = 0;
            this.activeFuelType = 'wood';
            this.kindling = 0;
            this.temperature = 20;
            this.igniteProgress = 0;
            this.cookingItemId = null;
            this.cookedItemId = null;
            this.cookingProgress = 0;
            this.cookingDuration = 0;
            this.grillSlots = Array.from({ length: 4 }, () => null);
        }
        if (type === 'wood_retort') {
            this.woodInput = 0;
            this.distillProgress = 0;
            this.distillDuration = 12 * 60;
            this.isDistilling = false;
            this.isHeated = false;
            this.gasBurning = false;
            this.charcoalStored = 0;
            this.woodGasStored = 0;
            this.gasProductionProgress = 0;
            this.gasLeakTimer = 0;
            this.gasFlareProgress = 0;
            this.gasFlareTimer = 0;
            this.gasPipeConnected = false;
        }
        if (type === 'battery') {
            this.charge = 0;
            this.capacity = 90;
        }
        if (type === 'diesel_engine') {
            this.running = false;
            this.fuelMode = null;
            this.dieselFuelSeconds = 0;
            this.woodGasStored = 0;
        }
    }

    /**
     * 承受殭屍撕咬攻擊
     * @param {number} dmg 
     * @returns {boolean} 是否被徹底摧毀
     */
    takeDamage(dmg) {
        this.health -= dmg;
        if (this.health <= 0) {
            this.health = 0;
            this.isActive = false;
            return true;
        }
        return false;
    }

    /**
     * 繪製 2.5D 立體木拒馬或木工工作台
     */
    render(ctx, camera, z = 0) {
        const { x: sx, y: sy } = IsoEngine.worldToScreen(this.x, this.y, z, camera);
        if (!IsoEngine.isVisible(sx, sy, 70, ctx.canvas.width, ctx.canvas.height)) {
            return;
        }

        ctx.save();

        if (['power_wire', 'wind_generator', 'diesel_engine', 'battery'].includes(this.type)) {
            for (const connected of this.connections || []) {
                if (!connected?.isActive) continue;
                const drawsFirst = this.x < connected.x || (this.x === connected.x && this.y < connected.y);
                if (!drawsFirst) continue;
                const end = IsoEngine.worldToScreen(connected.x, connected.y, z, camera);
                ctx.strokeStyle = 'rgba(15,23,42,0.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(sx, sy - 2); ctx.lineTo(end.x, end.y - 2); ctx.stroke();
                ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(sx, sy - 2); ctx.lineTo(end.x, end.y - 2); ctx.stroke();
            }
        }

        // All deployed machinery and crafting blocks use distinct crisp pixel
        // sprites so they remain readable against the world tiles.
        if (PixelArt.drawPlaced(ctx, this, sx, sy)) {
            if (this.health < this.maxHealth) {
                ctx.fillStyle = '#17212b'; ctx.fillRect(sx - 16, sy - 43, 32, 4);
                ctx.fillStyle = this.health / this.maxHealth > 0.4 ? '#65d278' : '#ef5959';
                ctx.fillRect(sx - 16, sy - 43, 32 * Math.max(0, this.health / this.maxHealth), 4);
            }
            ctx.restore();
            return;
        }

        if (this.type === 'power_wire') {
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(sx - 12, sy - 3); ctx.lineTo(sx - 4, sy + 2); ctx.lineTo(sx + 4, sy - 2); ctx.lineTo(sx + 12, sy + 3); ctx.stroke();
            ctx.fillStyle = '#334155'; ctx.fillRect(sx - 13, sy - 6, 4, 8); ctx.fillRect(sx + 9, sy - 6, 4, 8);
        } else if (this.type === 'gas_pipe') {
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(sx - 12, sy + 1); ctx.lineTo(sx - 3, sy - 4); ctx.lineTo(sx + 5, sy + 2); ctx.lineTo(sx + 12, sy - 3); ctx.stroke();
            ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.stroke();
        } else if (this.type === 'wood_retort') {
            if (this.isHeated) {
                ctx.fillStyle = 'rgba(249,115,22,0.35)';
                ctx.beginPath(); ctx.ellipse(sx, sy + 2, 19, 8, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#fb923c';
                for (const side of [-1, 1]) {
                    ctx.beginPath(); ctx.moveTo(sx + side * 13, sy + 1);
                    ctx.quadraticCurveTo(sx + side * 20, sy - 7, sx + side * 14, sy - 14 - Math.sin(Date.now() / 110 + side) * 2);
                    ctx.quadraticCurveTo(sx + side * 10, sy - 7, sx + side * 13, sy + 1); ctx.fill();
                }
            }
            IsoEngine.drawIsoBlock(ctx, sx, sy, 18, '#64748b', '#475569', '#334155');
            ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.roundRect(sx - 9, sy - 32, 18, 28, 5); ctx.fill();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#334155'; ctx.fillRect(sx - 4, sy - 28, 8, 3); ctx.fillRect(sx - 5, sy - 11, 10, 3);
            ctx.strokeStyle = this.gasPipeConnected ? '#38bdf8' : '#94a3b8'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(sx + 5, sy - 27); ctx.lineTo(sx + 15, sy - 27); ctx.lineTo(sx + 15, sy - 20); ctx.stroke();
            if (this.gasBurning) {
                ctx.fillStyle = 'rgba(249,115,22,0.78)'; ctx.beginPath();
                ctx.ellipse(sx + 17, sy - 20, 5 + Math.sin(Date.now() / 90) * 1.5, 9, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.ellipse(sx + 17, sy - 20, 2.2, 5, 0, 0, Math.PI * 2); ctx.fill();
            } else if (this.isDistilling) {
                ctx.fillStyle = 'rgba(226,232,240,0.6)'; ctx.beginPath(); ctx.arc(sx + 15, sy - 35, 4 + Math.sin(Date.now() / 200) * 2, 0, Math.PI * 2); ctx.fill();
            }
        } else if (this.type === 'diesel_engine') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 29, this.running ? '#f97316' : '#475569', '#334155', '#1e293b');
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(sx - 10, sy - 27, 20, 5);
            ctx.fillStyle = this.running ? '#fde68a' : '#64748b'; ctx.beginPath(); ctx.arc(sx, sy - 12, 8, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3; ctx.beginPath();
            ctx.arc(sx, sy - 12, 6, this.rotorAngle, this.rotorAngle + Math.PI * 1.5); ctx.stroke();
            ctx.fillStyle = '#0f172a'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('DIESEL', sx, sy + 2);
        } else if (this.type === 'battery') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 25, '#22c55e', '#15803d', '#166534');
            ctx.fillStyle = '#dcfce7'; ctx.fillRect(sx - 4, sy - 24, 8, 4); ctx.fillRect(sx - 2, sy - 29, 4, 5);
            ctx.fillStyle = '#0f172a'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('B', sx, sy - 7);
            ctx.fillStyle = '#1e293b'; ctx.fillRect(sx - 10, sy + 8, 20, 3);
            ctx.fillStyle = '#a3e635'; ctx.fillRect(sx - 10, sy + 8, 20 * Math.max(0, Math.min(1, this.charge / this.capacity)), 3);
        } else if (this.type === 'wind_generator') {
            if (this.poweredByEngine?.isActive) {
                const enginePos = IsoEngine.worldToScreen(this.poweredByEngine.x, this.poweredByEngine.y, z, camera);
                ctx.strokeStyle = this.poweredByEngine.running ? '#f97316' : '#64748b'; ctx.lineWidth = 5; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(sx, sy - 4); ctx.lineTo(enginePos.x, enginePos.y - 4); ctx.stroke();
                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5; ctx.stroke();
            }
            IsoEngine.drawIsoBlock(ctx, sx, sy, 30, '#64748b', '#475569', '#334155');
            const dx = Math.cos(this.shaftDirection), dy = Math.sin(this.shaftDirection);
            const tip = IsoEngine.worldToScreen(this.x + dx * 0.9, this.y + dy * 0.9, z, camera);
            const hubX = sx, hubY = sy - 23, tipX = tip.x, tipY = tip.y - 23;
            ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(hubX, hubY); ctx.lineTo(tipX, tipY); ctx.stroke();
            ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(hubX, hubY, 7, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
            if (this.addon === 'generator_fan') {
                ctx.save(); ctx.translate(tipX, tipY); ctx.rotate(this.rotorAngle);
                for (let i = 0; i < 4; i++) {
                    ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -18); ctx.lineTo(4, -12); ctx.stroke();
                }
                ctx.restore();
            } else if (this.addon === 'waterwheel') {
                ctx.beginPath(); ctx.arc(tipX, tipY, 13, 0, Math.PI * 2); ctx.stroke();
                ctx.save(); ctx.translate(tipX, tipY); ctx.rotate(this.rotorAngle);
                for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -13); ctx.stroke(); }
                ctx.restore();
            } else {
                ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(tipX, tipY, 5, 0, Math.PI * 2); ctx.fill();
            }
        } else if (this.type === 'rabbit_trap') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 6, this.caught ? '#7f1d1d' : '#78350f', '#5b341b', '#3b2412');
            ctx.strokeStyle = '#d6b58a'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx - 11, sy - 7); ctx.lineTo(sx + 11, sy + 3); ctx.moveTo(sx - 11, sy + 3); ctx.lineTo(sx + 11, sy - 7); ctx.stroke();
        } else if (this.type === 'campfire') {
            ctx.fillStyle = '#713f12'; ctx.lineWidth = 3; ctx.strokeStyle = '#3f2a1a';
            ctx.beginPath(); ctx.moveTo(sx - 13, sy - 2); ctx.lineTo(sx + 13, sy + 3); ctx.moveTo(sx - 10, sy + 4); ctx.lineTo(sx + 10, sy - 3); ctx.stroke();
            if (this.isLit) {
                const flicker = 1 + Math.sin(Date.now() / 130) * 2;
                ctx.fillStyle = 'rgba(249,115,22,0.32)'; ctx.beginPath(); ctx.arc(sx, sy - 14, 24 + flicker, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.moveTo(sx, sy - 3); ctx.quadraticCurveTo(sx - 13, sy - 15, sx, sy - 28 - flicker); ctx.quadraticCurveTo(sx + 13, sy - 15, sx, sy - 3); ctx.fill();
                ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.moveTo(sx, sy - 4); ctx.quadraticCurveTo(sx - 5, sy - 14, sx, sy - 20); ctx.quadraticCurveTo(sx + 6, sy - 14, sx, sy - 4); ctx.fill();
            } else {
                ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.ellipse(sx, sy, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
            }
        } else if (this.type === 'bed') {
            ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(sx, sy + 1, 22, 8, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.moveTo(sx - 19, sy - 8); ctx.lineTo(sx + 4, sy - 19); ctx.lineTo(sx + 21, sy - 10); ctx.lineTo(sx - 2, sy + 1); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#dbeafe'; ctx.beginPath(); ctx.moveTo(sx - 16, sy - 10); ctx.lineTo(sx + 4, sy - 20); ctx.lineTo(sx + 18, sy - 13); ctx.lineTo(sx - 2, sy - 3); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(sx - 13, sy - 11); ctx.lineTo(sx - 5, sy - 15); ctx.lineTo(sx + 1, sy - 12); ctx.lineTo(sx - 7, sy - 8); ctx.closePath(); ctx.fill();
        } else if (this.type === 'camp_lantern') {
            IsoEngine.drawIsoBlock(ctx, sx, sy, 12, '#475569', '#334155', '#1e293b');
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx, sy - 10); ctx.lineTo(sx, sy - 38); ctx.stroke();
            ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(sx, sy - 40, 7, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(251,191,36,0.22)'; ctx.beginPath(); ctx.arc(sx, sy - 40, 16, 0, Math.PI * 2); ctx.fill();
        } else if (this.type === 'workbench' || this.type === 'metal_workbench' || this.type === 'weapon_workbench') {
            // 木工或金屬加工工作台
            const metal = this.type !== 'workbench';
            IsoEngine.drawIsoBlock(ctx, sx, sy, 26, this.type === 'weapon_workbench' ? '#783c2f' : metal ? '#64748b' : '#78350f', metal ? '#475569' : '#5a270a', metal ? '#334155' : '#3d1a07');

            // 頂部工作台鋼鋸與虎鉗工具
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(sx - 10, sy - 28, 6, 3);
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(sx + 2, sy - 28, 8, 2);
            if (this.type === 'weapon_workbench') {
                ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.beginPath();
                ctx.moveTo(sx - 12, sy - 22); ctx.lineTo(sx + 12, sy - 22); ctx.moveTo(sx - 4, sy - 26); ctx.lineTo(sx + 4, sy - 18); ctx.stroke();
                ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('GUN', sx, sy - 5);
            }

        } else {
            // 木質防禦拒馬 (X 型交叉木樁)
            IsoEngine.drawIsoBlock(ctx, sx, sy, 22, '#92400e', '#78350f', '#451a03');

            // 加固鐵絲網標記
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(sx - 8, sy - 18, 16, 2);
            ctx.fillRect(sx - 8, sy - 10, 16, 2);
        }

        // 耐久度血條（受損時顯示）
        if (this.health < this.maxHealth) {
            const barW = 36;
            const barH = 4;
            const ratio = this.health / this.maxHealth;
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(sx - barW / 2, sy - 42, barW, barH);
            ctx.fillStyle = ratio > 0.4 ? '#38bdf8' : '#ef4444';
            ctx.fillRect(sx - barW / 2, sy - 42, barW * ratio, barH);
        }

        ctx.restore();
    }
}


// --- File: js\entities\Player.js ---
/**
 * js/entities/Player.js
 * 主角實體模組
 * 包含移動、平滑翻滾、換彈射擊、手電筒動態破黑光錐、拒馬部署、農田播種與容器互動
 */
class Player extends Entity {
    constructor(x = 26.5, y = 49.5) {
        super(x, y, 0, 0.18);
        this.floorLevel = 0;
        this.isFlying = false;

        // 四大生存核心指標
        this.health = SURVIVAL_CONFIG.MAX_HEALTH;
        this.hunger = SURVIVAL_CONFIG.MAX_HUNGER;
        this.thirst = SURVIVAL_CONFIG.MAX_THIRST;
        this.stamina = SURVIVAL_CONFIG.MAX_STAMINA;
        this.bodyTemperature = 70;
        this.environmentWarningCooldown = 0;

        // 運動數值
        this.baseSpeed = 2.8;
        this.sprintSpeed = 4.2;
        this.aimAngle = 0; // 面向世界角度 (弧度)
        this.facingScreenX = 1;
        this.walkCycle = 0;
        this.isWalking = false;

        // 戰術翻滾狀態
        this.isDodging = false;
        this.dodgeTimer = 0;
        this.dodgeVx = 0;
        this.dodgeVy = 0;

        // 武器攻擊與換彈
        this.cooldownTimer = 0;
        this.isReloading = false;
        this.reloadTimer = 0;
        this.reloadingHotbarIndex = null;

        // 搜刮交互狀態記錄
        this.searchingContainer = null;
        this.itemUseProgress = 0;
        this.itemUseHotbarIndex = null;
        this.itemUseDuration = 0.8;
        this.itemUseCompletedThisHold = false;
        this.harvestingTarget = null;
        this.harvestProgress = 0;
        this.harvestDuration = 0;
        this.weaponChargeProgress = 0;
        this.chargedWeaponType = null;
        this.lastStairwellId = null;
        this.stepSoundTimer = 0;
        this.attackAnimation = 0;
        this.attackAnimationKind = null;
    }

    /**
     * 重設主角狀態
     */
    reset(x = 155.5, y = 278.5) {
        this.x = x;
        this.y = y;
        this.z = 0;
        this.floorLevel = 0;
        this.isFlying = false;
        this.facingScreenX = 1;
        this.health = SURVIVAL_CONFIG.MAX_HEALTH;
        this.hunger = SURVIVAL_CONFIG.MAX_HUNGER;
        this.thirst = SURVIVAL_CONFIG.MAX_THIRST;
        this.stamina = SURVIVAL_CONFIG.MAX_STAMINA;
        this.bodyTemperature = 70;
        this.environmentWarningCooldown = 0;
        this.isDodging = false;
        this.isReloading = false;
        this.cooldownTimer = 0;
        this.reloadTimer = 0;
        this.reloadingHotbarIndex = null;
        this.searchingContainer = null;
        this.itemUseProgress = 0;
        this.itemUseHotbarIndex = null;
        this.itemUseCompletedThisHold = false;
        this.harvestingTarget = null;
        this.harvestProgress = 0;
        this.harvestDuration = 0;
        this.weaponChargeProgress = 0;
        this.chargedWeaponType = null;
        this.lastStairwellId = null;
        this.stepSoundTimer = 0;
        this.attackAnimation = 0;
        this.attackAnimationKind = null;
    }

    /**
     * 主角狀態機更新循環
     */
    update(dt, input, cityMap, inventory, bullets, barricades, particles, game = null, interactionDt = dt) {
        let statusMsg = null;
        this.isInvulnerable = !!game?.developerMode;

        // 1. 生命與飢渴扣除邏輯
        this.hunger = Math.max(0, this.hunger - SURVIVAL_CONFIG.HUNGER_DRAIN_PER_SEC * dt);
        const inDesert = cityMap.isInDesert(this.x, this.y);
        const inSandstorm = cityMap.isInSandstorm(this.x, this.y);
        const thirstRate = (input.isSprinting() ?
            SURVIVAL_CONFIG.THIRST_DRAIN_PER_SEC * SURVIVAL_CONFIG.THIRST_SPRINT_MULTIPLIER :
            SURVIVAL_CONFIG.THIRST_DRAIN_PER_SEC) * (inDesert ? (inSandstorm ? 2.0 : 1.55) : 1);
        this.thirst = Math.max(0, this.thirst - thirstRate * dt);

        if (!this.isInvulnerable && this.hunger <= 0) {
            this.health = Math.max(0, this.health - SURVIVAL_CONFIG.STARVATION_DAMAGE_PER_SEC * dt);
        }
        if (!this.isInvulnerable && this.thirst <= 0) {
            this.health = Math.max(0, this.health - SURVIVAL_CONFIG.DEHYDRATION_DAMAGE_PER_SEC * dt);
        }

        // 2. 體力耐力自然恢復與消耗
        const isSprinting = input.isSprinting() && (input.isMoveUp() || input.isMoveDown() || input.isMoveLeft() || input.isMoveRight());
        if (isSprinting && !this.isDodging) {
            this.stamina = Math.max(0, this.stamina - SURVIVAL_CONFIG.STAMINA_SPRINT_DRAIN_PER_SEC * dt);
        } else if (!this.isDodging) {
            this.stamina = Math.min(SURVIVAL_CONFIG.MAX_STAMINA, this.stamina + SURVIVAL_CONFIG.STAMINA_RECOVER_PER_SEC * dt);
        }

        // 3. 緊急翻滾閃避 (空白鍵觸發)
        if (input.isDodgeTriggered() && !this.isDodging && this.stamina >= SURVIVAL_CONFIG.STAMINA_DODGE_COST) {
            let screenDx = 0, screenDy = 0;
            if (input.isMoveUp()) screenDy -= 1;
            if (input.isMoveDown()) screenDy += 1;
            if (input.isMoveLeft()) screenDx -= 1;
            if (input.isMoveRight()) screenDx += 1;

            if (screenDx !== 0 || screenDy !== 0) {
                if (screenDx !== 0) this.facingScreenX = Math.sign(screenDx);
                const screenLen = Math.hypot(screenDx, screenDy);
                const ndx = screenDx / screenLen;
                const ndy = screenDy / screenLen;

                const halfW = ISO_CONFIG.TILE_WIDTH / 2;
                const halfH = ISO_CONFIG.TILE_HEIGHT / 2;
                const rawWx = (ndx / halfW + ndy / halfH) / 2;
                const rawWy = (ndy / halfH - ndx / halfW) / 2;
                const worldLen = Math.hypot(rawWx, rawWy);

                this.isDodging = true;
                this.dodgeTimer = 0.28;
                const speedScale = this.getScreenSpeedScale(rawWx / worldLen, rawWy / worldLen);
                this.dodgeVx = (rawWx / worldLen) * 9.5 * speedScale;
                this.dodgeVy = (rawWy / worldLen) * 9.5 * speedScale;
                this.stamina -= SURVIVAL_CONFIG.STAMINA_DODGE_COST;
            }
        }

        // 4. 移動物理與地圖/拒馬碰撞
        if (this.isDodging) {
            this.dodgeTimer -= dt;
            if (this.dodgeTimer <= 0) {
                this.isDodging = false;
            } else {
                this.tryMove(this.dodgeVx * dt, this.dodgeVy * dt, cityMap, barricades);
            }
        } else if (game?.drivingVehicle) {
            const vehicle = game.drivingVehicle;
            if (!Number.isFinite(vehicle.heading)) vehicle.heading = this.aimAngle;
            if (input.isMoveLeft()) vehicle.heading -= 1.9 * dt;
            if (input.isMoveRight()) vehicle.heading += 1.9 * dt;
            const speed = vehicle.running ? (vehicle.speed || 0) : 0;
            this.tryMove(Math.cos(vehicle.heading) * speed * dt,
                Math.sin(vehicle.heading) * speed * dt, cityMap, barricades);
        } else {
            let screenDx = 0, screenDy = 0;
            if (input.isMoveUp()) screenDy -= 1;
            if (input.isMoveDown()) screenDy += 1;
            if (input.isMoveLeft()) screenDx -= 1;
            if (input.isMoveRight()) screenDx += 1;

            if (screenDx !== 0 || screenDy !== 0) {
                if (screenDx !== 0) this.facingScreenX = Math.sign(screenDx);
                const screenLen = Math.hypot(screenDx, screenDy);
                const ndx = screenDx / screenLen;
                const ndy = screenDy / screenLen;

                const halfW = ISO_CONFIG.TILE_WIDTH / 2;
                const halfH = ISO_CONFIG.TILE_HEIGHT / 2;
                const rawWx = (ndx / halfW + ndy / halfH) / 2;
                const rawWy = (ndy / halfH - ndx / halfW) / 2;
                const worldLen = Math.hypot(rawWx, rawWy);

                const currentSpeed = ((isSprinting && this.stamina > 0) ? this.sprintSpeed : this.baseSpeed) *
                    (game?.developerMode ? 2.5 : 1) * (game?.drivingVehicle?.running ? 1.7 : 1);
                const normWx = rawWx / worldLen;
                const normWy = rawWy / worldLen;
                const speedScale = this.getScreenSpeedScale(normWx, normWy);
                const nextX = this.x + normWx * currentSpeed * speedScale * dt;
                const nextY = this.y + normWy * currentSpeed * speedScale * dt;
                const inRiver = cityMap.isOnRiver(this.x, this.y) || cityMap.isOnRiver(nextX, nextY);
                const terrainScale = (inRiver ? 0.45 : 1) * (cityMap.isInSandstorm(nextX, nextY) ? 0.62 : 1) *
                    ([TILE_TYPES.SNOW, TILE_TYPES.MOUNTAIN].includes(cityMap.grid[Math.floor(nextX)]?.[Math.floor(nextY)]) ? 0.82 : 1);
                if (inRiver) this.stamina = Math.max(0, this.stamina - 38 * dt);
                this.tryMove(normWx * currentSpeed * speedScale * terrainScale * dt,
                    normWy * currentSpeed * speedScale * terrainScale * dt, cityMap, barricades);
            }
        }

        const walking = !game?.drivingVehicle && (input.isMoveUp() || input.isMoveDown() || input.isMoveLeft() || input.isMoveRight());
        this.isWalking = walking;
        this.walkCycle = (this.walkCycle || 0) + dt * (walking ? (isSprinting ? 15 : 10) : 2.4);
        this.stepSoundTimer = Math.max(0, this.stepSoundTimer - dt);
        if (walking && this.stepSoundTimer <= 0) {
            game?.sound?.play('step');
            this.stepSoundTimer = isSprinting ? 0.26 : 0.4;
        }

        if (this.floorLevel > 0 && !cityMap.getBuildingAt(this.x, this.y) && !this.isFlying) {
            this.floorLevel = 0;
            this.z = 0;
        }

        const inCold = cityMap.isInColdZone(this.x, this.y);
        const inHotDesert = cityMap.isInDesert(this.x, this.y);
        if (inCold) this.bodyTemperature = Math.max(0, this.bodyTemperature - 1.45 * dt);
        else if (inHotDesert) this.bodyTemperature = Math.min(SURVIVAL_CONFIG.MAX_BODY_TEMPERATURE, this.bodyTemperature + 0.82 * dt);
        else this.bodyTemperature += Math.sign(70 - this.bodyTemperature) * Math.min(Math.abs(70 - this.bodyTemperature), 0.9 * dt);
        if (!this.isInvulnerable && this.bodyTemperature <= 0) this.health = Math.max(0, this.health - 2.2 * dt);
        if (!this.isInvulnerable && this.bodyTemperature >= SURVIVAL_CONFIG.MAX_BODY_TEMPERATURE) this.health = Math.max(0, this.health - 1.6 * dt);
        this.environmentWarningCooldown = Math.max(0, this.environmentWarningCooldown - dt);
        if (this.environmentWarningCooldown <= 0 && this.bodyTemperature < 25) {
            statusMsg = '🥶 你正在失溫！離開雪地並盡快取暖。';
            this.environmentWarningCooldown = 8;
        } else if (this.environmentWarningCooldown <= 0 && this.bodyTemperature > 90) {
            statusMsg = '🥵 高溫與乾旱正在耗損你的體力，請離開沙漠並補充飲水。';
            this.environmentWarningCooldown = 8;
        }

        // 5. 換彈冷卻倒數
        if (this.cooldownTimer > 0) {
            this.cooldownTimer -= dt;
        }
        if (this.attackAnimation > 0) this.attackAnimation = Math.max(0, this.attackAnimation - dt);
        if (this.isReloading) {
            this.reloadTimer -= dt;
            if (this.reloadTimer <= 0) {
                this.finishReload(inventory, game);
            }
        }

        // 6. 換彈觸發 (R 鍵)
        if (input.isReloadTriggered() && !this.isReloading) {
            statusMsg = this.startReload(inventory, input.selectedHotbarIndex) || statusMsg;
        }

        // 7. 快捷欄物資直接使用或播種 (當選擇種子、食物/藥品或工作台時)
        const activeSlot = inventory.hotbar[input.selectedHotbarIndex];
        const groundLootTarget = game?.aimTarget?.kind === 'ground_loot' ? game.aimTarget.object : null;
        if (groundLootTarget && input.isRightClickTriggered()) statusMsg = this.pickupGroundLoot(groundLootTarget, inventory, game);

        // Use the highlighted stair marker so floor changes are deliberate and
        // happen only when the player is close enough to the landing.
        if (game?.aimTarget?.kind === 'stairwell' && input.isRightClickTriggered() &&
            cityMap.isWithinPlacementRange(Math.round(game.aimTarget.object.x), Math.round(game.aimTarget.object.y), this.x, this.y)) {
            statusMsg = cityMap.useStairwell(Math.round(game.aimTarget.object.x), Math.round(game.aimTarget.object.y), this) || statusMsg;
        }
        const chargeTool = activeSlot?.itemDef?.toolType;
        const chargeWeaponId = chargeTool === 'spear' || chargeTool === 'bow' ? chargeTool : (activeSlot?.id === 'stone' ? 'stone' : null);
        const chargingWeapon = !!chargeWeaponId;
        const canChargeWeapon = !game?.lootingContainer && !game?.inventoryOpen && !groundLootTarget;
        const targetCanBreak = !game?.drivingVehicle && game?.aimTarget && (['harvestable', 'tree', 'rock', 'salvage', 'functional_block', 'workbench', 'campfire'].includes(game.aimTarget.kind) ||
            (game.aimTarget.kind === 'container' && game.aimTarget.object.type === 'storage_box'));
        const isBreakingTarget = targetCanBreak && input.isAttackPressed() && cityMap.isWithinPlacementRange(
            Math.round(game.aimTarget.object.x), Math.round(game.aimTarget.object.y), this.x, this.y);
        if (targetCanBreak) {
            const breakMsg = this.handleDestruction(interactionDt, input, game.aimTarget, cityMap, inventory, game);
            if (breakMsg) statusMsg = breakMsg;
        } else {
            this.harvestingTarget = null;
            this.harvestProgress = 0;
            this.harvestDuration = 0;
        }
        const isFunctionalItem = activeSlot?.type === 'item' && ['food', 'drink', 'medical'].includes(activeSlot.itemDef.category);
        if (isFunctionalItem && input.isRightMouseDown && !groundLootTarget && !game?.lootingContainer && !this.itemUseCompletedThisHold) {
            if (this.itemUseHotbarIndex !== input.selectedHotbarIndex) {
                this.itemUseHotbarIndex = input.selectedHotbarIndex;
                this.itemUseProgress = 0;
            }
            this.itemUseProgress = Math.min(this.itemUseDuration, this.itemUseProgress + interactionDt);
            if (this.itemUseProgress >= this.itemUseDuration) {
                const useResult = inventory.useHotbarItem(input.selectedHotbarIndex, this);
                statusMsg = useResult || 'ℹ️ 目前不需要使用這項物品。';
                this.itemUseProgress = 0;
                this.itemUseHotbarIndex = null;
                this.itemUseCompletedThisHold = true;
            }
        } else {
            this.itemUseProgress = 0;
            this.itemUseHotbarIndex = null;
            if (!input.isRightMouseDown || groundLootTarget || !isFunctionalItem) this.itemUseCompletedThisHold = false;
        }

        if (chargingWeapon) {
            if (input.isRightMouseDown && canChargeWeapon) {
                if (this.chargedWeaponType !== chargeWeaponId) this.weaponChargeProgress = 0;
                this.chargedWeaponType = chargeWeaponId;
                this.weaponChargeProgress = Math.min(2.4, this.weaponChargeProgress + interactionDt);
            }
            if (input.isRightClickReleased() && canChargeWeapon && this.chargedWeaponType === chargeWeaponId && this.weaponChargeProgress > 0) {
                const itemId = chargeWeaponId === 'spear' ? 'spear' : chargeWeaponId === 'bow' ? 'arrow' : 'stone';
                if (inventory.getItemCount(itemId) > 0 && inventory.removeItem(itemId, 1, input.selectedHotbarIndex)) {
                    const charge = Math.min(1, this.weaponChargeProgress / 2.4);
                    const range = chargeWeaponId === 'spear' ? 8 + charge * 20 : chargeWeaponId === 'bow' ? 12 + charge * 30 : 5 + charge * 17;
                    const damage = chargeWeaponId === 'spear' ? 24 + charge * 46 : chargeWeaponId === 'bow' ? 20 + charge * 48 : 8 + charge * 34;
                    const speed = chargeWeaponId === 'spear' ? 10 + charge * 9 : chargeWeaponId === 'bow' ? 18 + charge * 12 : 7 + charge * 13;
                    const floorBuilding = cityMap.getBuildingAt(this.x, this.y);
                    const target = game?.aimWorld;
                    const aimDx = Number.isFinite(target?.wx) ? target.wx - this.x : Math.cos(this.aimAngle);
                    const aimDy = Number.isFinite(target?.wy) ? target.wy - this.y : Math.sin(this.aimAngle);
                    const aimDistance = Math.hypot(aimDx, aimDy) || 1;
                    const shotDistance = Math.min(range, aimDistance);
                    const targetX = this.x + aimDx / aimDistance * shotDistance;
                    const targetY = this.y + aimDy / aimDistance * shotDistance;
                    const shotAngle = Math.atan2(targetY - this.y, targetX - this.x);
                    bullets.push(new Bullet({ x: this.x, y: this.y, z: this.z + 0.5, angle: shotAngle, speed, damage, range: shotDistance, projectileType: chargeWeaponId, floorLevel: this.floorLevel || 0, buildingId: floorBuilding?.id || null, targetX, targetY, targetZ: this.z }));
                    game?.sound?.play(chargeWeaponId === 'bow' || chargeWeaponId === 'spear' || chargeWeaponId === 'stone' ? 'melee' : 'gun');
                    statusMsg = `${chargeWeaponId === 'spear' ? '長矛' : chargeWeaponId === 'bow' ? '箭矢' : '小石子'}已投出（蓄力 ${Math.round(charge * 100)}%，傷害 ${damage}）。`;
                } else statusMsg = chargeWeaponId === 'spear' ? '沒有可投擲的長矛。' : chargeWeaponId === 'bow' ? '需要箭矢才能射擊。' : '沒有可投擲的小石子。';
                this.weaponChargeProgress = 0;
                this.chargedWeaponType = null;
            }
            if ((!input.isRightMouseDown && !input.isRightClickReleased() || !canChargeWeapon) && this.chargedWeaponType) {
                this.weaponChargeProgress = 0;
                this.chargedWeaponType = null;
            }
        } else {
            this.weaponChargeProgress = 0;
            this.chargedWeaponType = null;
        }

        if (activeSlot && activeSlot.type === 'item') {
            if (input.isRightClickTriggered() && groundLootTarget) {
                // 右鍵已用於撿起準星下的地面物資。
            } else if (input.isRightClickTriggered() && !game?.lootingContainer) {
                if (activeSlot.itemDef.category === 'seed' || activeSlot.itemDef.category === 'deployable') {
                    const itemId = activeSlot.id;
                    const itemCountBeforePlacement = inventory.getItemCount(itemId);
                    try {
                        statusMsg = activeSlot.itemDef.category === 'seed'
                            ? this.plantSeed(itemId, cityMap, inventory, game?.aimWorld, input.selectedHotbarIndex)
                            : this.deployWorkbench(itemId, cityMap, inventory, barricades, game?.aimWorld, input.selectedHotbarIndex);
                    } catch (error) {
                        const itemCountAfterPlacement = inventory.getItemCount(itemId);
                        const consumedCount = Math.max(0, itemCountBeforePlacement - itemCountAfterPlacement);
                        if (consumedCount > 0) inventory.addItem(activeSlot.itemDef, consumedCount);
                        console.error('右鍵放置物品失敗：', error);
                        statusMsg = '❌ 放置失敗：' + (error?.message || String(error));
                    }
                }
            } else if (input.isAttackTriggered() && !targetCanBreak && activeSlot.itemDef.toolType === 'hoe' && game?.aimTarget?.kind !== 'wildlife') {
                statusMsg = this.tillSoil(cityMap, game?.aimWorld);
            } else if (input.isAttackTriggered() && !targetCanBreak && activeSlot.itemDef.category === 'tool') {
                this.handleToolAttack(activeSlot, game);
            } else if (input.isAttackTriggered() && !targetCanBreak) {
                // 食物、飲品與醫療用品改為右鍵長按使用。
            }
        } else if (activeSlot && activeSlot.type === 'weapon') {
            if (input.isAttackPressed() && !isBreakingTarget && !game?.vehicleControlCapture && !game?.drivingVehicle) {
                this.handleWeaponAttack(activeSlot, bullets, particles, inventory, game);
            }
        }

        // 8. 建造防禦拒馬快捷鍵 (B 鍵)
        if (input.isBuildTriggered()) {
            if (inventory.canBuildBarricade()) {
                const bx = Math.round(this.x + Math.cos(this.aimAngle) * 1.1);
                const by = Math.round(this.y + Math.sin(this.aimAngle) * 1.1);

                if (cityMap.isWalkable(bx, by, 0.45) && !barricades.some(b => b.x === bx && b.y === by && b.isActive)) {
                    inventory.consumeBarricadeMaterials();
                    barricades.push(new Barricade(bx, by, 180, 'barricade'));
                    statusMsg = '🛠️ 已成功部署木製防禦拒馬！';
                } else {
                    statusMsg = '❌ 此處無法建造拒馬 (已有障礙物)';
                }
            } else {
                statusMsg = '⚠️ 建材不足！建造拒馬需要 2 塊加固木板。';
            }
        }

        // 9. 容器搜刮交互 / 平常按 E 開啟背包
        if (game?.developerMode && input.isDeveloperFlyTriggered()) {
            this.isFlying = !this.isFlying;
            if (!this.isFlying) { this.floorLevel = 0; this.z = 0; } else this.z = 1.5;
            game.notifications.add(this.isFlying ? '🛠️ 開發者飛行已啟用（F 切換）。' : '🛠️ 開發者飛行已關閉。', '#c4b5fd', 2);
        }
        statusMsg = this.handleContainerInteraction(interactionDt, input, cityMap.containers, game) || statusMsg;

        return statusMsg;
    }

    /**
     * 在前方耕地播種種子
     */
    plantSeed(seedItemId, cityMap, inventory, aimWorld = null, hotbarIndex = null) {
        const frontX = Number.isFinite(aimWorld?.wx) ? Math.round(aimWorld.wx) : Math.round(this.x + Math.cos(this.aimAngle) * 0.9);
        const frontY = Number.isFinite(aimWorld?.wy) ? Math.round(aimWorld.wy) : Math.round(this.y + Math.sin(this.aimAngle) * 0.9);

        if (frontX < 0 || frontX >= cityMap.cols || frontY < 0 || frontY >= cityMap.rows) {
            return '❌ 超出地圖範圍，無法播種！';
        }

        if (!cityMap.isWithinPlacementRange(frontX, frontY, this.x, this.y)) {
            return '❌ 播種位置需在玩家周圍 10×10 格內。';
        }

        const tile = cityMap.grid[frontX][frontY];
        const canPlant = tile === TILE_TYPES.WET_SOIL || tile === TILE_TYPES.FARMLAND_SOIL;
        if (!canPlant) {
            return '❌ 土地尚未開墾！先裝備鋤頭，在草地上按左鍵整地。';
        }

        cityMap.containers = cityMap.containers.filter(c => !((c.type.startsWith('crop_') || c.type === 'crops') && c.isLooted && Math.round(c.x) === frontX && Math.round(c.y) === frontY));
        const hasCrop = cityMap.containers.some(c => Math.round(c.x) === frontX && Math.round(c.y) === frontY && (!c.isLooted || c.type === 'storage_box')) ||
                        cityMap.growingCrops.some(c => Math.round(c.x) === frontX && Math.round(c.y) === frontY);
        if (hasCrop) {
            return '⚠️ 此處已經有作物或容器存在！';
        }

        const itemDef = ITEMS[seedItemId];
        if (!itemDef) return '❌ 無效種子';

        inventory.removeItem(seedItemId, 1, hotbarIndex);
        cityMap.plantCrop(frontX, frontY, itemDef.cropType, itemDef.name.replace('種子包', ''));
        return `🌱 成功播種【${itemDef.name}】！約 35 秒後成熟可採收。`;
    }

    tillSoil(cityMap, aimWorld = null) {
        const x = Number.isFinite(aimWorld?.wx) ? Math.round(aimWorld.wx) : Math.round(this.x + Math.cos(this.aimAngle) * 0.9);
        const y = Number.isFinite(aimWorld?.wy) ? Math.round(aimWorld.wy) : Math.round(this.y + Math.sin(this.aimAngle) * 0.9);
        if (!cityMap.isWithinPlacementRange(x, y, this.x, this.y)) return '❌ 開墾位置需在玩家周圍 10×10 格內。';
        if (x < 0 || x >= cityMap.cols || y < 0 || y >= cityMap.rows) return '❌ 這裡無法開墾。';
        const tile = cityMap.grid[x][y];
        if (tile === TILE_TYPES.FARMLAND_SOIL || tile === TILE_TYPES.WET_SOIL) return 'ℹ️ 這塊土地已經開墾好了。';
        if (tile !== TILE_TYPES.GRASSLAND) return '❌ 鋤頭只能開墾草原土地。';
        const occupied = cityMap.containers.some(c => Math.round(c.x) === x && Math.round(c.y) === y && !c.isLooted) ||
            cityMap.growingCrops.some(c => Math.round(c.x) === x && Math.round(c.y) === y);
        if (occupied) return '❌ 先清除這塊土地上的物件。';
        cityMap.grid[x][y] = TILE_TYPES.FARMLAND_SOIL;
        return '🪏 土地已開墾，可以裝備種子播種。';
    }

    /**
     * 部署木工工作台
     */
    deployWorkbench(workbenchId, cityMap, inventory, barricades, aimWorld = null, hotbarIndex = null) {
        const frontX = Number.isFinite(aimWorld?.wx) ? Math.round(aimWorld.wx) : Math.round(this.x + Math.cos(this.aimAngle) * 1.0);
        const frontY = Number.isFinite(aimWorld?.wy) ? Math.round(aimWorld.wy) : Math.round(this.y + Math.sin(this.aimAngle) * 1.0);

        if (['generator_fan', 'waterwheel'].includes(workbenchId)) {
            const generator = barricades.find(part => part.isActive && part.type === 'wind_generator' && !part.addon &&
                cityMap.isWithinPlacementRange(Math.round(part.x), Math.round(part.y), this.x, this.y));
            if (!generator) return '❌ 附近沒有尚未安裝模組的發電機轉軸。';
            if (workbenchId === 'waterwheel') {
                let besideRiver = false;
                for (let x = Math.floor(generator.x) - 3; x <= Math.floor(generator.x) + 3; x++) for (let y = Math.floor(generator.y) - 3; y <= Math.floor(generator.y) + 3; y++) {
                    if ([TILE_TYPES.RIVER, TILE_TYPES.RIVER_BANK].includes(cityMap.grid[x]?.[y])) besideRiver = true;
                }
                if (!besideRiver) return '❌ 水車模組需要安裝在河流旁的發電機上。';
            }
            inventory.removeItem(workbenchId, 1, hotbarIndex);
            generator.addon = workbenchId;
            return workbenchId === 'waterwheel' ? '☸️ 水車已裝上轉軸，河流水力開始帶動發電機。' : '🌀 風扇已裝上轉軸，發電機開始運轉。';
        }

        if (!cityMap.isWithinPlacementRange(frontX, frontY, this.x, this.y)) {
            return '❌ 放置位置需在玩家周圍 10×10 格內。';
        }
        const heatSource = workbenchId === 'iron_bucket' ? barricades.find(b => b.isActive && b.type === 'campfire' &&
            Math.round(b.x) === frontX && Math.round(b.y) === frontY && (b.floorLevel || 0) === (this.floorLevel || 0)) : null;
        const occupiedBarricade = barricades.some(b => Math.round(b.x) === frontX && Math.round(b.y) === frontY && b.isActive && b !== heatSource);
        if (!cityMap.isValidPlacementTile(frontX, frontY) || occupiedBarricade || (workbenchId === 'iron_bucket' && !heatSource)) {
            if (workbenchId === 'iron_bucket' && !heatSource) return '❌ 木汽化爐必須直接放在已架設的營火上方。';
            return '❌ 此處無法部署工作台 (空間不足或有障礙物)';
        }

        if (cityMap.containers.some(c => Math.round(c.x) === frontX && Math.round(c.y) === frontY && (!c.isLooted || c.type === 'storage_box')) ||
            cityMap.growingCrops.some(c => Math.round(c.x) === frontX && Math.round(c.y) === frontY)) {
            return '❌ 這個格子已有物品，請選擇空地。';
        }

        inventory.removeItem(workbenchId, 1, hotbarIndex);
        if (workbenchId === 'storage_box') {
            const storage = cityMap.placeStorageBox(frontX, frontY);
            storage.floorLevel = this.floorLevel || 0;
            storage.buildingId = cityMap.getBuildingAt(frontX, frontY)?.id || null;
            return '📦 已放置木製儲物箱，瞄準後按 E 可存取物資。';
        }
        if (workbenchId === 'bed_roll') {
            barricades.push(new Barricade(frontX, frontY, 160, 'bed'));
            barricades[barricades.length - 1].floorLevel = this.floorLevel || 0;
            barricades[barricades.length - 1].buildingId = cityMap.getBuildingAt(frontX, frontY)?.id || null;
            barricades[barricades.length - 1].x = frontX;
            barricades[barricades.length - 1].y = frontY;
            return '🛏️ 已放置行軍床；瞄準後右鍵可設定重生點，夜間可睡到清晨。';
        }
        const deployedType = workbenchId === 'iron_bucket' ? 'wood_retort' : workbenchId;
        barricades.push(new Barricade(frontX, frontY, 260, deployedType));
        if (workbenchId === 'iron_bucket') barricades[barricades.length - 1].x += 0.4;
        barricades[barricades.length - 1].floorLevel = this.floorLevel || 0;
        barricades[barricades.length - 1].buildingId = cityMap.getBuildingAt(frontX, frontY)?.id || null;
        if (workbenchId === 'iron_bucket') barricades[barricades.length - 1].heatSource = heatSource;
        if (workbenchId === 'campfire') return '🔥 營火已架設；瞄準後按右鍵管理燃料與食物。';
        if (workbenchId === 'iron_bucket') return '🛢️ 木汽化爐已架在營火上；右鍵投入木材進行 12 分鐘乾餾。';
        if (workbenchId === 'gas_pipe') return '〰️ 木煤氣管線已放置在乾餾器附近，可收集木煤氣。';
        if (workbenchId === 'rabbit_trap') return '🪤 野兔陷阱已放置，靠近草原野兔活動區可自動捕獲。';
        if (workbenchId === 'power_wire') return '〰️ 已放置電線；將它連接到發電機或蓄電池以建立電網。';
        if (workbenchId === 'battery') return '🔋 已放置蓄電池；連上發電機後開始充電。';
        if (workbenchId === 'wind_generator') {
            barricades[barricades.length - 1].maxHealth = 420;
            barricades[barricades.length - 1].health = 420;
            // aimAngle is the player's current facing direction; keep the full angle
            // so the rotor points where the player is actually looking.
            const quarterTurn = Math.PI / 2;
            barricades[barricades.length - 1].shaftDirection = Math.round(this.aimAngle / quarterTurn) * quarterTurn;
            return '⚙️ 發電機已放置，轉軸朝向你面對的方向；需另裝風扇或水車模組。';
        }
        return workbenchId === 'weapon_workbench' ? '🔫 已部署廢土武器製作台！右鍵開啟武器製造與改裝介面。' :
            workbenchId === 'metal_workbench' ? '⚒️ 已部署金屬加工台！靠近可製作進階裝備。' : '🛠️ 已部署木工工作台！靠近可製作金屬加工台。';
    }

    handleDestruction(dt, input, target, cityMap, inventory, game = null) {
        if (!input.isAttackPressed() || !cityMap.isWithinPlacementRange(
            Math.round(target.object.x), Math.round(target.object.y), this.x, this.y)) {
            this.harvestingTarget = null;
            this.harvestProgress = 0;
            this.harvestDuration = 0;
            return null;
        }
        const requiredTools = target.requiredTools || (target.requiredTool ? [target.requiredTool] : []);
        const heldToolType = inventory.hotbar[input.selectedHotbarIndex]?.itemDef?.toolType;
        if (requiredTools.length && !requiredTools.includes(heldToolType)) {
            this.harvestingTarget = null;
            this.harvestProgress = 0;
            this.harvestDuration = 0;
            if (input.isAttackTriggered()) {
                const toolName = requiredTools.map(tool => ITEMS[tool]?.name || tool).join('或');
                return requiredTools.some(tool => inventory.hasTool(tool)) ? `請先選取快捷欄中的${toolName}。` : `需要${toolName}才能採集這項資源。`;
            }
            return null;
        }
        if (target.kind === 'salvage' && heldToolType === 'welding_torch' && !game?.isGeneratorPowering(this.x, this.y)) {
            this.harvestingTarget = null;
            this.harvestProgress = 0;
            this.harvestDuration = 0;
            return input.isAttackTriggered() ? '⚡ 電焊槍已修復，但需要在運轉中的發電機附近供電。' : null;
        }
        if (this.harvestingTarget !== target.object) {
            this.harvestingTarget = target.object;
            this.harvestProgress = 0;
            this.harvestDuration = 0;
        }
        this.harvestProgress += dt;
        const equippedTool = inventory.hotbar[input.selectedHotbarIndex]?.itemDef;
        const toolSpeed = requiredTools.includes(equippedTool?.toolType) ? (equippedTool.harvestSpeed || 1) : 1;
        const duration = (target.kind === 'harvestable' ? 0.75 : (target.kind === 'tree' ? 2.0 : (target.kind === 'salvage' ? 2.6 : 1.35))) / toolSpeed;
        this.harvestDuration = duration;
        if (this.harvestProgress < duration) return null;
        this.harvestingTarget = null;
        this.harvestProgress = 0;

        if (target.kind === 'harvestable') {
            const container = target.object;
            container.ensureLootGenerated();
            let collected = 0;
            for (let i = container.items.length - 1; i >= 0; i--) {
                const entry = container.items[i];
                if (this.inventoryCanReceive(inventory, entry.item, entry.count)) {
                    inventory.addItem(entry.item, entry.count);
                    game?.sound?.play('pickup');
                    game?.selectNewPlaceable(entry.item);
                    collected += entry.count;
                    container.items.splice(i, 1);
                }
            }
            if (container.items.length === 0) {
                container.isLooted = true;
                const isCrop = container.type.startsWith('crop_') || container.type === 'crops';
                if (isCrop) {
                    const cropX = Math.round(container.x), cropY = Math.round(container.y);
                    cityMap.growingCrops = cityMap.growingCrops.filter(c => Math.round(c.x) !== cropX || Math.round(c.y) !== cropY);
                    cityMap.containers = cityMap.containers.filter(c => c !== container);
                    cityMap.grid[cropX][cropY] = TILE_TYPES.FARMLAND_SOIL;
                }
            }
            return collected ? `🌾 已收穫 ${container.name}，取得 ${collected} 件物資。` : '⚠️ 背包空間不足，收穫物仍留在原地。';
        }

        const prop = target.object;
        if (target.kind === 'container' && prop.type === 'storage_box') {
            const drops = [{ itemDef: ITEMS.wood_plank, count: 2 }, { itemDef: ITEMS.scrap_metal, count: 1 }];
            if (!inventory.canAddItems(drops)) return '⚠️ 背包空間不足，無法拆解儲物箱。';
            cityMap.containers = cityMap.containers.filter(container => container !== prop);
            for (const drop of drops) inventory.addItem(drop.itemDef, drop.count);
            return '⛏️ 儲物箱已拆成木材與廢金屬。';
        }
        if (target.kind === 'functional_block' || target.kind === 'workbench' || target.kind === 'campfire') {
            const index = game?.barricades?.indexOf(prop) ?? -1;
            if (prop.type === 'wind_generator' && prop.addon) {
                const moduleDrops = prop.addon === 'generator_fan'
                    ? [{ itemDef: ITEMS.wood_plank, count: 2 }, { itemDef: ITEMS.scrap_metal, count: 1 }]
                    : [{ itemDef: ITEMS.wood_plank, count: 3 }, { itemDef: ITEMS.rope, count: 1 }, { itemDef: ITEMS.scrap_metal, count: 1 }];
                if (!inventory.canAddItems(moduleDrops)) return '⚠️ 背包空間不足，無法拆下轉軸模組。';
                prop.addon = null;
                for (const drop of moduleDrops) inventory.addItem(drop.itemDef, drop.count);
                return '🔧 已將轉軸模組拆成木材、繩索與金屬材料。';
            }
            const tableDrops = prop.type === 'workbench' ? [[ITEMS.wood_plank, 3], [ITEMS.scrap_metal, 1]] :
                prop.type === 'metal_workbench' ? [[ITEMS.scrap_metal, 4]] :
                prop.type === 'wood_retort' ? [[ITEMS.iron_bucket, 1]] :
                prop.type === 'gas_pipe' ? [[ITEMS.gas_pipe, 1]] :
                prop.type === 'diesel_engine' ? [[ITEMS.diesel_engine, 1], [ITEMS.scrap_metal, 2]] :
                prop.type === 'weapon_workbench' ? [[ITEMS.scrap_metal, 4], [ITEMS.wood_plank, 2]] :
                prop.type === 'wind_generator' ? [[ITEMS.generator_parts, 2], [ITEMS.scrap_metal, 3], ...(prop.addon ? [[ITEMS.scrap_metal, 2]] : [])] :
                prop.type === 'power_wire' ? [[ITEMS.copper_wire, 1], [ITEMS.scrap_metal, 1]] :
                prop.type === 'battery' ? [[ITEMS.copper_wire, 1], [ITEMS.scrap_metal, 1]] :
                prop.type === 'camp_lantern' ? [[ITEMS.scrap_metal, 2]] :
                prop.type === 'campfire' ? [[ITEMS.wood_plank, 1], [ITEMS.dry_weeds, 1]] :
                prop.type === 'rabbit_trap' ? [[ITEMS.wood_plank, 1], [ITEMS.rope, 1]] : [[ITEMS.scrap_metal, 2]];
            const drops = tableDrops.map(([itemDef, count]) => ({ itemDef, count }));
            if (!inventory.canAddItems(drops)) return '⚠️ 背包空間不足，無法拆解並回收材料。';
            if (prop.type === 'diesel_engine' && prop.connectedGenerator) {
                prop.connectedGenerator.poweredByEngine = null;
                prop.connectedGenerator = null;
            }
            if (index >= 0) game.barricades.splice(index, 1);
            for (const drop of drops) inventory.addItem(drop.itemDef, drop.count);
            return `⛏️ 已拆解${prop.type === 'wind_generator' ? '發電機與轉軸模組' : prop.type === 'power_wire' ? '電線' : prop.type === 'battery' ? '蓄電池' : prop.type.includes('workbench') || prop.type === 'workbench' ? '工作台' : prop.type === 'campfire' ? '營火' : '功能方塊'}，取得材料。`;
        }
        const isTree = target.kind === 'tree';
        const isCoalVein = prop.type === 'coal_vein';
        const isSalvage = target.kind === 'salvage';
        const isGenerator = target.object.type === 'generator_wreck';
        const amount = isSalvage ? (target.object.type === 'car_wreck' ? 4 + Math.floor(Math.random() * 4) : 5 + Math.floor(Math.random() * 5)) :
            (isCoalVein ? 3 + Math.floor(Math.random() * 5) : (isTree ? 2 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 3)));
        let drops = isGenerator
            ? [
                { itemDef: ITEMS.generator_parts, count: 2 + Math.floor(Math.random() * 3) },
                { itemDef: ITEMS.scrap_metal, count: 2 + Math.floor(Math.random() * 3) }
            ]
            : [{ itemDef: ITEMS[isSalvage ? 'scrap_metal' : (isCoalVein ? 'coal' : (isTree ? 'wood_plank' : 'stone'))], count: amount }];
        if (isSalvage && prop.type === 'car_wreck') {
            const parts = game?.ensureVehicleParts(prop) || {
                engine: Math.random() < 0.5,
                tires: Math.floor(Math.random() * 5),
                battery: Math.random() < 0.45
            };
            drops = [{ itemDef: ITEMS.scrap_metal, count: 2 + Math.floor(Math.random() * 4) }];
            if (parts.engine) drops.push({ itemDef: ITEMS.vehicle_engine, count: 1 });
            if (parts.tires) drops.push({ itemDef: ITEMS.tire, count: parts.tires });
            if (parts.battery) drops.push({ itemDef: ITEMS.vehicle_battery, count: 1 });
        }
        if (!inventory.canAddItems(drops)) return '⚠️ 背包空間不足，無法破壞並收集物資。';
        const propIndex = cityMap.scenery.indexOf(prop);
        if (propIndex >= 0) cityMap.scenery.splice(propIndex, 1);
        cityMap.grid[prop.x][prop.y] = prop.groundTile ?? TILE_TYPES.FOREST_FLOOR;
        for (const drop of drops) inventory.addItem(drop.itemDef, drop.count);
        if (isGenerator) return `⚙️ 發電機已拆解，取得發電機零件 x${drops[0].count}、廢金屬 x${drops[1].count}。`;
        if (isSalvage) return `🔧 拆解完成，取得廢金屬 x${amount}。`;
        if (isCoalVein) return `⛏️ 採出煤炭 x${amount}。`;
        if (prop.type === 'timber_stack') return `🪚 回收木料 x${amount}。`;
        return isTree ? `🪓 樹木已砍倒，取得木板 x${amount}。` : `⛏️ 岩石已敲碎，取得石塊 x${amount}。`;
    }

    inventoryCanReceive(inventory, item, count) {
        return inventory.canAddItem(item, count);
    }

    pickupGroundLoot(loot, inventory, game = null) {
        if (!game?.cityMap?.isWithinPlacementRange(Math.round(loot.x), Math.round(loot.y), this.x, this.y)) {
            return '走近地面物資後再按右鍵拾取。';
        }
        loot.ensureLootGenerated();
        let collected = 0;
        for (let i = loot.items.length - 1; i >= 0; i--) {
            const entry = loot.items[i];
            if (!inventory.canAddItem(entry.item, entry.count)) continue;
            inventory.addItem(entry.item, entry.count);
            game?.sound?.play('pickup');
            game?.selectNewPlaceable(entry.item);
            collected += entry.count;
            loot.items.splice(i, 1);
        }
        if (loot.items.length === 0) loot.isLooted = true;
        return collected ? `🎒 撿起${loot.name}，取得 ${collected} 件物資。` : '⚠️ 背包空間不足，物資仍留在地上。';
    }

    getScreenSpeedScale(worldX, worldY) {
        const halfW = ISO_CONFIG.TILE_WIDTH / 2;
        const halfH = ISO_CONFIG.TILE_HEIGHT / 2;
        const screenX = (worldX - worldY) * halfW;
        const screenY = (worldX + worldY) * halfH;
        const projectedSpeed = Math.hypot(screenX, screenY);
        return projectedSpeed > 0 ? (Math.SQRT2 * halfW) / projectedSpeed : 1;
    }

    tryMove(dx, dy, cityMap, barricades) {
        if (this.isFlying) {
            this.x = Math.max(1, Math.min(cityMap.cols - 2, this.x + dx));
            this.y = Math.max(1, Math.min(cityMap.rows - 2, this.y + dy));
            return;
        }
        const currentBuilding = this.floorLevel > 0 ? cityMap.getBuildingAt(this.x, this.y) : null;
        const canStandAt = (x, y) => this.floorLevel <= 0 ||
            (currentBuilding && cityMap.getBuildingAt(x, y)?.id === currentBuilding.id);
        const nextX = this.x + dx;
        if (canStandAt(nextX, this.y) && cityMap.isWalkable(nextX, this.y, this.radius, this.floorLevel) && !this.checkBarricadeCollision(nextX, this.y, barricades)) {
            this.x = nextX;
        }
        const nextY = this.y + dy;
        if (canStandAt(this.x, nextY) && cityMap.isWalkable(this.x, nextY, this.radius, this.floorLevel) && !this.checkBarricadeCollision(this.x, nextY, barricades)) {
            this.y = nextY;
        }
    }

    checkBarricadeCollision(x, y, barricades) {
        for (const b of barricades) {
            if (b.type === 'power_wire') continue;
            if (b.isActive && Math.hypot(b.x - x, b.y - y) < (b.radius + this.radius)) {
                return true;
            }
        }
        return false;
    }

    handleWeaponAttack(activeSlot, bullets, particles, inventory, game = null) {
        if (this.cooldownTimer > 0 || this.isReloading) return;

        const wDef = activeSlot.weaponDef;

        if (wDef.type === 'melee') {
            this.cooldownTimer = wDef.cooldown;
            this.isSwingingMelee = true;
            this.swingProgress = 0;
            this.meleeDef = wDef;
            this.attackAnimation = 0.34;
            this.attackAnimationKind = 'swing';
            // ZombieManager consumes this attack event during the same update frame.
            this.meleeSwingTriggered = {
                damage: wDef.damage,
                angle: this.aimAngle,
                range: wDef.range,
                knockback: wDef.knockback
            };
        } else if (wDef.type === 'ranged') {
            activeSlot.loadedAmmo = Math.max(0, Number(activeSlot.loadedAmmo) || 0);
            if (activeSlot.loadedAmmo > 0) {
                activeSlot.loadedAmmo--;
                this.cooldownTimer = wDef.fireRate;
                this.attackAnimation = 0.24;
                this.attackAnimationKind = 'fire';

                const baseAngle = this.aimAngle;
                const pellets = wDef.pellets || 1;
                const aimed = wDef.id === 'crossbow' ? game?.aimWorld : null;
                const aimDx = Number.isFinite(aimed?.wx) ? aimed.wx - this.x : Math.cos(baseAngle);
                const aimDy = Number.isFinite(aimed?.wy) ? aimed.wy - this.y : Math.sin(baseAngle);
                const aimDistance = Math.hypot(aimDx, aimDy) || 1;
                const shotDistance = Math.min(wDef.range, aimDistance);
                const targetX = aimed ? this.x + aimDx / aimDistance * shotDistance : null;
                const targetY = aimed ? this.y + aimDy / aimDistance * shotDistance : null;

                for (let i = 0; i < pellets; i++) {
                    const spread = (Math.random() - 0.5) * (wDef.spread || wDef.accuracy || 0.05);
                    const bulletAngle = baseAngle + spread;
                    bullets.push(new Bullet({
                        x: this.x,
                        y: this.y,
                        z: 0.4,
                        angle: bulletAngle,
                        speed: wDef.bulletSpeed,
                        damage: wDef.damage,
                        range: wDef.range,
                        floorLevel: this.floorLevel || 0,
                        buildingId: game?.cityMap?.getBuildingAt(this.x, this.y)?.id || null,
                        z: this.z + 0.4,
                        ...(aimed ? { range: shotDistance, targetX, targetY, targetZ: this.z } : {})
                    }));
                }

                particles.addMuzzleFlash(
                    this.x + Math.cos(baseAngle) * 0.45,
                    this.y + Math.sin(baseAngle) * 0.45,
                    baseAngle
                );
                game?.sound?.play('gun');
            } else {
                const reloadMessage = this.startReload(inventory, inventory.hotbar.indexOf(activeSlot));
                if (reloadMessage) game?.notifications?.add(reloadMessage, '#fbbf24', 1.8);
            }
        }
    }

    handleToolAttack(activeSlot, game = null) {
        if (this.cooldownTimer > 0) return;
        const tool = activeSlot.itemDef?.toolType || 'tool';
        const damage = { axe: 30, pickaxe: 36, wrench: 28, welding_torch: 40, hoe: 20, spear: 32, bow: 18, saw: 25, torch: 16 }[tool] || 16;
        this.cooldownTimer = 0.62;
        game?.sound?.play('melee');
        this.isSwingingMelee = true; this.swingProgress = 0;
        this.attackAnimation = 0.34;
        this.attackAnimationKind = 'swing';
        this.meleeDef = { name: activeSlot.itemDef?.name || '工具', type: 'melee', damage, range: 1.45, knockback: 0.75 };
        this.meleeSwingTriggered = { damage, angle: this.aimAngle, range: 1.45, knockback: 0.75 };
        if (game?.aimTarget?.kind === 'wildlife') game.notifications.add(`🛠️ 以${activeSlot.itemDef?.name || '工具'}攻擊生物。`, '#fbbf24', 1.2);
    }

    startReload(inventory, hotbarIndex = 0) {
        const activeSlot = inventory.hotbar[hotbarIndex];
        if (!activeSlot || activeSlot.type !== 'weapon' || activeSlot.weaponDef.type !== 'ranged') {
            return;
        }

        const wDef = activeSlot.weaponDef;
        activeSlot.loadedAmmo = Math.max(0, Number(activeSlot.loadedAmmo) || 0);
        if (activeSlot.loadedAmmo >= wDef.magSize) return '彈匣已滿。';

        const reserveAmmo = inventory.getItemCount(wDef.ammoType);
        if (reserveAmmo <= 0) return `沒有${ITEMS[wDef.ammoType]?.name || '相容彈藥'}。`;

        this.isReloading = true;
        this.reloadTimer = wDef.reloadTime;
        this.reloadingHotbarIndex = hotbarIndex;
        this.attackAnimation = wDef.reloadTime;
        this.attackAnimationKind = 'reload';
        return `正在裝填${wDef.name}…`;
    }

    finishReload(inventory, game = null) {
        this.isReloading = false;
        const activeSlot = inventory.hotbar[this.reloadingHotbarIndex];
        this.reloadingHotbarIndex = null;
        if (!activeSlot || activeSlot.type !== 'weapon' || activeSlot.weaponDef.type !== 'ranged') {
            return;
        }

        const wDef = activeSlot.weaponDef;
        activeSlot.loadedAmmo = Math.max(0, Number(activeSlot.loadedAmmo) || 0);
        const needed = wDef.magSize - activeSlot.loadedAmmo;
        const available = inventory.getItemCount(wDef.ammoType);
        const toLoad = Math.min(needed, available);

        if (toLoad > 0) {
            inventory.removeItem(wDef.ammoType, toLoad);
            activeSlot.loadedAmmo += toLoad;
            game?.sound?.play('reload');
            game?.notifications?.add(`裝填完成：${activeSlot.loadedAmmo}/${wDef.magSize}`, '#86efac', 1.4);
        }
    }

    /**
     * 容器搜刮交互邏輯與平常按下 E 鍵開啟隨身背包
     */
    handleContainerInteraction(dt, input, containers, game = null) {
        if (input.isRightClickTriggered() && game?.cityMap && !['campfire', 'ground_loot'].includes(game?.aimTarget?.kind) && !['spear', 'bow'].includes(game?.inventory?.hotbar?.[game?.input?.selectedHotbarIndex]?.itemDef?.toolType)) {
            const doorMessage = game.cityMap.toggleDoorNear(this.x, this.y);
            if (doorMessage) {
                game.notifications.add(doorMessage, '#fbbf24', 1.5);
                return null;
            }
        }
        const aimed = game?.aimTarget?.kind === 'container' ? game.aimTarget.object : null;
        const nearby = aimed && containers.includes(aimed) &&
            game?.cityMap?.isWithinPlacementRange(Math.round(aimed.x), Math.round(aimed.y), this.x, this.y) ? aimed : null;

        if (this.searchingContainer && this.searchingContainer !== nearby) {
            this.searchingContainer.cancelSearch();
            this.searchingContainer = null;
        }

        if (nearby && (!nearby.isLooted || nearby.type === 'storage_box')) {
            if (!input.isInteracting()) {
                if (this.searchingContainer) this.searchingContainer.cancelSearch();
                this.searchingContainer = null;
                return null;
            }
            if (nearby.locked) {
                const activeSlot = game?.inventory?.hotbar?.[game.input.selectedHotbarIndex];
                const hasPrybar = activeSlot?.weaponDef?.id === 'crowbar' || activeSlot?.itemDef?.toolType === 'prybar';
                if (!hasPrybar) {
                    if (this.searchingContainer) this.searchingContainer.cancelSearch();
                    this.searchingContainer = null;
                    return '🔒 貨櫃已上鎖，請先裝備撬棍再長按 E 撬開。';
                }
                if (this.searchingContainer !== nearby) {
                    if (this.searchingContainer) this.searchingContainer.cancelSearch();
                    this.searchingContainer = nearby;
                }
                nearby.searchProgress += dt / nearby.unlockTime;
                if (nearby.searchProgress >= 1) {
                    nearby.searchProgress = 0;
                    nearby.locked = false;
                    this.searchingContainer = null;
                    return `🔓 已用撬棍打開${nearby.name}，長按 E 搜刮貨物。`;
                }
                return null;
            }
            if (game) {
                if (this.searchingContainer !== nearby) {
                    if (this.searchingContainer) this.searchingContainer.cancelSearch();
                    this.searchingContainer = nearby;
                }
                const result = nearby.advanceSearch(dt);
                if (result?.completed) {
                    nearby.ensureLootGenerated();
                    game.sound?.play('search');
                    this.searchingContainer = null;
                    game.unlockAchievement?.('first_scavenge');
                    game.openLootUI(nearby);
                    return nearby.items.length ? `📦 已檢查 ${nearby.name}，選取物資放入背包。` : `📦 ${nearby.name} 裡面已經空了。`;
                }
            }
            return null;
        } else {
            if (this.searchingContainer) {
                this.searchingContainer.cancelSearch();
                this.searchingContainer = null;
            }

            // 當周圍沒有可搜刮容器時，按下 E 鍵直接彈出【隨身背包與合成工坊】！
            if (input.isInteractTriggered() && game) {
                game.toggleInventoryUI();
                return null;
            }
        }
        return null;
    }

    takeDamage(dmg) {
        if (this.isDodging || this.isInvulnerable) return;
        this.health = Math.max(0, this.health - dmg);
    }

    /**
     * 繪製 2.5D 主角外觀
     */
    render(ctx, camera, activeSlot = null) {
        const { x: sx, y: sy } = IsoEngine.worldToScreen(this.x, this.y, this.z, camera);
        const gait = this.isWalking ? Math.sin(this.walkCycle || 0) : 0;
        const bob = this.isWalking ? Math.abs(gait) * 1.35 : 0;
        const dx = Math.cos(this.aimAngle || 0), dy = Math.sin(this.aimAngle || 0);
        const aimX = dx - dy, aimY = (dx + dy) * 0.5;
        const aimLen = Math.hypot(aimX, aimY) || 1;
        const nx = aimX / aimLen, ny = aimY / aimLen;
        const charge = Math.min(1, (this.weaponChargeProgress || 0) / 2.4);
        const animation = this.isReloading
            ? 0.2 + Math.sin(this.reloadTimer * 13) * 0.12
            : this.attackAnimation > 0 ? Math.sin(Math.min(1, this.attackAnimation / 0.34) * Math.PI) : 0;

        ctx.save();

        // 陰影
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.beginPath();
        ctx.ellipse(sx, sy, 10, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.translate(0, -bob);
        // Body turns in the last horizontal travel direction; weapon aim is independent.
        ctx.save(); ctx.translate(sx, 0); ctx.scale(this.facingScreenX || 1, 1); ctx.translate(-sx, 0);
        // Detailed pixel survivor silhouette: boots, backpack, jacket, face and helmet.
        ctx.fillStyle = '#111827'; ctx.fillRect(sx - 8, sy - 13 + gait * 1.6, 6, 12); ctx.fillRect(sx + 2, sy - 13 - gait * 1.6, 6, 12);
        ctx.fillStyle = '#475569'; ctx.fillRect(sx - 9, sy - 3 + gait * 1.6, 7, 4); ctx.fillRect(sx + 1, sy - 3 - gait * 1.6, 8, 4);
        ctx.fillStyle = '#713f12'; ctx.fillRect(sx - 12, sy - 31, 6, 16);
        ctx.fillStyle = '#b7793c'; ctx.fillRect(sx - 11, sy - 29, 4, 9);
        ctx.fillStyle = '#1e3a8a'; ctx.fillRect(sx - 7, sy - 27, 14, 15);
        ctx.fillStyle = '#334155'; ctx.fillRect(sx - 8, sy - 15, 16, 4);
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(sx + 2, sy - 24, 3, 3);
        ctx.fillStyle = '#d6a45b'; ctx.fillRect(sx - 4, sy - 37, 9, 10); ctx.fillRect(sx + 4, sy - 33, 3, 3);
        ctx.fillStyle = '#1f2937'; ctx.fillRect(sx - 7, sy - 39, 14, 6); ctx.fillRect(sx - 5, sy - 42, 10, 4);
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(sx - 1, sy - 34, 2, 2);
        ctx.fillStyle = '#111827'; ctx.fillRect(sx + 4, sy - 24, 2, 2);
        ctx.restore();

        const handX = sx + nx * (8 + animation * 7 - charge * 5);
        const handY = sy - 23 + ny * (5 + animation * 5 - charge * 3);
        ctx.strokeStyle = '#d6a45b'; ctx.lineWidth = 4; ctx.lineCap = 'square';
        ctx.beginPath(); ctx.moveTo(sx - 5, sy - 23); ctx.lineTo(handX, handY); ctx.stroke();
        if (activeSlot?.type === 'weapon') {
            const recoil = this.attackAnimationKind === 'fire' && this.attackAnimation > 0 ? 5 : 0;
            const facingLeft = nx < -0.001;
            const swingPhase = 1 - Math.max(0, this.attackAnimation) / 0.34;
            const swing = this.attackAnimationKind === 'swing' && this.attackAnimation > 0
                ? (swingPhase * 1.65 - 0.82) * (facingLeft ? 1 : -1) : 0;
            const localAim = Math.atan2(ny, facingLeft ? -nx : nx);
            ctx.save(); ctx.translate(handX - nx * recoil, handY); ctx.scale(facingLeft ? -1 : 1, 1); ctx.rotate(localAim + swing);
            ArtRenderer.renderItem(ctx, { type: 'weapon', id: activeSlot.id, itemDef: activeSlot.itemDef, weaponDef: activeSlot.weaponDef }, 7, 0, 25);
            ctx.restore();
        } else if (activeSlot?.type === 'item' && activeSlot.itemDef?.toolType) {
            const facingLeft = nx < -0.001;
            ctx.save(); ctx.translate(handX, handY); ctx.scale(facingLeft ? -1 : 1, 1);
            const swingPhase = 1 - Math.max(0, this.attackAnimation) / 0.34;
            const swing = this.attackAnimationKind === 'swing' && this.attackAnimation > 0
                ? (swingPhase * 1.65 - 0.82) * (facingLeft ? 1 : -1) : 0;
            ctx.rotate(Math.atan2(ny, facingLeft ? -nx : nx) + swing);
            ArtRenderer.renderItem(ctx, activeSlot.itemDef, 6, 0, 24); ctx.restore();
        }
        if (charge > 0) {
            ctx.strokeStyle = `rgba(251,191,36,${0.35 + charge * 0.5})`; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(sx, sy - 21, 17 + charge * 7, -Math.PI * 0.8, -Math.PI * 0.15); ctx.stroke();
        }

        ctx.restore();
    }
}


// --- File: js\entities\Zombie.js ---
/**
 * js/entities/Zombie.js
 * 喪屍個體邏輯（蹣跚者 Walker、狂暴疾行者 Runner、巨型暴君 Brute）
 */
class Zombie extends Entity {
    constructor(x, y, config = ZOMBIE_TYPES.WALKER) {
        super(x, y, 0, config.radius || 0.38);
        this.config = config;
        this.type = config.type;
        this.maxHealth = config.health;
        this.health = config.health;
        this.speed = config.speed;
        this.attackDamage = config.attackDamage;
        this.attackCooldown = config.attackCooldown;
        this.attackRange = config.attackRange;

        // 狀態機: 'idle' | 'chase' | 'attack' | 'hurt' | 'dead'
        this.state = 'idle';
        this.attackTimer = 0;
        this.hurtTimer = 0;
        this.kbVx = 0;
        this.kbVy = 0;

        // 隨機遊蕩計時
        this.wanderTimer = Math.random() * 3;
        this.wanderDir = { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2 };
    }

    /**
     * 喪屍 AI 行為推進
     * @param {number} dt 
     * @param {object} player 
     * @param {object} cityMap 
     * @param {Array} barricades 
     * @param {boolean} isHordeMode 是否處於屍潮狂暴模式
     * @param {object|null} timeSystem 日夜時鐘系統
     */
    update(dt, player, cityMap, barricades, isHordeMode = false, timeSystem = null, canTargetPlayer = true) {
        if (!this.isActive) return;

        if (this.attackTimer > 0) this.attackTimer -= dt;

        // 受擊硬直與擊退減速
        if (this.hurtTimer > 0) {
            this.hurtTimer -= dt;
            this.tryMove(this.kbVx * dt, this.kbVy * dt, cityMap);
            this.kbVx *= 0.88;
            this.kbVy *= 0.88;
            return;
        }

        const distToPlayer = canTargetPlayer ? this.distanceTo(player) : Infinity;

        // 檢查前方是否有拒馬擋路
        let blockingBarricade = null;
        for (const b of barricades) {
            if (b.type === 'power_wire') continue;
            if ((b.floorLevel || 0) !== (this.floorLevel || 0)) continue;
            if ((this.floorLevel || 0) > 0 && cityMap.getBuildingAt(b.x, b.y)?.id !== cityMap.getBuildingAt(this.x, this.y)?.id) continue;
            if (b.isActive && this.distanceTo(b) < (this.attackRange + b.radius)) {
                blockingBarricade = b;
                break;
            }
        }

        // 若被防禦拒馬阻擋，優先攻擊破壞拒馬
        if (blockingBarricade) {
            this.state = 'attack';
            if (this.attackTimer <= 0) {
                this.attackTimer = this.attackCooldown;
                blockingBarricade.takeDamage(this.attackDamage);
            }
            return;
        }

        // 根據晝夜狀態調整移動速度與警戒索敵半徑
        let speedMult = 1.0;
        let aggroDist = this.type === 'runner' ? 14 : 9;

        if (timeSystem) {
            if (timeSystem.isDay() && !isHordeMode) {
                // 白天：遲緩怠速，索敵範圍極短 (安全搜刮物資)
                speedMult = DAY_NIGHT_CONFIG.DAY_ZOMBIE_SPEED_MULT;
                aggroDist = DAY_NIGHT_CONFIG.DAY_ZOMBIE_AGGRO_DIST;
            } else if (timeSystem.isNight() || isHordeMode) {
                // 黑夜或屍潮：全員甦醒狂暴化，移速大增且遠程索敵
                speedMult = DAY_NIGHT_CONFIG.NIGHT_ZOMBIE_SPEED_MULT;
                aggroDist = isHordeMode ? 999 : DAY_NIGHT_CONFIG.NIGHT_ZOMBIE_AGGRO_DIST;
            }
        }

        if (this.type === 'soldier') aggroDist = Math.max(aggroDist, 15);

        // 依據所在區域調整危險性（郊區與荒野殭屍威脅度大幅降低）
        if (this.type !== 'soldier' && cityMap && cityMap.getZone) {
            const zone = cityMap.getZone(this.x, this.y);
            if (zone === 'suburbs') {
                speedMult *= 0.82;
                aggroDist *= 0.75;
            } else if (zone === 'wilderness') {
                speedMult *= 0.65;
                aggroDist *= 0.55;
            }
        } else if (isHordeMode) {
            aggroDist = 999;
        }

        const currentSpeed = this.speed * speedMult;

        if (distToPlayer <= aggroDist) {
            this.state = 'chase';

            if (distToPlayer <= this.attackRange) {
                // 進入攻擊範圍撕咬主角
                this.state = 'attack';
                if (this.attackTimer <= 0) {
                    this.attackTimer = this.attackCooldown;
                    player.takeDamage(this.attackDamage);
                }
            } else {
                // 追趕推進
                const angle = this.angleTo(player);
                const vx = Math.cos(angle) * currentSpeed;
                const vy = Math.sin(angle) * currentSpeed;
                this.tryMove(vx * dt, vy * dt, cityMap);
            }
        } else {
            // 原地漫無目的緩慢晃蕩（白天晃蕩更遲緩平靜）
            this.state = 'idle';
            this.wanderTimer -= dt;
            if (this.wanderTimer <= 0) {
                this.wanderTimer = 3 + Math.random() * 4;
                this.wanderDir = { x: (Math.random() - 0.5) * 1.5, y: (Math.random() - 0.5) * 1.5 };
            }
            const wanderSpeed = currentSpeed * 0.22;
            this.tryMove(this.wanderDir.x * wanderSpeed * dt, this.wanderDir.y * wanderSpeed * dt, cityMap);
        }
    }

    /**
     * 嘗試移動並避開牆壁
     */
    tryMove(dx, dy, cityMap) {
        const nextX = this.x + dx;
        if (cityMap.isWalkable(nextX, this.y, this.radius)) {
            this.x = nextX;
        }
        const nextY = this.y + dy;
        if (cityMap.isWalkable(this.x, nextY, this.radius)) {
            this.y = nextY;
        }
    }

    /**
     * 承受傷害與擊退
     * @param {number} dmg 
     * @param {number} angle 
     * @param {number} knockback 
     * @returns {boolean} 是否被擊殺
     */
    takeDamage(dmg, angle = 0, knockback = 1.0) {
        this.health -= dmg;
        this.hurtTimer = 0.22;
        this.kbVx = Math.cos(angle) * knockback * 4.2;
        this.kbVy = Math.sin(angle) * knockback * 4.2;

        if (this.health <= 0) {
            this.health = 0;
            this.isActive = false;
            return true;
        }
        return false;
    }

    /**
     * 繪製 2.5D 喪屍外觀與受損血條
     * @param {CanvasRenderingContext2D} ctx 
     * @param {{x: number, y: number}} camera 
     * @param {boolean} isNight 是否為夜晚（觸發暗夜眼部發光）
     */
    render(ctx, camera, isNight = false) {
        const { x: sx, y: sy } = IsoEngine.worldToScreen(this.x, this.y, this.z, camera);
        if (!IsoEngine.isVisible(sx, sy, 60, ctx.canvas.width, ctx.canvas.height)) {
            return;
        }

        ctx.save();

        // 地面陰影
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.beginPath();
        const shadowSize = this.type === 'brute' ? 18 : (this.type === 'soldier' ? 13 : 11);
        ctx.ellipse(sx, sy + 2, shadowSize, shadowSize / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // 喪屍身體
        const isHurt = this.hurtTimer > 0;
        let skinColor = this.config.color;
        if (isHurt) skinColor = '#ffffff'; // 受傷白閃效果

        if (this.type === 'brute') {
            // 巨型暴君 (Tank)
            ctx.fillStyle = skinColor;
            ctx.beginPath();
            ctx.roundRect(sx - 14, sy - 38, 28, 26, 6);
            ctx.fill();

            // 碩大頭部
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(sx, sy - 44, 10, 0, Math.PI * 2);
            ctx.fill();

            // 雙目猩紅光點
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(sx - 5, sy - 46, 3, 3);
            ctx.fillRect(sx + 2, sy - 46, 3, 3);

        } else if (this.type === 'soldier') {
            ctx.fillStyle = skinColor;
            ctx.beginPath(); ctx.roundRect(sx - 10, sy - 28, 20, 19, 4); ctx.fill();
            ctx.fillStyle = '#292524';
            ctx.beginPath(); ctx.arc(sx, sy - 33, 7, Math.PI, Math.PI * 2); ctx.fill();
            ctx.fillRect(sx - 7, sy - 33, 14, 3);
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(sx - 2, sy - 32, 4, 2);
            ctx.fillStyle = '#991b1b'; ctx.fillRect(sx - 2, sy - 22, 4, 5);

        } else if (this.type === 'runner') {
            // 狂暴疾行者
            ctx.fillStyle = skinColor;
            ctx.beginPath();
            ctx.roundRect(sx - 7, sy - 26, 14, 17, 3);
            ctx.fill();

            // 撕裂血口頭部
            ctx.fillStyle = '#991b1b';
            ctx.beginPath();
            ctx.arc(sx, sy - 32, 6, 0, Math.PI * 2);
            ctx.fill();

        } else {
            // 普通蹣跚者
            ctx.fillStyle = skinColor;
            ctx.beginPath();
            ctx.roundRect(sx - 8, sy - 25, 16, 16, 3);
            ctx.fill();

            // 腐爛頭顱
            ctx.fillStyle = '#365314';
            ctx.beginPath();
            ctx.arc(sx, sy - 30, 6.5, 0, Math.PI * 2);
            ctx.fill();
        }

        // 黑夜或陰暗中：眼部散發令人毛骨悚然的微光
        if (isNight) {
            let eyeColor = '#facc15';
            if (this.type === 'runner') eyeColor = '#f97316';
            if (this.type === 'brute' || this.type === 'soldier') eyeColor = '#ef4444';

            ctx.fillStyle = eyeColor;
            ctx.shadowColor = eyeColor;
            ctx.shadowBlur = 6;
            const headY = this.type === 'brute' ? sy - 44 : (this.type === 'runner' ? sy - 32 : (this.type === 'soldier' ? sy - 33 : sy - 30));
            ctx.beginPath();
            ctx.arc(sx - 2.5, headY - 1, 1.8, 0, Math.PI * 2);
            ctx.arc(sx + 2.5, headY - 1, 1.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        // 血條（受損時顯示）
        if (this.health < this.maxHealth) {
            const barW = this.type === 'brute' ? 36 : (this.type === 'soldier' ? 30 : 24);
            const barH = 3;
            const ratio = this.health / this.maxHealth;
            ctx.fillStyle = '#1e293b';
            const barY = this.type === 'brute' ? 58 : (this.type === 'soldier' ? 48 : 42);
            ctx.fillRect(sx - barW / 2, sy - barY, barW, barH);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(sx - barW / 2, sy - barY, barW * ratio, barH);
        }

        ctx.restore();
    }
}


// --- File: js\entities\ZombieManager.js ---
/**
 * js/entities/ZombieManager.js
 * 喪屍生態集群、子彈碰撞受擊、近戰扇形判定與「突發屍潮圍攻警報」事件
 */
class ZombieManager {
    constructor() {
        this.zombies = [];
        this.hordeWave = 1;
        this.hordeTimer = HORDE_CONFIG.INTERVAL_SEC;
        this.isHordeWarning = false;
        this.isHordeActive = false;
        this.hordeDurationTimer = 0;
        this.hasNightHordeTriggered = false;

        this.initNaturalSpawns();
    }

    /**
     * 重設喪屍集群與屍潮計時器
     */
    reset() {
        this.zombies = [];
        this.hordeWave = 1;
        this.hordeTimer = HORDE_CONFIG.INTERVAL_SEC;
        this.isHordeWarning = false;
        this.isHordeActive = false;
        this.hordeDurationTimer = 0;
        this.hasNightHordeTriggered = false;
        this.initNaturalSpawns();
    }

    /**
     * 初始自然分佈生成街道喪屍（白天初始僅生成少數怠速喪屍，讓玩家安全探索）
     */
    initNaturalSpawns() {
        for (let i = 0; i < DAY_NIGHT_CONFIG.DAY_MAX_NATURAL_ZOMBIES; i++) {
            this.spawnRandomZombie(false);
        }
        for (const [x, y] of [[14, 356], [76, 369], [14, 384], [76, 398], [43, 373], [83, 373]]) {
            this.zombies.push(new Zombie(x, y, ZOMBIE_TYPES.SOLDIER));
        }
    }

    /**
     * 隨機生成一隻喪屍（支援普通行屍、疾行者與稀有暴君）
     * @param {boolean} edgeOnly 是否強制從地圖邊緣湧入（屍潮用）
     */
    spawnRandomZombie(edgeOnly = false) {
        let x, y;

        if (edgeOnly) {
            // 從 8 大出城道路路口端湧入
            const spawnPoints = [
                { x: 127 + (Math.random() - 0.5) * 2, y: 223 },
                { x: 153 + (Math.random() - 0.5) * 2, y: 223 },
                { x: 127 + (Math.random() - 0.5) * 2, y: 297 },
                { x: 153 + (Math.random() - 0.5) * 2, y: 297 },
                { x: 103, y: 247 + (Math.random() - 0.5) * 2 },
                { x: 103, y: 273 + (Math.random() - 0.5) * 2 },
                { x: 177, y: 247 + (Math.random() - 0.5) * 2 },
                { x: 177, y: 273 + (Math.random() - 0.5) * 2 }
            ];
            const pt = spawnPoints[Math.floor(Math.random() * spawnPoints.length)];
            x = pt.x;
            y = pt.y;
        } else {
            // 在 80x80 廣大城區與街道隨機生成
            x = 106 + Math.random() * 68;
            y = 226 + Math.random() * 68;
        }

        const inStarterRoom = (sx, sy) => sx >= STARTER_APARTMENT.spawn.x - 1.5 &&
            sx <= STARTER_APARTMENT.spawn.x + 2.5 && sy >= STARTER_APARTMENT.spawn.y - 1.5 &&
            sy <= STARTER_APARTMENT.spawn.y + 2.5;
        for (let attempt = 0; !edgeOnly && inStarterRoom(x, y) && attempt < 24; attempt++) {
            x = 106 + Math.random() * 68;
            y = 226 + Math.random() * 68;
        }
        if (inStarterRoom(x, y)) return;

        // 類型權重：70% Walker, 24% Runner, 6% Brute
        const rand = Math.random();
        let typeConfig = ZOMBIE_TYPES.WALKER;
        if (rand > 0.94) {
            typeConfig = ZOMBIE_TYPES.BRUTE;
        } else if (rand > 0.70) {
            typeConfig = ZOMBIE_TYPES.RUNNER;
        }

        this.zombies.push(new Zombie(x, y, typeConfig));
    }

    /**
     * 觸發突發屍潮圍攻事件
     * @param {object} player 
     */
    triggerHordeEvent() {
        this.isHordeActive = true;
        this.isHordeWarning = false;
        this.hordeDurationTimer = 28; // 狂暴持續時間

        const count = HORDE_CONFIG.BASE_HORDE_SIZE + (this.hordeWave - 1) * HORDE_CONFIG.HORDE_GROWTH_PER_WAVE;
        for (let i = 0; i < count; i++) {
            this.spawnRandomZombie(true);
        }

        this.hordeWave++;
        this.hordeTimer = HORDE_CONFIG.INTERVAL_SEC;
    }

    /**
     * 喪屍集群更新、子彈碰撞與近戰揮砍判定
     * @param {number} dt 
     * @param {object} player 
     * @param {object} cityMap 
     * @param {Array} bullets 
    /**
     * 喪屍集群更新、子彈碰撞與近戰揮砍判定
     * @param {number} dt 
     * @param {object} player 
     * @param {object} cityMap 
     * @param {Array} bullets 
     * @param {Array} barricades 
     * @param {object} particles 
     * @param {object|null} timeSystem 日夜時鐘系統
     * @returns {{killed: number, score: number, hordeAlert: string|null}}
     */
    update(dt, player, cityMap, bullets, barricades, particles, timeSystem = null, sound = null) {
        let hordeAlert = null;
        const sharesFloor = zombie => {
            const playerFloor = player.floorLevel || 0;
            if ((zombie.floorLevel || 0) !== playerFloor) return false;
            if (playerFloor === 0) return true;
            const playerBuilding = cityMap.getBuildingAt(player.x, player.y);
            const zombieBuilding = cityMap.getBuildingAt(zombie.x, zombie.y);
            return !!playerBuilding && zombieBuilding?.id === playerBuilding.id && (!zombie.buildingId || zombie.buildingId === playerBuilding.id);
        };

        // 1. 晝夜分明之屍潮與數量調控（白天低活躍探索、夜晚狂暴夜襲）
        if (timeSystem) {
            const isNight = timeSystem.isNight();
            const isDay = timeSystem.isDay();
            const isDusk = timeSystem.isDusk();

            if (isNight) {
                // 夜間：若尚未觸發當夜屍潮突襲，立刻觸發夜襲圍攻！
                if (!this.hasNightHordeTriggered) {
                    this.hasNightHordeTriggered = true;
                    this.triggerHordeEvent();
                    hordeAlert = 'HORDE_TRIGGER';
                }

                // 常態夜間維持高威脅數量
                if (!this.isHordeActive && this.zombies.length < DAY_NIGHT_CONFIG.NIGHT_MAX_NATURAL_ZOMBIES) {
                    this.spawnRandomZombie(true);
                }
            } else if (isDusk) {
                // 黃昏：為入夜屍潮做準備
                this.hasNightHordeTriggered = false;
            } else if (isDay) {
                // 白天：重置夜襲標記，維持低密度 (最多 7 隻)，屍潮自動平息
                this.hasNightHordeTriggered = false;
                this.isHordeActive = false;
                this.isHordeWarning = false;

                // 若白天喪屍少於上限，僅在遠處少量補充
                if (this.zombies.length < DAY_NIGHT_CONFIG.DAY_MAX_NATURAL_ZOMBIES) {
                    this.spawnRandomZombie(false);
                }
            }

            if (this.isHordeActive) {
                this.hordeDurationTimer -= dt;
                if (this.hordeDurationTimer <= 0) {
                    this.isHordeActive = false;
                }
            }
        } else {
            // 原週期計時器備援
            this.hordeTimer -= dt;
            if (this.hordeTimer <= HORDE_CONFIG.WARNING_SEC && !this.isHordeWarning && !this.isHordeActive) {
                this.isHordeWarning = true;
                hordeAlert = 'WARNING';
            }

            if (this.hordeTimer <= 0 && !this.isHordeActive) {
                this.triggerHordeEvent();
                hordeAlert = 'HORDE_TRIGGER';
            }

            if (this.isHordeActive) {
                this.hordeDurationTimer -= dt;
                if (this.hordeDurationTimer <= 0) {
                    this.isHordeActive = false;
                }
            }

            if (!this.isHordeActive && this.zombies.length < 14) {
                this.spawnRandomZombie(true);
            }
        }

        let totalKilled = 0;
        let gainedScore = 0;

        // 3. 處理近戰揮砍判定 (若主角剛揮動近戰武器)
        if (player.meleeSwingTriggered) {
            const swing = player.meleeSwingTriggered;
            player.meleeSwingTriggered = null;

            for (const z of this.zombies) {
                if (!z.isActive || !sharesFloor(z)) continue;
                const dist = player.distanceTo(z);
                if (dist <= swing.range) {
                    const angleToZ = player.angleTo(z);
                    let diffAngle = Math.abs(angleToZ - swing.angle);
                    while (diffAngle > Math.PI) diffAngle = Math.abs(diffAngle - Math.PI * 2);

                    if (diffAngle < 1.1) { // 扇形打擊面
                        particles.addBlood(z.x, z.y, swing.angle, 10);
                        particles.addFloatingText(z.x, z.y, `-${swing.damage}`, '#fecaca');
                        sound?.play('damage');
                        const isDead = z.takeDamage(swing.damage, swing.angle, swing.knockback);
                        if (isDead) {
                            totalKilled++;
                            gainedScore += z.config.score;
                        }
                    }
                }
            }
        }

        // 4. 子彈與喪屍精確圓形碰撞
        for (const bullet of bullets) {
            if (!bullet.isActive) continue;

            for (const z of this.zombies) {
                if (!z.isActive || !sharesFloor(z) || (bullet.floorLevel || 0) !== (z.floorLevel || 0) ||
                    ((bullet.floorLevel || 0) > 0 && bullet.buildingId && cityMap.getBuildingAt(z.x, z.y)?.id !== bullet.buildingId)) continue;

                const hitDist = bullet.distanceTo(z);
                if (hitDist <= (z.radius + bullet.radius)) {
                    bullet.isActive = false;
                    const hitAngle = Math.atan2(bullet.vy, bullet.vx);
                    particles.addBlood(z.x, z.y, hitAngle, 8);
                    particles.addFloatingText(z.x, z.y, `-${bullet.damage}`, '#fecaca');
                    sound?.play('damage');

                    const isDead = z.takeDamage(bullet.damage, hitAngle, 1.2);
                    if (isDead) {
                        totalKilled++;
                        gainedScore += z.config.score;
                    }
                    break;
                }
            }
        }

        // 5. 更新每隻喪屍 AI
        for (let i = this.zombies.length - 1; i >= 0; i--) {
            const z = this.zombies[i];
            if (!z.isActive) {
                this.zombies.splice(i, 1);
                continue;
            }
            z.update(dt, player, cityMap, barricades, this.isHordeActive, timeSystem, sharesFloor(z));
        }

        return {
            killed: totalKilled,
            score: gainedScore,
            hordeAlert
        };
    }
}


// --- File: js\systems\InventorySystem.js ---
/**
 * js/systems/InventorySystem.js
 * 玩家背包物品管理、堆疊限制、消耗品使用與快捷欄裝備綁定
 */

const getInitiallyAvailableRecipes = () => new Set(CRAFTING_RECIPES.map(recipe => recipe.id));
class InventorySystem {
    constructor() {
        this.maxSlots = 36;
        this.hotbarSlots = 9;
        this.maxBagSlots = this.maxSlots - this.hotbarSlots;
        this.items = Array(this.maxBagSlots).fill(null);
        this.discoveredItems = new Set();
        this.researchedRecipes = getInitiallyAvailableRecipes();
        this.researchedMaterials = new Set();
        this.preferredHotbarIndex = null;

        // 玩家從空手狀態開始，在公寓套房拾取求生物資。
        this.hotbar = Array(this.hotbarSlots).fill(null);
    }

    /**
     * 重設背包為全新開局狀態
     */
    reset() {
        this.items = Array(this.maxBagSlots).fill(null);
        this.discoveredItems = new Set();
        this.researchedRecipes = getInitiallyAvailableRecipes();
        this.researchedMaterials = new Set();
        this.preferredHotbarIndex = null;
        this.hotbar = Array(this.hotbarSlots).fill(null);
    }

    /**
     * 拾取獲得物品並自動堆疊
     * @param {object} itemDef 
     * @param {number} count 
     * @returns {boolean}
     */
    addItem(itemDef, count) {
        if (!itemDef || count <= 0) return false;
        if (!this.canAddItem(itemDef, count)) return false;
        this.preferredHotbarIndex = null;
        this.discoveredItems.add(itemDef.id);

        if (itemDef.category === 'weapon') {
            for (let i = 0; i < count; i++) {
                const slot = { type: 'weapon', id: itemDef.id, weaponDef: itemDef.weaponDef, itemDef,
                    loadedAmmo: itemDef.weaponDef?.type === 'ranged' ? 0 : undefined };
                const hotbarIndex = this.hotbar.findIndex(entry => !entry);
                if (hotbarIndex >= 0) {
                    this.hotbar[hotbarIndex] = slot;
                    this.preferredHotbarIndex = hotbarIndex;
                    continue;
                }
                const bagIndex = this.items.findIndex(entry => !entry);
                if (bagIndex < 0) return false;
                this.items[bagIndex] = slot;
            }
            return true;
        }

        // 1. 若該物品已存在於快捷欄中，優先疊加快捷欄
        for (const slot of this.hotbar) {
            if (slot && slot.type === 'item' && slot.id === itemDef.id) {
                const space = itemDef.maxStack - slot.count;
                if (space > 0) {
                    const toAdd = Math.min(space, count);
                    slot.count += toAdd;
                    count -= toAdd;
                    if (['seed', 'deployable'].includes(itemDef.category)) this.preferredHotbarIndex = this.hotbar.indexOf(slot);
                    if (count <= 0) return true;
                }
            }
        }

        // 種子與可部署物優先進快捷欄，取得後可直接選取並使用。
        if (count > 0 && ['seed', 'deployable'].includes(itemDef.category)) {
            for (let i = 0; i < this.hotbar.length; i++) {
                if (this.hotbar[i]) continue;
                const toAdd = Math.min(itemDef.maxStack, count);
                this.hotbar[i] = { type: 'item', id: itemDef.id, count: toAdd, itemDef };
                this.preferredHotbarIndex = i;
                count -= toAdd;
                if (count <= 0) return true;
            }
        }

        // 2. 尋找背包中未堆滿的同類物品槽
        for (const slot of this.items) {
            if (slot && slot.id === itemDef.id) {
                const space = itemDef.maxStack - slot.count;
                if (space > 0) {
                    const toAdd = Math.min(space, count);
                    slot.count += toAdd;
                    count -= toAdd;
                    if (count <= 0) return true;
                }
            }
        }

        // 3. 若仍有剩餘，尋找快捷欄空格
        if (count > 0) {
            for (let i = 0; i < this.hotbar.length; i++) {
                if (!this.hotbar[i]) {
                    const toAdd = Math.min(itemDef.maxStack, count);
                    this.hotbar[i] = { type: 'item', id: itemDef.id, count: toAdd, itemDef };
                    count -= toAdd;
                    if (count <= 0) return true;
                }
            }
        }

        // 4. 若仍有剩餘，加入背包新槽位
        for (let i = 0; count > 0 && i < this.items.length; i++) {
            if (!this.items[i]) {
                const toAdd = Math.min(itemDef.maxStack, count);
                this.items[i] = { id: itemDef.id, count: toAdd, itemDef };
                count -= toAdd;
            }
        }

        return count <= 0;
    }

    canAddItem(itemDef, count = 1) {
        if (!itemDef || count <= 0) return false;
        let space = 0;
        for (const slot of this.hotbar) {
            if (slot?.type === 'item' && slot.id === itemDef.id) space += Math.max(0, itemDef.maxStack - slot.count);
            else if (!slot) space += itemDef.maxStack;
        }
        for (const slot of this.items) {
            if (slot?.id === itemDef.id) space += Math.max(0, itemDef.maxStack - slot.count);
        }
        space += this.items.filter(slot => !slot).length * itemDef.maxStack;
        return space >= count;
    }

    canAddItems(entries) {
        const slots = [...this.hotbar, ...this.items].map(slot => slot ? { id: slot.id, count: slot.count || 1 } : null);
        for (const { itemDef, count } of entries) {
            if (!itemDef || count <= 0) return false;
            let remaining = count;
            for (const slot of slots) {
                if (slot?.id !== itemDef.id) continue;
                const added = Math.min(remaining, itemDef.maxStack - slot.count);
                slot.count += added;
                remaining -= added;
                if (remaining <= 0) break;
            }
            for (let i = 0; remaining > 0 && i < slots.length; i++) {
                if (slots[i]) continue;
                const added = Math.min(remaining, itemDef.maxStack);
                slots[i] = { id: itemDef.id, count: added };
                remaining -= added;
            }
            if (remaining > 0) return false;
        }
        return true;
    }

    getSlot(index) {
        return index < this.hotbarSlots ? this.hotbar[index] : this.items[index - this.hotbarSlots];
    }

    setSlot(index, slot) {
        if (index < this.hotbarSlots) {
            const normalized = slot ? { ...slot } : null;
            if (normalized && !normalized.type) {
                if (normalized.weaponDef) normalized.type = 'weapon';
                else if (normalized.itemDef) normalized.type = 'item';
            }
            if (normalized?.type === 'weapon' && normalized.weaponDef?.type === 'ranged') {
                normalized.loadedAmmo = Math.max(0, Number(normalized.loadedAmmo) || 0);
            }
            this.hotbar[index] = normalized;
        } else {
            this.items[index - this.hotbarSlots] = slot ? { ...slot } : null;
        }
    }

    moveSlot(fromIndex, toIndex) {
        if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || toIndex >= this.maxSlots) return false;
        const from = this.getSlot(fromIndex);
        const to = this.getSlot(toIndex);
        this.setSlot(fromIndex, to || null);
        this.setSlot(toIndex, from || null);
        return true;
    }

    removeFromSlot(index, count = 1) {
        const slot = this.getSlot(index);
        if (!slot || slot.type !== 'item' || !Number.isInteger(count) || count <= 0 || slot.count < count) return false;
        if (slot.count === count) this.setSlot(index, null);
        else slot.count -= count;
        return true;
    }

    hasDiscoveredMaterials(recipe) {
        return !!recipe && this.researchedRecipes.has(recipe.id);
    }

    researchMaterial(itemId) {
        if (!itemId) return [];
        this.researchedMaterials.add(itemId);
        const newlyUnlocked = CRAFTING_RECIPES.filter(recipe =>
            !this.researchedRecipes.has(recipe.id) && recipe.materials.some(material => material.itemId === itemId)
        );
        for (const recipe of newlyUnlocked) this.researchedRecipes.add(recipe.id);
        return newlyUnlocked;
    }

    /**
     * 扣除指定 ID 的物品數量
     * @param {string} itemId 
     * @param {number} count 
     * @returns {boolean}
     */
    removeItem(itemId, count, preferredHotbarIndex = null) {
        if (preferredHotbarIndex !== null) {
            const selected = this.hotbar[preferredHotbarIndex];
            if (selected?.type === 'item' && selected.id === itemId) {
                if (selected.count > count) {
                    selected.count -= count;
                    return true;
                }
                count -= selected.count;
                this.hotbar[preferredHotbarIndex] = null;
                if (count <= 0) return true;
            }
        }

        // 先從背包扣
        for (let i = this.items.length - 1; i >= 0; i--) {
            if (this.items[i]?.id === itemId) {
                if (this.items[i].count > count) {
                    this.items[i].count -= count;
                    return true;
                } else {
                    count -= this.items[i].count;
                    this.items[i] = null;
                    if (count <= 0) return true;
                }
            }
        }

        // 不足則從快捷欄扣
        for (let i = 0; i < this.hotbar.length; i++) {
            const slot = this.hotbar[i];
            if (slot && slot.type === 'item' && slot.id === itemId) {
                if (slot.count > count) {
                    slot.count -= count;
                    return true;
                } else {
                    count -= slot.count;
                    this.hotbar[i] = null;
                    if (count <= 0) return true;
                }
            }
        }

        return count <= 0;
    }

    /**
     * 統計當前持有的特定物品總數量
     * @param {string} itemId 
     * @returns {number}
     */
    getItemCount(itemId) {
        let total = 0;
        for (const slot of this.hotbar) {
            if (slot && slot.type === 'item' && slot.id === itemId) {
                total += slot.count;
            }
        }
        for (const slot of this.items) {
            if (slot?.id === itemId) {
                total += slot.count;
            }
        }
        return total;
    }

    hasTool(toolId) {
        return this.getItemCount(toolId) > 0;
    }

    /**
     * 使用指定快捷欄位的消耗品（補充飽食、水分、生命）
     * @param {number} hotbarIndex 
     * @param {object} player 
     * @returns {string|null} 使用結果提示字串
     */
    useHotbarItem(hotbarIndex, player) {
        const slot = this.hotbar[hotbarIndex];
        if (!slot || slot.type !== 'item') return null;

        const item = slot.itemDef;
        let consumed = false;
        let msg = '';

        if (item.category === 'food' && player.hunger < 100) {
            player.hunger = Math.min(100, player.hunger + item.healHunger);
            player.health = Math.min(100, player.health + (item.healHealth || 0));
            consumed = true;
            msg = `食用 ${item.name}：飽食度 +${item.healHunger}`;
        } else if (item.category === 'drink' && (player.thirst < 100 || player.stamina < 100)) {
            player.thirst = Math.min(100, player.thirst + item.healThirst);
            if (item.healStamina) player.stamina = Math.min(100, player.stamina + item.healStamina);
            consumed = true;
            msg = `飲用 ${item.name}：水分 +${item.healThirst}`;
        } else if (item.category === 'medical' && player.health < 100) {
            player.health = Math.min(100, player.health + item.healHealth);
            consumed = true;
            msg = `使用 ${item.name}：生命值 +${item.healHealth}`;
        }

        if (consumed) {
            slot.count--;
            if (slot.count <= 0) {
                this.hotbar[hotbarIndex] = null;
            }
            return msg;
        }

        return null;
    }

    /**
     * 檢查是否具備建造防禦拒馬的建材（需 2 塊木板）
     * @returns {boolean}
     */
    canBuildBarricade() {
        return this.getItemCount('wood_plank') >= 2;
    }

    /**
     * 扣除建造拒馬建材
     */
    consumeBarricadeMaterials() {
        this.removeItem('wood_plank', 2);
    }
}


// --- File: js\systems\ParticleSystem.js ---
/**
 * js/systems/ParticleSystem.js
 * 血液噴濺、地面血跡存留、槍口火焰、近戰揮砍刀光與浮動文字效果
 */
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.bloodStains = [];   // 地面殘留血跡 (最多保留 60 處避免效能損耗)
        this.floatingTexts = [];
    }

    reset() {
        this.particles = [];
        this.bloodStains = [];
        this.floatingTexts = [];
    }

    /**
     * 新增受擊鮮血噴濺
     */
    addBlood(x, y, angle, count = 8) {
        // 地面血跡
        if (this.bloodStains.length > 60) this.bloodStains.shift();
        this.bloodStains.push({
            x: x + (Math.random() - 0.5) * 0.4,
            y: y + (Math.random() - 0.5) * 0.4,
            size: 3 + Math.random() * 4,
            alpha: 0.65
        });

        // 噴濺飛沫粒子
        for (let i = 0; i < count; i++) {
            const spread = angle + (Math.random() - 0.5) * 1.2;
            const spd = 2 + Math.random() * 5;
            this.particles.push({
                x, y, z: 0.4,
                vx: Math.cos(spread) * spd,
                vy: Math.sin(spread) * spd,
                vz: (Math.random() - 0.2) * 2,
                color: '#dc2626',
                size: 2.5,
                life: 0.35,
                maxLife: 0.35
            });
        }
    }

    /**
     * 槍口開火火焰
     */
    addMuzzleFlash(x, y) {
        for (let i = 0; i < 4; i++) {
            this.particles.push({
                x: x + (Math.random() - 0.5) * 0.2,
                y: y + (Math.random() - 0.5) * 0.2,
                z: 0.35,
                vx: (Math.random() - 0.5) * 1.5,
                vy: (Math.random() - 0.5) * 1.5,
                vz: 0,
                color: '#fef08a',
                size: 3.5,
                life: 0.08,
                maxLife: 0.08
            });
        }
    }

    /**
     * 近戰揮砍弧光
     */
    addSlash(x, y, angle) {
        for (let i = 0; i < 5; i++) {
            const a = angle + (i - 2) * 0.2;
            this.particles.push({
                x: x + Math.cos(a) * 0.3,
                y: y + Math.sin(a) * 0.3,
                z: 0.35,
                vx: Math.cos(a) * 2,
                vy: Math.sin(a) * 2,
                vz: 0,
                color: '#38bdf8',
                size: 2,
                life: 0.14,
                maxLife: 0.14
            });
        }
    }

    /**
     * 新增拾取或傷害浮動文字
     */
    addFloatingText(x, y, text, color = '#38bdf8') {
        this.floatingTexts.push({
            x, y, z: 0.8,
            text,
            color,
            life: 1.2,
            maxLife: 1.2
        });
    }

    /**
     * 粒子物理推進
     * @param {number} dt 
     */
    update(dt) {
        // 空中粒子
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.z += p.vz * dt;
            p.life -= dt;
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }

        // 浮動文字
        for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
            const t = this.floatingTexts[i];
            t.z += 0.4 * dt;
            t.life -= dt;
            if (t.life <= 0) {
                this.floatingTexts.splice(i, 1);
            }
        }
    }

    /**
     * 繪製地面血跡 (在地形之上、實體之下繪製)
     */
    renderGround(ctx, camera) {
        ctx.save();
        for (const s of this.bloodStains) {
            const { x: sx, y: sy } = IsoEngine.worldToScreen(s.x, s.y, 0, camera);
            if (!IsoEngine.isVisible(sx, sy, 20, ctx.canvas.width, ctx.canvas.height)) continue;

            ctx.fillStyle = `rgba(153, 27, 27, ${s.alpha})`;
            ctx.beginPath();
            ctx.ellipse(sx, sy, s.size * 1.5, s.size * 0.8, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    /**
     * 繪製空中粒子與浮動文字 (在實體之上繪製)
     */
    renderAir(ctx, camera) {
        ctx.save();

        // 噴濺粒子
        for (const p of this.particles) {
            const { x: sx, y: sy } = IsoEngine.worldToScreen(p.x, p.y, p.z, camera);
            if (!IsoEngine.isVisible(sx, sy, 20, ctx.canvas.width, ctx.canvas.height)) continue;

            const alpha = p.life / p.maxLife;
            ctx.fillStyle = p.color;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(sx, sy, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1.0;

        // 浮動文字
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        for (const t of this.floatingTexts) {
            const { x: sx, y: sy } = IsoEngine.worldToScreen(t.x, t.y, t.z, camera);
            const alpha = t.life / t.maxLife;
            ctx.fillStyle = t.color;
            ctx.globalAlpha = alpha;
            ctx.fillText(t.text, sx, sy);
        }

        ctx.restore();
    }
}


// --- File: js\systems\TimeSystem.js ---
/**
 * js/systems/TimeSystem.js
 * 日夜循環時鐘系統、晝夜四階段狀態機與環境光影數值管理
 */
class TimeSystem {
    constructor() {
        this.reset();
    }

    reset() {
        this.currentDay = 1;
        this.currentHour = DAY_NIGHT_CONFIG.START_HOUR; // 預設從 08:00 開始
        this.dayLengthSec = DAY_NIGHT_CONFIG.DAY_LENGTH_SEC;
        this.hourSpeed = 24 / this.dayLengthSec; // 每秒推進的小時數

        this.hasWarnedDusk = false;
        this.hasWarnedNight = false;
        this.hasRewardedDawn = false;

        this.lastHour = this.currentHour;
    }

    /**
     * 更新時間推進與觸發晝夜事件
     * @param {number} dt 
     * @returns {{event: string|null, message: string|null, color: string|null, scoreBonus: number}}
     */
    update(dt) {
        let event = null;
        let message = null;
        let color = null;
        let scoreBonus = 0;

        this.lastHour = this.currentHour;
        this.currentHour += this.hourSpeed * dt;

        // 跨越 24 小時（新的一天）
        if (this.currentHour >= 24) {
            this.currentHour -= 24;
            this.currentDay++;
            this.hasWarnedDusk = false;
            this.hasWarnedNight = false;
            this.hasRewardedDawn = false;
        }

        // 1. 黎明破曉事件 (05:00) 結算度過黑夜獎勵
        if (this.currentHour >= DAY_NIGHT_CONFIG.DAWN_HOUR && this.currentHour < DAY_NIGHT_CONFIG.DAY_START_HOUR) {
            if (!this.hasRewardedDawn) {
                this.hasRewardedDawn = true;
                event = 'DAWN_REWARD';
                message = `🌄 黎明破曉！平安度過第 ${this.currentDay} 晚！生存評分 +${DAY_NIGHT_CONFIG.SURVIVE_NIGHT_BONUS_SCORE}`;
                color = '#fef08a';
                scoreBonus = DAY_NIGHT_CONFIG.SURVIVE_NIGHT_BONUS_SCORE;
            }
        }

        // 2. 黃昏警示事件 (18:00)
        if (this.currentHour >= DAY_NIGHT_CONFIG.DUSK_HOUR && this.currentHour < DAY_NIGHT_CONFIG.NIGHT_HOUR) {
            if (!this.hasWarnedDusk) {
                this.hasWarnedDusk = true;
                event = 'DUSK_WARNING';
                message = '🌅 黃昏已至！夜幕將於 20:00 降臨，請盡快搜刮並返回掩體！';
                color = '#f59e0b';
            }
        }

        // 3. 黑夜降臨事件 (20:00)
        if (this.currentHour >= DAY_NIGHT_CONFIG.NIGHT_HOUR || this.currentHour < DAY_NIGHT_CONFIG.DAWN_HOUR) {
            if (!this.hasWarnedNight) {
                this.hasWarnedNight = true;
                event = 'NIGHT_FALL';
                message = '🌙 夜幕降臨！殭屍全面甦醒狂暴化，堅守防線抵禦夜襲！';
                color = '#ef4444';
            }
        }

        return { event, message, color, scoreBonus };
    }

    /**
     * 是否為白天 (06:00 ~ 18:00)
     */
    isDay() {
        return this.currentHour >= DAY_NIGHT_CONFIG.DAY_START_HOUR && this.currentHour < DAY_NIGHT_CONFIG.DUSK_HOUR;
    }

    /**
     * 是否為黃昏 (18:00 ~ 20:00)
     */
    isDusk() {
        return this.currentHour >= DAY_NIGHT_CONFIG.DUSK_HOUR && this.currentHour < DAY_NIGHT_CONFIG.NIGHT_HOUR;
    }

    /**
     * 是否為黑夜 (20:00 ~ 05:00)
     */
    isNight() {
        return this.currentHour >= DAY_NIGHT_CONFIG.NIGHT_HOUR || this.currentHour < DAY_NIGHT_CONFIG.DAWN_HOUR;
    }

    /**
     * 是否為黎明 (05:00 ~ 06:00)
     */
    isDawn() {
        return this.currentHour >= DAY_NIGHT_CONFIG.DAWN_HOUR && this.currentHour < DAY_NIGHT_CONFIG.DAY_START_HOUR;
    }

    /**
     * 取得目前階段代表稱謂與圖標
     */
    getPeriodInfo() {
        if (this.isDay()) {
            return { name: '白天', icon: '☀️', statusText: '低威脅．安全搜刮物資', color: '#38bdf8' };
        }
        if (this.isDusk()) {
            return { name: '黃昏', icon: '🌅', statusText: '暮色降臨．速返掩體加固', color: '#f59e0b' };
        }
        if (this.isDawn()) {
            return { name: '黎明', icon: '🌄', statusText: '破曉朝陽．屍潮平息', color: '#34d399' };
        }
        return { name: '黑夜', icon: '🌙', statusText: '屍群狂暴．堅守防線至破曉', color: '#ef4444' };
    }

    /**
     * 取得格式化時間文字 (例如 "08:30", "14:05")
     */
    getFormattedTime() {
        const hour = Math.floor(this.currentHour);
        const minute = Math.floor((this.currentHour - hour) * 60);
        const hh = hour.toString().padStart(2, '0');
        const mm = minute.toString().padStart(2, '0');
        return `${hh}:${mm}`;
    }

    /**
     * 計算環境黑暗遮罩 Alpha 數值 (0.0 = 全白晝, 接近 1.0 = 漆黑深夜)
     */
    getDarknessAlpha() {
        const h = this.currentHour;
        const maxDark = 0.995;

        // 06:00 ~ 17:30：白天，全無暗黑遮罩
        if (h >= 6.0 && h < 17.5) {
            return 0.0;
        }

        // 17:30 ~ 20:30：黃昏轉入黑夜 (平滑漸暗 0.0 -> 0.995)
        if (h >= 17.5 && h < 20.5) {
            const t = (h - 17.5) / 3.0;
            return maxDark * t;
        }

        // 20:30 ~ 04:30：深夜，維持近乎全黑的環境
        if (h >= 20.5 || h < 4.5) {
            return maxDark;
        }

        // 04:30 ~ 06:00：黎明轉入白天 (平滑漸亮 0.995 -> 0.0)
        if (h >= 4.5 && h < 6.0) {
            const t = (h - 4.5) / 1.5;
            return maxDark * (1.0 - t);
        }

        return 0.0;
    }

    /**
     * 取得當前環境濾鏡色調（黃昏微暖紅、黎明冷青）
     */
    getAmbientTint() {
        if (this.isDusk()) {
            return 'rgba(217, 119, 6, 0.16)'; // 溫暖夕陽橘紅
        }
        if (this.isDawn()) {
            return 'rgba(56, 189, 248, 0.12)'; // 晨霧微藍
        }
        return null;
    }
}


// --- File: js\systems\SoundSystem.js ---
/** Lightweight synthesized SFX; no external files or network dependency. */
class SoundSystem {
    constructor(canvas) {
        this.context = null;
        this.master = null;
        this.lastPlayed = new Map();
        const unlock = () => {
            if (!this.context) {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextClass) return;
                this.context = new AudioContextClass();
                this.master = this.context.createGain();
                this.master.gain.value = 0.22;
                this.master.connect(this.context.destination);
            }
            if (this.context.state === 'suspended') this.context.resume().catch(() => {});
        };
        canvas?.addEventListener('pointerdown', unlock, { passive: true });
        window.addEventListener('keydown', unlock, { once: true });
    }

    play(kind = 'ui') {
        if (!this.context || !this.master || this.context.state !== 'running') return;
        const now = this.context.currentTime;
        const previous = this.lastPlayed.get(kind) || 0;
        if (now - previous < (kind === 'step' ? 0.16 : 0.045)) return;
        this.lastPlayed.set(kind, now);
        const profiles = {
            ui: [620, 0.045, 'sine', 0.07], pickup: [880, 0.09, 'sine', 0.11],
            melee: [118, 0.11, 'sawtooth', 0.12], gun: [72, 0.16, 'square', 0.18],
            search: [310, 0.075, 'triangle', 0.07], craft: [520, 0.19, 'triangle', 0.11],
            fire: [180, 0.22, 'sawtooth', 0.055], step: [95, 0.055, 'triangle', 0.035],
            reload: [410, 0.12, 'square', 0.07], damage: [64, 0.19, 'sawtooth', 0.14]
        };
        const [frequency, duration, wave, volume] = profiles[kind] || profiles.ui;
        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();
        oscillator.type = wave;
        oscillator.frequency.setValueAtTime(frequency, now);
        oscillator.frequency.exponentialRampToValueAtTime(Math.max(35, frequency * (kind === 'pickup' || kind === 'craft' ? 1.55 : 0.62)), now + duration);
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        oscillator.connect(gain); gain.connect(this.master);
        oscillator.start(now); oscillator.stop(now + duration + 0.01);
    }
}


// --- File: js\ui\Notification.js ---
/**
 * js/ui/Notification.js
 * 浮動獲得物資提示與警告通知隊列
 */
class NotificationSystem {
    constructor() {
        this.notifications = [];
    }

    reset() {
        this.notifications = [];
    }

    /**
     * 新增一則提示通知
     * @param {string} text 
     * @param {string} [color='#38bdf8'] 
     * @param {number} [duration=2.5] 
     */
    add(text, color = '#38bdf8', duration = 2.5) {
        // 最多同時顯示 4 則
        if (this.notifications.length >= 4) {
            this.notifications.shift();
        }
        this.notifications.push({
            text,
            color,
            life: duration,
            maxLife: duration
        });
    }

    /**
     * 更新通知壽命
     * @param {number} dt 
     */
    update(dt) {
        for (let i = this.notifications.length - 1; i >= 0; i--) {
            this.notifications[i].life -= dt;
            if (this.notifications[i].life <= 0) {
                this.notifications.splice(i, 1);
            }
        }
    }

    /**
     * 繪製提示通知
     * @param {CanvasRenderingContext2D} ctx 
     * @param {number} canvasW 
     * @param {number} canvasH 
     */
    render(ctx, canvasW, canvasH) {
        if (this.notifications.length === 0) return;

        ctx.save();
        const startY = canvasH - 120;
        const spacing = 26;

        for (let i = 0; i < this.notifications.length; i++) {
            const notif = this.notifications[i];
            const y = startY - (this.notifications.length - 1 - i) * spacing;
            const alpha = Math.min(1, notif.life / 0.4);

            ctx.globalAlpha = alpha;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
            ctx.strokeStyle = notif.color;
            ctx.lineWidth = 1;

            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            const textMetrics = ctx.measureText(notif.text);
            const boxW = textMetrics.width + 24;

            ctx.beginPath();
            ctx.roundRect((canvasW - boxW) / 2, y - 16, boxW, 22, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = notif.color;
            ctx.fillText(notif.text, canvasW / 2, y);
        }

        ctx.restore();
    }
}


// --- File: js\ui\ItemPixelArt.js ---
/** Hand drawn, ID-specific pixel silhouettes for the survival inventory. */
const SHAPE = {
    canned_food:'can',water_bottle:'bottle',soda:'soda',bandage:'bandage',medkit:'medkit',pistol_ammo:'ammo',shotgun_ammo:'shells',rifle_ammo:'ammo_box',
    wood_plank:'plank',corn:'corn',pumpkin:'pumpkin',fresh_water:'water',wheat:'wheat',corn_seeds:'seeds',pumpkin_seeds:'seeds',wheat_seeds:'seeds',
    workbench:'bench',metal_workbench:'metalbench',weapon_workbench:'gunbench',wild_berries:'berries',raw_fish:'fish',burnt_food:'burnt',charcoal:'charcoal',
    wood_gas:'gas',diesel_fuel:'fuel',diesel_engine:'engine',vehicle_engine:'engine2',tire:'tire',vehicle_battery:'purplebattery',vehicle_upgrade:'upgrade',
    vehicle_headlights:'headlight',vehicle_turret:'turret',vehicle_ram:'ram',scrap_metal:'scrap',coal:'coal',generator_parts:'gears',broken_welding_torch:'brokenwelder',
    fan_blades:'fan',stone:'stone',axe:'axe',pickaxe:'pickaxe',saw:'saw',crowbar:'crowbar',hoe:'hoe',wrench:'wrench',welding_torch:'welder',storage_box:'box',
    bed_roll:'bedroll',wind_generator:'windmill',power_wire:'wire',battery:'battery',survival_guide:'book',dry_weeds:'weeds',rope:'rope',fire_starter:'tinder',
    torch:'torch',flashlight:'flashlight',camp_lantern:'lantern',campfire:'campfire',iron_bucket:'bucket',gas_pipe:'pipe',flint:'flint',lighter:'lighter',
    fire_drill:'drill',dirty_water:'dirtybottle',copper_wire:'copper',rabbit_meat:'rabbitmeat',raw_game_meat:'rawmeat',cooked_game_meat:'cookedmeat',
    raw_lizard:'lizardmeat',cooked_lizard:'cookedlizard',cooked_rabbit:'cookedrabbit',cooked_fish:'cookedfish',generator_fan:'fan',waterwheel:'waterwheel',
    rabbit_trap:'trap',spear:'spear',bow:'bow',arrow:'arrow'
};
class ItemPixelArt {
    static draw(ctx, id) {
        const shape = SHAPE[id];
        if (!shape) return false;
        let hash = 0;
        for (const ch of id) hash = (hash * 33 + ch.charCodeAt(0)) >>> 0;
        const color = ['#d66b4e','#55a4a1','#d1ab48','#9b79bb','#66a56e','#cf7190','#9aa8aa'][hash % 7];
        const ink = '#1b242a', pale = '#e8e5d8';
        const box = (x,y,w,h,fill) => { ctx.fillStyle=fill;ctx.strokeStyle=ink;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x,y,w,h,2);ctx.fill();ctx.stroke(); };
        const cube = (top=color) => {
            ctx.fillStyle=top;ctx.strokeStyle=ink;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(11,-5);ctx.lineTo(0,1);ctx.lineTo(-11,-5);ctx.closePath();ctx.fill();ctx.stroke();
            ctx.fillStyle='#785039';ctx.beginPath();ctx.moveTo(-11,-5);ctx.lineTo(0,1);ctx.lineTo(0,10);ctx.lineTo(-11,4);ctx.closePath();ctx.fill();ctx.stroke();
            ctx.fillStyle='#46545a';ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(11,-5);ctx.lineTo(11,4);ctx.lineTo(0,10);ctx.closePath();ctx.fill();ctx.stroke();
        };
        ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
        if (shape==='can'||shape==='soda') { box(-7,-10,14,20,shape==='can'?'#a84c35':'#477e9b');ctx.fillStyle='#d8d6c7';ctx.fillRect(-5,-11,10,3);ctx.fillStyle=shape==='can'?'#f4d68b':'#d84c45';ctx.fillRect(-5,-4,10,6);ctx.fillStyle=ink;ctx.fillRect(-2,-10,4,1); }
        else if (shape==='bottle'||shape==='water'||shape==='dirtybottle') { ctx.fillStyle=shape==='dirtybottle'?'#8a6a3d':'#69aebc';ctx.strokeStyle=ink;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-5,-5);ctx.lineTo(-4,-9);ctx.lineTo(-2,-10);ctx.lineTo(-2,-14);ctx.lineTo(3,-14);ctx.lineTo(3,-10);ctx.lineTo(5,-7);ctx.lineTo(6,8);ctx.quadraticCurveTo(0,12,-6,8);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=shape==='dirtybottle'?'#bd8b43':'#b6e9ed';ctx.fillRect(-4,1,8,5);ctx.fillStyle=pale;ctx.fillRect(-3,-5,2,5);ctx.fillStyle=ink;ctx.fillRect(-3,-16,6,2); }
        else if (shape==='bandage'||shape==='rope'||shape==='wire'||shape==='copper') { ctx.strokeStyle=shape==='bandage'?'#e9ded0':shape==='copper'?'#db8440':shape==='wire'?'#d1b72f':'#bd915a';ctx.lineWidth=shape==='bandage'?6:4;ctx.beginPath();ctx.ellipse(0,0,8,10,.35,0,Math.PI*2);ctx.stroke();ctx.strokeStyle=pale;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(0,0,4,5,.35,0,Math.PI*2);ctx.stroke();if(shape==='bandage'){ctx.fillStyle='#bd3435';ctx.fillRect(-2,-2,4,4);} }
        else if (['box','medkit','ammo_box','upgrade','bench','metalbench','gunbench'].includes(shape)) { cube(shape==='medkit'?'#c9d0c7':shape==='box'?'#986039':shape.includes('bench')?'#a67847':color);if(shape==='medkit'){ctx.fillStyle='#c43137';ctx.fillRect(-2,-6,4,12);ctx.fillRect(-6,-2,12,4);}else if(shape==='ammo_box'){ctx.fillStyle='#e0ba4d';ctx.fillRect(-6,-5,12,3);ctx.fillRect(-6,1,12,3);}else{ctx.fillStyle='#e1b64e';ctx.fillRect(-1,-5,2,8);ctx.fillRect(-5,-2,10,2);}if(shape.includes('bench')){ctx.strokeStyle='#3a2920';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-7,3);ctx.lineTo(-7,10);ctx.moveTo(7,3);ctx.lineTo(7,10);ctx.stroke();if(shape==='gunbench'){ctx.strokeStyle='#c7352d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-6,-8);ctx.lineTo(5,-8);ctx.stroke();}} }
        else if (shape==='ammo'||shape==='shells'||shape==='arrow') { for(let i=0;i<(shape==='shells'?3:2);i++){const ox=(i-(shape==='shells'?1:0))*6;ctx.fillStyle=shape==='arrow'?'#a97c47':'#c79835';ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ox-2,7);ctx.lineTo(ox-2,-4);ctx.lineTo(ox,-10);ctx.lineTo(ox+2,-4);ctx.lineTo(ox+2,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=pale;ctx.fillRect(ox-2,5,4,2);} }
        else if (shape==='plank'||shape==='bedroll') {ctx.fillStyle=shape==='bedroll'?'#718ca0':'#98633a';ctx.strokeStyle=ink;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-11,-4);ctx.lineTo(0,-10);ctx.lineTo(11,-4);ctx.lineTo(0,2);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=shape==='bedroll'?'#a9bdc4':'#694328';ctx.beginPath();ctx.moveTo(-11,-4);ctx.lineTo(0,2);ctx.lineTo(0,9);ctx.lineTo(-11,3);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=shape==='bedroll'?'#d6d0b7':'#583823';ctx.beginPath();ctx.moveTo(0,2);ctx.lineTo(11,-4);ctx.lineTo(11,3);ctx.lineTo(0,9);ctx.closePath();ctx.fill();ctx.stroke();if(shape==='bedroll'){ctx.fillStyle='#bb655d';ctx.fillRect(-7,-5,13,4);} }
        else if (['corn','pumpkin','wheat','seeds','berries','weeds'].includes(shape)) { if(shape==='corn'){ctx.fillStyle='#e2b838';ctx.strokeStyle=ink;ctx.beginPath();ctx.ellipse(0,0,5,11,-.4,0,Math.PI*2);ctx.fill();ctx.stroke();for(let yy=-6;yy<7;yy+=3){ctx.fillStyle='#fff0a0';ctx.fillRect(-2,yy,3,1);}ctx.strokeStyle='#4d7c42';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-3,5);ctx.quadraticCurveTo(-10,1,-7,-5);ctx.stroke();}else if(shape==='pumpkin'){ctx.fillStyle='#e47730';ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,1,10,8,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#b94d25';ctx.beginPath();ctx.ellipse(-4,1,4,7,0,0,Math.PI*2);ctx.ellipse(4,1,4,7,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#47753c';ctx.fillRect(-1,-10,3,4);}else if(shape==='wheat'){ctx.strokeStyle='#a77b42';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,9);ctx.lineTo(0,-8);ctx.stroke();for(let i=0;i<6;i++){ctx.fillStyle=i%2?color:'#d6b95a';ctx.beginPath();ctx.ellipse(i%2?3:-3,-7+i*2,2,3,.5,0,Math.PI*2);ctx.fill();}}else if(shape==='seeds'){box(-8,-9,16,18,'#a56b3d');ctx.fillStyle='#e5cb95';ctx.fillRect(-6,-7,12,2);ctx.fillStyle=color;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(-4+i*3,1+(i%2)*4,1.5,2,0,0,Math.PI*2);ctx.fill();}}else if(shape==='berries'){ctx.strokeStyle='#437a3d';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(0,-9);ctx.moveTo(0,-5);ctx.lineTo(-6,-8);ctx.moveTo(0,-3);ctx.lineTo(6,-7);ctx.stroke();for(const [bx,by] of [[-6,-5],[1,-7],[6,-4],[-2,1],[4,2]]){ctx.fillStyle=color;ctx.beginPath();ctx.arc(bx,by,3,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#5c2532';ctx.stroke();}}else{ctx.strokeStyle='#4f7b3e';ctx.lineWidth=2;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*3,8);ctx.quadraticCurveTo(i*4,-1,i*3+(i%2?3:-3),-10);ctx.stroke();ctx.fillStyle=color;ctx.fillRect(i*3-1,-2,2,2);}} }
        else if (shape.includes('fish')||shape.includes('meat')||shape==='burnt') {const cooked=shape.startsWith('cooked');ctx.fillStyle=shape.includes('fish')?'#80a9a4':cooked?'#874a32':shape==='burnt'?'#352e2a':'#b96363';ctx.strokeStyle=ink;ctx.lineWidth=1.2;if(shape.includes('fish')){ctx.beginPath();ctx.ellipse(-1,0,9,5,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(7,0);ctx.lineTo(13,-5);ctx.lineTo(13,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=pale;ctx.beginPath();ctx.arc(-5,-1,1,0,Math.PI*2);ctx.fill();}else{ctx.beginPath();ctx.moveTo(-10,-2);ctx.quadraticCurveTo(-7,-9,1,-6);ctx.lineTo(10,-3);ctx.lineTo(7,4);ctx.quadraticCurveTo(-2,9,-8,4);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=pale;ctx.fillRect(-3,-3,4,2);ctx.strokeStyle=cooked?'#38251b':'#efb1a4';ctx.beginPath();ctx.moveTo(-6,1);ctx.lineTo(6,1);ctx.stroke();} }
        else if(shape==='tire'){ctx.fillStyle='#222a2e';ctx.strokeStyle=ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,0,9,12,.35,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#818b88';ctx.beginPath();ctx.ellipse(0,0,4,6,.35,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle='#596568';for(let i=-6;i<=6;i+=4){ctx.beginPath();ctx.moveTo(-5,i);ctx.lineTo(5,i+2);ctx.stroke();}}
        else if(['engine','engine2','battery','purplebattery','gears','turret','headlight','ram','fan','waterwheel','windmill'].includes(shape)){cube(shape.includes('battery')?'#4d8753':shape.includes('engine')?'#68777a':color);ctx.strokeStyle=shape==='headlight'?'#f8e7a0':'#d8dddc';ctx.lineWidth=2;if(shape==='gears'){ctx.beginPath();ctx.arc(0,-4,6,0,Math.PI*2);ctx.stroke();ctx.fillStyle=ink;ctx.beginPath();ctx.arc(0,-4,2,0,Math.PI*2);ctx.fill();}else if(['fan','waterwheel','windmill'].includes(shape)){ctx.beginPath();ctx.arc(0,-6,2,0,Math.PI*2);for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.moveTo(Math.cos(a)*2,-6+Math.sin(a)*2);ctx.lineTo(Math.cos(a)*9,-6+Math.sin(a)*9);}ctx.stroke();}else if(shape==='headlight'){ctx.fillStyle='#f8e7a0';ctx.beginPath();ctx.arc(0,-4,5,0,Math.PI*2);ctx.fill();ctx.stroke();}else if(shape==='turret'){ctx.beginPath();ctx.arc(0,-5,5,Math.PI,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(2,-8);ctx.lineTo(10,-11);ctx.stroke();}else if(shape==='ram'){ctx.fillStyle='#a8b0b1';ctx.beginPath();ctx.moveTo(-9,-4);ctx.lineTo(8,-7);ctx.lineTo(10,1);ctx.lineTo(-7,4);ctx.closePath();ctx.fill();ctx.stroke();}else{ctx.fillStyle=pale;ctx.fillRect(-4,-7,8,2);ctx.fillStyle=ink;ctx.fillRect(-5,0,3,3);ctx.fillRect(3,0,3,3);}}
        else if(['coal','charcoal','stone','scrap','flint'].includes(shape)){ctx.fillStyle=shape==='coal'||shape==='charcoal'?'#303a42':shape==='flint'?'#859394':shape==='scrap'?'#78848a':'#87949a';ctx.strokeStyle=ink;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-10,5);ctx.lineTo(-8,-3);ctx.lineTo(-2,-10);ctx.lineTo(5,-8);ctx.lineTo(10,-1);ctx.lineTo(7,7);ctx.lineTo(-2,10);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=color;ctx.fillRect(-5,-3,4,2);ctx.fillRect(2,2,4,2);if(shape==='scrap'){ctx.strokeStyle='#c4c9c9';ctx.beginPath();ctx.moveTo(-7,4);ctx.lineTo(6,-6);ctx.moveTo(-3,-7);ctx.lineTo(7,6);ctx.stroke();}}
        else if(['axe','pickaxe','saw','crowbar','hoe','wrench','brokenwelder','welder','torch','flashlight','lighter','drill','spear','bow'].includes(shape)){ctx.strokeStyle='#75492c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-7,9);ctx.lineTo(5,-7);ctx.stroke();if(shape==='bow'){ctx.strokeStyle='#a57642';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-7,-10);ctx.quadraticCurveTo(8,0,-7,10);ctx.stroke();ctx.strokeStyle=pale;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-7,-10);ctx.lineTo(-7,10);ctx.stroke();}else if(shape==='saw'){ctx.fillStyle='#a9b0ae';ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(-10,-8);ctx.lineTo(10,-8);ctx.lineTo(7,-3);ctx.lineTo(-10,-3);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle=ink;ctx.beginPath();for(let i=-8;i<7;i+=4){ctx.moveTo(i,-3);ctx.lineTo(i+2,0);}ctx.stroke();}else if(shape==='wrench'||shape==='crowbar'){ctx.strokeStyle=shape==='wrench'?'#aab3b3':'#a25836';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-7,8);ctx.lineTo(7,-8);ctx.lineTo(shape==='crowbar'?11:-1,shape==='crowbar'?-11:-4);ctx.stroke();}else{ctx.fillStyle=shape==='welder'||shape==='brokenwelder'?'#64747b':color;ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-8,-8);ctx.lineTo(8,-8);ctx.lineTo(5,-2);ctx.lineTo(-7,-2);ctx.closePath();ctx.fill();ctx.stroke();if(shape==='axe'){ctx.fillStyle='#c8d0cc';ctx.fillRect(2,-9,5,6);}if(shape==='pickaxe'){ctx.fillStyle='#b8c0bf';ctx.fillRect(-8,-9,16,3);}if(shape==='hoe'){ctx.fillStyle='#b6bfbb';ctx.fillRect(-7,-9,14,3);}if(shape==='welder'||shape==='brokenwelder'){ctx.fillStyle='#f47a29';ctx.fillRect(5,-11,3,4);}if(shape==='flashlight'){ctx.fillStyle='#d8ddda';ctx.fillRect(5,-7,5,5);}if(shape==='lighter'){ctx.fillStyle='#e7b747';ctx.fillRect(3,-12,5,5);}if(shape==='torch'){ctx.fillStyle='#f47a29';ctx.fillRect(3,-14,4,5);}}}
        else if(shape==='lantern'||shape==='campfire'||shape==='tinder'){if(shape==='lantern'){box(-7,-8,14,17,'#435158');ctx.strokeStyle='#aeb9b8';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-8,5,Math.PI,0);ctx.stroke();ctx.fillStyle='#f8c94c';ctx.fillRect(-4,-4,8,8);}else if(shape==='campfire'){ctx.strokeStyle='#70452c';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-9,5);ctx.lineTo(9,-1);ctx.moveTo(-8,-1);ctx.lineTo(7,6);ctx.stroke();ctx.fillStyle='#f0782a';ctx.beginPath();ctx.moveTo(0,2);ctx.quadraticCurveTo(-7,-5,0,-13);ctx.quadraticCurveTo(7,-5,0,2);ctx.fill();ctx.fillStyle='#ffd56d';ctx.fillRect(-1,-7,2,6);}else{ctx.strokeStyle='#7b5032';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-7,5);ctx.lineTo(6,-5);ctx.moveTo(-5,-4);ctx.lineTo(7,5);ctx.stroke();ctx.fillStyle='#e9873c';ctx.fillRect(-2,-8,5,4);}}
        else if(shape==='bucket'||shape==='pipe'){if(shape==='bucket'){ctx.fillStyle='#78858a';ctx.strokeStyle=ink;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-8,-7);ctx.lineTo(8,-7);ctx.lineTo(6,9);ctx.lineTo(-6,9);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='#c2c9c7';ctx.beginPath();ctx.arc(0,-7,8,Math.PI,Math.PI*2);ctx.stroke();ctx.fillStyle=color;ctx.fillRect(-5,-2,10,3);}else{ctx.strokeStyle='#95a2a5';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-10,5);ctx.lineTo(-3,5);ctx.lineTo(-3,-4);ctx.lineTo(6,-4);ctx.lineTo(6,-9);ctx.lineTo(11,-9);ctx.stroke();ctx.strokeStyle='#e2e8e0';ctx.lineWidth=1.5;ctx.stroke();}}
        else if(shape==='book'){ctx.fillStyle='#4b5844';ctx.strokeStyle=ink;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-10,-8);ctx.lineTo(-1,-10);ctx.lineTo(0,8);ctx.lineTo(-10,6);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#92794b';ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(1,-10);ctx.lineTo(10,-7);ctx.lineTo(10,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e1d1a1';ctx.fillRect(-7,-4,5,1);ctx.fillRect(3,-4,5,1);ctx.fillRect(3,0,5,1);}
        else if(shape==='trap'){ctx.strokeStyle='#85603a';ctx.lineWidth=2;ctx.strokeRect(-10,-8,20,16);ctx.beginPath();ctx.moveTo(-9,-7);ctx.lineTo(9,7);ctx.moveTo(9,-7);ctx.lineTo(-9,7);ctx.stroke();ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,3,0,Math.PI*2);ctx.fill();}
        else cube(color);
        ctx.restore();return true;
    }
}


// --- File: js\ui\ArtRenderer.js ---
/**
 * Original, resolution-independent survival item illustrations.
 * Drawn with Canvas so the game remains self-contained and works offline.
 */
class ArtRenderer {
    static renderItem(ctx, item, x, y, size = 32) {
        if (!item) return;
        const id = item.id || item.itemDef?.id || '';
        const def = item.itemDef || item;
        const tool = def.toolType || '';
        const weapon = item.type === 'weapon';
        const s = size / 32;
        ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
        ctx.shadowColor = 'rgba(0,0,0,.48)'; ctx.shadowBlur = 3;
        ctx.fillStyle = 'rgba(15,23,42,.48)'; ctx.beginPath(); ctx.ellipse(0, 11, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        if (!weapon && ItemPixelArt.draw(ctx, id)) {
            ctx.restore();
            return;
        }

        if (weapon && item.weaponDef?.type === 'melee') {
            ctx.rotate(-.55); ctx.lineCap = 'round';
            if (id === 'survival_knife') {
                ctx.strokeStyle = '#5b341b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8,8); ctx.lineTo(0,1); ctx.stroke();
                ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.moveTo(-1,2); ctx.lineTo(11,-8); ctx.lineTo(8,2); ctx.lineTo(1,5); ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#475569'; ctx.fillRect(-3,1,5,2);
            } else {
                ctx.strokeStyle = '#7c4a28'; ctx.lineWidth = id === 'baseball_bat' ? 6 : 4;
                ctx.beginPath(); ctx.moveTo(-9,8); ctx.lineTo(9,-8); ctx.stroke();
                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
                if (id === 'crowbar') { ctx.beginPath(); ctx.moveTo(5,-5); ctx.lineTo(11,-10); ctx.lineTo(8,-12); ctx.stroke(); }
                else if (id !== 'baseball_bat') { ctx.beginPath(); ctx.moveTo(-5,4); ctx.lineTo(5,-6); ctx.stroke(); }
            }
        } else if (weapon || ['pistol','shotgun','rifle','crossbow'].includes(id)) {
            const metal = ctx.createLinearGradient(-12,-5,10,5); metal.addColorStop(0,'#e2e8f0'); metal.addColorStop(.45,'#64748b'); metal.addColorStop(1,'#1e293b');
            ctx.rotate(-.25); ctx.fillStyle=metal; ctx.strokeStyle='#0f172a'; ctx.lineWidth=1.5;
            if (id === 'crossbow' || id.includes('crossbow')) {
                ctx.beginPath();ctx.moveTo(-12,-2);ctx.lineTo(12,-2);ctx.lineTo(9,2);ctx.lineTo(-9,2);ctx.closePath();ctx.fill();ctx.stroke();
                ctx.strokeStyle='#d6a45b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-12,-10);ctx.lineTo(-7,0);ctx.lineTo(-12,10);ctx.moveTo(-12,-10);ctx.quadraticCurveTo(0,-6,12,-3);ctx.moveTo(-12,10);ctx.quadraticCurveTo(0,6,12,3);ctx.stroke();
            } else if (id === 'shotgun') {
                ctx.fillStyle='#69472f';ctx.strokeStyle='#0f172a';ctx.lineWidth=1.3;
                ctx.beginPath();ctx.moveTo(-11,-3);ctx.lineTo(1,-3);ctx.lineTo(0,6);ctx.lineTo(-8,7);ctx.closePath();ctx.fill();ctx.stroke();
                ctx.fillStyle='#7f8d91';ctx.fillRect(-1,-5,19,7);ctx.strokeRect(-1,-5,19,7);
                ctx.fillStyle='#20292e';ctx.fillRect(13,-4,7,2);ctx.fillRect(13,0,7,2);ctx.fillStyle='#d1b05d';ctx.fillRect(3,-6,2,9);
            } else if (id === 'rifle') {
                ctx.fillStyle='#815435';ctx.strokeStyle='#0f172a';ctx.lineWidth=1.2;
                ctx.beginPath();ctx.moveTo(-12,-3);ctx.lineTo(2,-3);ctx.lineTo(0,7);ctx.lineTo(-11,5);ctx.closePath();ctx.fill();ctx.stroke();
                ctx.fillStyle='#77858a';ctx.fillRect(-2,-5,23,5);ctx.strokeRect(-2,-5,23,5);ctx.fillStyle='#20292e';ctx.fillRect(8,-9,7,3);ctx.fillRect(18,-4,5,2);ctx.fillStyle='#c7d0d0';ctx.fillRect(9,-8,5,1);
            } else {
                ctx.beginPath();ctx.roundRect(-11,-5,22,9,2);ctx.fill();ctx.stroke();
                ctx.fillStyle='#334155';ctx.fillRect(4,-3,9,4);ctx.fillStyle='#7c2d12';ctx.beginPath();ctx.moveTo(-5,3);ctx.lineTo(2,3);ctx.lineTo(0,11);ctx.lineTo(-5,9);ctx.closePath();ctx.fill();
                ctx.fillStyle='#cbd5e1';ctx.fillRect(-7,-7,3,2);ctx.fillRect(2,-7,3,2);ctx.fillStyle='#0f172a';ctx.fillRect(7,-2,5,3);
            }
        } else if (tool || ['knife','stone','rock','scrap_metal','wood_plank','coal','charcoal','rope','copper_wire'].includes(id)) {
            if (id === 'stone' || id === 'rock' || id === 'coal' || id === 'charcoal') {
                const stoneGrad=ctx.createLinearGradient(-8,-11,8,9);stoneGrad.addColorStop(0,id==='coal'||id==='charcoal'?'#94a3b8':'#e2e8f0');stoneGrad.addColorStop(1,id==='coal'||id==='charcoal'?'#111827':'#475569');
                ctx.fillStyle=stoneGrad;ctx.strokeStyle='#0f172a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-11,4);ctx.lineTo(-8,-5);ctx.lineTo(-2,-11);ctx.lineTo(6,-8);ctx.lineTo(11,0);ctx.lineTo(6,8);ctx.lineTo(-5,10);ctx.closePath();ctx.fill();ctx.stroke();
                ctx.strokeStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(-7,-4);ctx.lineTo(-2,-8);ctx.lineTo(2,-7);ctx.stroke();
            } else if (id === 'scrap_metal') {
                ctx.fillStyle='#7b8790';ctx.strokeStyle='#dbe3e8';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-11,-7);ctx.lineTo(5,-10);ctx.lineTo(10,-5);ctx.lineTo(8,8);ctx.lineTo(-7,10);ctx.lineTo(-11,4);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='#46515a';ctx.beginPath();ctx.moveTo(-7,-4);ctx.lineTo(5,5);ctx.moveTo(3,-7);ctx.lineTo(-2,7);ctx.stroke();
            } else if (id === 'wood_plank' || id === 'wood') {
                ctx.fillStyle='#9a6136';ctx.strokeStyle='#432819';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-10,-8,20,16,2);ctx.fill();ctx.stroke();ctx.strokeStyle='#d8a96e';ctx.beginPath();ctx.moveTo(-6,-5);ctx.lineTo(7,-5);ctx.moveTo(-6,0);ctx.lineTo(6,0);ctx.moveTo(-5,5);ctx.lineTo(7,5);ctx.stroke();
            } else if (id.includes('rope') || id.includes('wire')) {
                ctx.strokeStyle=id.includes('wire')?'#d3a92f':'#c89a5c';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,0,8,10,.4,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#f1d29d';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,0,4,6,.4,0,Math.PI*2);ctx.stroke();
            } else {
                const wood=ctx.createLinearGradient(-8,-8,8,8);wood.addColorStop(0,'#d6a45b');wood.addColorStop(1,'#713f12');ctx.strokeStyle='#27190f';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-4,9);ctx.lineTo(5,-5);ctx.stroke();ctx.fillStyle=wood;
                const head=tool==='axe'||id==='axe'?[[-8,-8],[5,-9],[7,-4],[2,0],[-7,-1]]:tool==='pickaxe'||id==='pickaxe'?[[-9,-7],[8,-8],[7,-4],[-7,-3]]:tool==='wrench'||id==='wrench'?[[-7,-9],[-2,-9],[1,-4],[7,2],[9,8],[5,9],[-1,3],[-7,-3]]:tool==='hoe'||id==='hoe'?[[-7,-6],[8,-6],[7,-2],[-7,-2]]:tool==='saw'||id==='saw'?[[-10,-8],[9,-8],[7,-3],[-8,-3]]:tool==='torch'||id==='torch'?[[-5,-11],[5,-11],[4,-3],[-4,-3]]:[[-8,-7],[7,-7],[7,-2],[-8,-2]];
                ctx.beginPath();ctx.moveTo(...head[0]);for(const p of head.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.fill();ctx.strokeStyle='#334155';ctx.lineWidth=1;ctx.stroke();
                if(tool==='wrench'||id==='wrench'){ctx.fillStyle='#0f172a';ctx.beginPath();ctx.arc(-6,-7,2,0,Math.PI*2);ctx.fill();}
                if(tool==='torch'||id==='torch'||id==='lighter'){ctx.fillStyle='#f97316';ctx.beginPath();ctx.moveTo(0,-14);ctx.quadraticCurveTo(6,-9,1,-5);ctx.quadraticCurveTo(-4,-8,0,-14);ctx.fill();}
                if(id==='knife'){ctx.fillStyle='#94a3b8';ctx.beginPath();ctx.moveTo(-2,-5);ctx.lineTo(12,-10);ctx.lineTo(5,-1);ctx.closePath();ctx.fill();}
            }
        } else if (['water_bottle','dirty_water','wood_gas','gas_canister'].includes(id) || def.category === 'drink') {
            const glass=ctx.createLinearGradient(-8,0,8,0);glass.addColorStop(0,'#1e3a5f');glass.addColorStop(.35,'#93c5fd');glass.addColorStop(.7,'#dbeafe');glass.addColorStop(1,'#2563eb');
            ctx.fillStyle=glass;ctx.strokeStyle='#0f172a';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-6,-8);ctx.lineTo(-4,-11);ctx.lineTo(4,-11);ctx.lineTo(6,-7);ctx.lineTo(7,8);ctx.quadraticCurveTo(0,12,-7,8);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#334155';ctx.fillRect(-4,-13,8,3);ctx.fillStyle='rgba(255,255,255,.72)';ctx.fillRect(-4,-5,2,9);
        } else if (def.category === 'food' || def.category === 'seed' || id.includes('seed') || id.includes('berries') || id.includes('plant')) {
            if (id.includes('seed')) { ctx.fillStyle='#9a5b2e';ctx.strokeStyle='#f5deb3';ctx.lineWidth=1.2;for(const [sx,sy,r] of [[-5,1,3],[2,-4,3],[6,4,2.5]]){ctx.beginPath();ctx.ellipse(sx,sy,r,r*1.5,.4,0,Math.PI*2);ctx.fill();ctx.stroke();} }
            else if (id.includes('berries')) {for(const [sx,sy] of [[-5,1],[1,-4],[6,2],[0,5]]){ctx.fillStyle='#be123c';ctx.strokeStyle='#fecdd3';ctx.lineWidth=1;ctx.beginPath();ctx.arc(sx,sy,4,0,Math.PI*2);ctx.fill();ctx.stroke();}ctx.strokeStyle='#65a30d';ctx.beginPath();ctx.moveTo(-1,-7);ctx.lineTo(2,-11);ctx.stroke();}
            else {ctx.fillStyle='#64748b';ctx.strokeStyle='#e2e8f0';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-9,-10,18,20,3);ctx.fill();ctx.stroke();ctx.fillStyle='#cbd5e1';ctx.fillRect(-7,-6,14,3);ctx.fillStyle='#991b1b';ctx.fillRect(-6,-1,12,6);ctx.fillStyle='#fef3c7';ctx.font='bold 5px sans-serif';ctx.textAlign='center';ctx.fillText('FOOD',0,3);}
        } else if (def.category === 'deployable') {
            const body=ctx.createLinearGradient(-10,-9,10,10);body.addColorStop(0,'#d6a45b');body.addColorStop(.45,'#925b30');body.addColorStop(1,'#334155');ctx.fillStyle=body;ctx.strokeStyle='#0f172a';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(-11,-5);ctx.lineTo(0,-11);ctx.lineTo(11,-5);ctx.lineTo(11,7);ctx.lineTo(0,12);ctx.lineTo(-11,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='#e2e8f0';ctx.beginPath();ctx.moveTo(-11,-5);ctx.lineTo(0,1);ctx.lineTo(11,-5);ctx.moveTo(0,1);ctx.lineTo(0,12);ctx.stroke();ctx.fillStyle='#fbbf24';ctx.fillRect(-2,-5,4,3);
        } else if (def.category === 'ammo') {
            const bullet = (bx, by, scale) => { ctx.save(); ctx.translate(bx,by); ctx.scale(scale,scale); ctx.fillStyle='#c99b3a';ctx.strokeStyle='#442e12';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-4,5);ctx.lineTo(-4,-3);ctx.quadraticCurveTo(0,-11,4,-3);ctx.lineTo(4,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e2e8f0';ctx.fillRect(-4,3,8,3);ctx.restore(); };
            bullet(-5,2,.8); bullet(4,-2,1);
        } else if (def.category === 'medical') {
            ctx.fillStyle='#be123c';ctx.strokeStyle='#fecdd3';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-10,-9,20,18,4);ctx.fill();ctx.stroke();ctx.fillStyle='#fff1f2';ctx.fillRect(-2,-6,4,12);ctx.fillRect(-6,-2,12,4);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.moveTo(-7,7);ctx.lineTo(7,-7);ctx.stroke();
        } else {
            ctx.fillStyle='#64748b';ctx.strokeStyle='#e2e8f0';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-9,-9,18,18,4);ctx.fill();ctx.stroke();ctx.fillStyle='#cbd5e1';ctx.fillRect(-6,-4,12,2);ctx.fillRect(-6,1,8,2);
        }
        ctx.restore();
    }
}


// --- File: js\ui\HUD.js ---
/**
 * js/ui/HUD.js
 * 生存狀態、搜刮/背包合成視窗、快捷欄與 Game Over 介面
 */
class HUD {
    /**
     * 繪製完整 HUD 儀表板與狀態
     * @param {CanvasRenderingContext2D} ctx 
     * @param {object} game 
     */
    static render(ctx, game) {
        const { width: W, height: H } = ctx.canvas;
        const player = game.player;

        if (game.state === 'playing') {
            this.renderSurvivalBars(ctx, player);
            this.renderDayNightBanner(ctx, game.zombieManager, game.timeSystem, W);
            this.renderDayStartBanner(ctx, game, W, H);
            this.renderStats(ctx, game, W);
            this.renderHotbar(ctx, game.inventory, game.input.selectedHotbarIndex, W, H);
            this.renderInteractionProgress(ctx, game, W, H);
            this.renderHelpGuide(ctx, W, H, game);
            if (!game.mapOpen) this.renderMiniMap(ctx, game, W);
            if (game.guideOpen) this.renderSurvivalGuide(ctx, game, W, H);
            else if (game.vehicleUI) this.renderVehicleUI(ctx, game, W, H);
            else if (game.engineUI) this.renderEngineUI(ctx, game, W, H);
            else if (game.campfireUI) this.renderCampfireUI(ctx, game, W, H);
            else if (game.retortUI) this.renderRetortUI(ctx, game, W, H);
            else if (game.lootingContainer) this.renderLootDialog(ctx, game, W, H);
            else if (game.inventoryOpen) this.renderInventoryDialog(ctx, game, W, H);
            else if (game.aimTarget) this.renderAimTarget(ctx, game, W, H);
            if (game.vehicleUI || game.engineUI || game.retortUI || game.guideOpen || game.drivingVehicle) this.renderModalBackpack(ctx, game, W, H);
            if (!game.lootingContainer) {
                if (game.inventoryOpen) this.renderInventoryItemTooltip(ctx, game, W, H);
                else this.renderHotbarItemTooltip(ctx, game, W, H);
            }
            if (game.mapOpen) this.renderWorldMap(ctx, game, W, H);
            if (game.drivingVehicle) this.renderDrivingHUD(ctx, game, W, H);
            if (game.pauseOpen) this.renderPauseScreen(ctx, W, H, game);
        } else if (game.state === 'world-loading') {
            this.renderWorldLoading(ctx, W, H, game);
        } else if (game.state === 'death') {
            this.renderDeathChoice(ctx, W, H);
        } else if (game.state === 'start') {
            this.renderStartScreen(ctx, W, H, game);
        } else if (game.state === 'gameover') {
            this.renderGameOver(ctx, game, W, H);
        }
        if (game.developerCatalogOpen) this.renderDeveloperCatalog(ctx, game, W, H);
    }

    static getDeathChoiceButtons(W, H) {
        const w = Math.min(360, W - 48), h = 48, x = (W - w) / 2, y = H / 2 + 30;
        return [
            { id: 'respawn', rect: { x, y, w, h } },
            { id: 'save-exit', rect: { x, y: y + h + 14, w, h } }
        ];
    }

    static renderWorldLoading(ctx, W, H, game) {
        ctx.save(); ctx.fillStyle = 'rgba(3,7,18,0.94)'; ctx.fillRect(0, 0, W, H);
        ctx.textAlign = 'center'; ctx.fillStyle = '#f8fafc'; ctx.font = '900 26px sans-serif';
        ctx.fillText('正在建立生存世界', W / 2, H / 2 - 62);
        ctx.fillStyle = '#94a3b8'; ctx.font = '14px sans-serif';
        const messages = ['配置地形與城市區域…', '準備建築、物資與生態…', '建立玩家重生點與世界存檔…'];
        ctx.fillText(messages[Math.min(messages.length - 1, Math.floor(game.worldLoadingProgress * messages.length))], W / 2, H / 2 - 32);
        const barW = Math.min(460, W - 64), x = (W - barW) / 2, y = H / 2;
        ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.roundRect(x, y, barW, 16, 8); ctx.fill();
        ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.roundRect(x, y, barW * game.worldLoadingProgress, 16, 8); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.font = '12px monospace'; ctx.fillText(`${Math.floor(game.worldLoadingProgress * 100)}%`, W / 2, y + 38);
        ctx.restore();
    }

    static renderDeathChoice(ctx, W, H) {
        ctx.save(); ctx.fillStyle = 'rgba(3,7,18,0.9)'; ctx.fillRect(0, 0, W, H);
        ctx.textAlign = 'center'; ctx.fillStyle = '#ef4444'; ctx.font = '900 34px sans-serif';
        ctx.fillText('你倒下了', W / 2, H / 2 - 74);
        ctx.fillStyle = '#cbd5e1'; ctx.font = '14px sans-serif'; ctx.fillText('多命模式可無限復活，也可以儲存後離開。', W / 2, H / 2 - 42);
        const buttons = this.getDeathChoiceButtons(W, H);
        const labels = ['在重生床復活', '儲存世界並返回主選單'];
        buttons.forEach((button, i) => {
            const {x,y,w,h} = button.rect;
            ctx.fillStyle = i === 0 ? '#166534' : '#1e3a5f'; ctx.strokeStyle = i === 0 ? '#4ade80' : '#38bdf8'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(x,y,w,h,7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 14px sans-serif'; ctx.fillText(labels[i],x+w/2,y+h/2+5);
        });
        ctx.restore();
    }

    static renderDeveloperCatalog(ctx, game, W, H) {
        const items = Object.values(ITEMS), cols = 8, cellW = 78, cellH = 58;
        const panelW = Math.min(W - 32, cols * cellW + 32), panelH = Math.min(H - 100, 430);
        const x = (W - panelW) / 2, y = (H - panelH) / 2;
        const first = (game.developerCatalogScroll || 0) * cols;
        ctx.save();
        ctx.fillStyle = 'rgba(2,6,23,0.96)'; ctx.strokeStyle = '#c4b5fd'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x, y, panelW, panelH, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f5f3ff'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('開發者物品目錄｜點擊加入背包', x + 16, y + 28);
        ctx.fillStyle = '#a5b4fc'; ctx.font = '12px sans-serif';
        ctx.fillText('滾動切換物品｜ESC 關閉｜F 飛行', x + 16, y + 46);
        const visibleRows = Math.max(1, Math.floor((panelH - 64) / cellH));
        for (let i = 0; i < visibleRows * cols; i++) {
            const item = items[first + i]; if (!item) break;
            const col = i % cols, row = Math.floor(i / cols), cx = x + 16 + col * cellW, cy = y + 58 + row * cellH;
            ctx.fillStyle = 'rgba(30,41,59,0.9)'; ctx.strokeStyle = 'rgba(148,163,184,0.55)';
            ctx.fillRect(cx, cy, cellW - 5, cellH - 5); ctx.strokeRect(cx, cy, cellW - 5, cellH - 5);
            ArtRenderer.renderItem(ctx, item, cx + (cellW - 5) / 2, cy + 22, 25);
            ctx.font = '9px sans-serif'; ctx.fillStyle = '#cbd5e1'; ctx.fillText(item.name.slice(0, 10), cx + (cellW - 5) / 2, cy + 43);
        }
        ctx.restore();
    }

    static renderAimTarget(ctx, game, W, H) {
        const { x, y } = game.input.mousePos;
        const target = game.aimTarget;
        ctx.save(); ctx.font = '12px sans-serif';
        const width = Math.max(190, Math.min(280, ctx.measureText(`${target.name}｜${target.action}`).width + 24));
        const boxX = Math.max(8, Math.min(W - width - 8, x + 16));
        const boxY = Math.max(8, Math.min(H - 58, y + 16));
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.moveTo(x - 11, y); ctx.lineTo(x - 4, y); ctx.moveTo(x + 4, y); ctx.lineTo(x + 11, y); ctx.moveTo(x, y - 11); ctx.lineTo(x, y - 4); ctx.moveTo(x, y + 4); ctx.lineTo(x, y + 11); ctx.stroke();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)'; ctx.strokeStyle = '#38bdf8';
        ctx.beginPath(); ctx.roundRect(boxX, boxY, width, 48, 6); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px sans-serif';
        ctx.fillText(target.name, boxX + 10, boxY + 18, width - 20);
        ctx.fillStyle = '#7dd3fc'; ctx.font = '11px sans-serif';
        ctx.fillText(target.action, boxX + 10, boxY + 37, width - 20);
        if (game.player.harvestingTarget === target.object) {
            const duration = game.player.harvestDuration || 1;
            ctx.fillStyle = '#334155'; ctx.fillRect(boxX + 10, boxY + 42, width - 20, 3);
            ctx.fillStyle = '#22c55e'; ctx.fillRect(boxX + 10, boxY + 42, (width - 20) * Math.min(1, game.player.harvestProgress / duration), 3);
        }
        ctx.restore();
    }

    static renderDayStartBanner(ctx, game, W, H) {
        if (!game.dayBannerTimer || game.dayBannerTimer <= 0) return;
        const alpha = Math.min(1, (4.5 - game.dayBannerTimer) / 0.25, game.dayBannerTimer / 0.7);
        if (alpha <= 0) return;
        const cx = W / 2, cy = H * 0.28, boxW = Math.min(360, W - 40);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'rgba(8, 15, 27, 0.82)';
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(cx - boxW / 2, cy - 44, boxW, 92, 10); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef3c7'; ctx.font = '900 38px "Courier New", monospace';
        ctx.fillText(`DAY ${game.timeSystem.currentDay}`, cx, cy + 3);
        ctx.fillStyle = '#fde68a'; ctx.font = '14px sans-serif';
        ctx.fillText('清晨 · 新的一天', cx, cy + 29);
        ctx.restore();
    }

    static renderInteractionProgress(ctx, game, W, H) {
        const player = game.player;
        let progress = 0;
        let label = '';
        if (player.searchingContainer) {
            progress = player.searchingContainer.searchProgress;
            label = player.searchingContainer.locked ? `撬開 ${player.searchingContainer.name}` : `搜索 ${player.searchingContainer.name}`;
        } else if (player.itemUseProgress > 0 && player.itemUseHotbarIndex !== null) {
            const slot = game.inventory.hotbar[player.itemUseHotbarIndex];
            progress = player.itemUseProgress / player.itemUseDuration;
            label = `使用 ${slot?.itemDef?.name || '物品'}`;
        } else if (player.weaponChargeProgress > 0) {
            progress = player.weaponChargeProgress / 2.4;
            label = player.chargedWeaponType === 'bow' ? '弓箭蓄力' : player.chargedWeaponType === 'stone' ? '小石子蓄力' : '長矛蓄力';
        } else {
            return;
        }

        const width = Math.min(280, W - 40), height = 42;
        const x = (W - width) / 2, y = H - 78;
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(x, y, width, height, 7); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px sans-serif';
        ctx.fillText(`${label}　${Math.floor(Math.min(1, progress) * 100)}%`, W / 2, y + 12, width - 16);
        ctx.fillStyle = '#334155'; ctx.fillRect(x + 10, y + 25, width - 20, 8);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 10, y + 25, (width - 20) * Math.max(0, Math.min(1, progress)), 8);
        ctx.restore();
    }

    static getCampfireLayout(W, H) {
        const dw = Math.min(760, W - 32), dh = Math.min(700, H - 24);
        const dx = (W - dw) / 2, dy = (H - dh) / 2;
        const gap = 8, sideW = (dw - 48 - gap * 2) / 3;
        const slotGap = 8, slotW = (dw - 48 - slotGap * 3) / 4;
        const inventoryGap = 5;
        const inventorySlotSize = Math.max(18, Math.min(50,
            (dw - 48 - inventoryGap * 8) / 9,
            (dh - 420 - inventoryGap * 3) / 4));
        const inventoryGridX = dx + (dw - (inventorySlotSize * 9 + inventoryGap * 8)) / 2;
        const inventoryGridY = dy + 322;
        return {
            dx, dy, dw, dh,
            close: { x: dx + dw - 94, y: dy + 12, w: 78, h: 28 },
            wood: { x: dx + 24, y: dy + 104, w: sideW, h: 42 },
            tinder: { x: dx + 24 + sideW + gap, y: dy + 104, w: sideW, h: 42 },
            charcoal: { x: dx + 24 + (sideW + gap) * 2, y: dy + 104, w: sideW, h: 42 },
            grillSlots: Array.from({ length: 4 }, (_, i) => ({
                x: dx + 24 + i * (slotW + slotGap), y: dy + 180, w: slotW, h: 116
            })),
            inventoryGridX, inventoryGridY, inventoryGap, inventorySlotSize,
            inventorySlots: Array.from({ length: 36 }, (_, i) => ({
                x: inventoryGridX + (i % 9) * (inventorySlotSize + inventoryGap),
                y: inventoryGridY + Math.floor(i / 9) * (inventorySlotSize + inventoryGap),
                w: inventorySlotSize, h: inventorySlotSize
            })),
            ignite: { x: dx + 70, y: dy + dh - 54, w: dw - 140, h: 42 }
        };
    }

    static renderSurvivalGuide(ctx, game, W, H) {
        const panelW = Math.min(720, W - 36), panelH = Math.min(650, H - 36);
        const x = (W - panelW) / 2, y = (H - panelH) / 2;
        ctx.save();
        ctx.fillStyle = 'rgba(2,6,23,0.84)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(15,23,42,0.98)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x, y, panelW, panelH, 14); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 22px sans-serif';
        ctx.fillText('📘 生存指南', x + 24, y + 36);
        ctx.textAlign = 'right'; ctx.fillStyle = '#94a3b8'; ctx.font = '12px sans-serif';
        ctx.fillText('G / ESC 關閉', x + panelW - 20, y + 34);
        const tabY = y + 55, tabW = (panelW - 56) / 2;
        for (let i = 0; i < 2; i++) {
            const tab = i === 0 ? 'guide' : 'achievements', tx = x + 20 + i * (tabW + 8);
            ctx.fillStyle = game.guideTab === tab ? 'rgba(14,116,144,0.72)' : 'rgba(30,41,59,0.9)';
            ctx.strokeStyle = game.guideTab === tab ? '#38bdf8' : '#475569';
            ctx.beginPath(); ctx.roundRect(tx, tabY, tabW, 34, 7); ctx.fill(); ctx.stroke();
            ctx.textAlign = 'center'; ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13px sans-serif';
            ctx.fillText(i === 0 ? '生存知識' : '生存成就', tx + tabW / 2, tabY + 22);
        }
        const contentX = x + 24, contentY = y + 112, lineH = 33;
        if (game.guideTab === 'achievements') {
            const entries = game.achievementList || [];
            const treeX = contentX, treeY = contentY + 2, treeW = panelW - 48, treeH = panelH - 154;
            const cellW = treeW / 5, cellH = treeH / 5;
            const visible = entries.filter(entry => !entry.parents.length || entry.parents.every(parentId => game.achievements?.[parentId]));
            const positions = new Map(visible.map(entry => [entry.id, {
                x: treeX + entry.col * cellW + cellW / 2,
                y: treeY + entry.row * cellH + cellH / 2
            }]));
            ctx.strokeStyle = 'rgba(125,211,252,0.46)'; ctx.lineWidth = 2;
            for (const entry of visible) for (const parentId of entry.parents) {
                const from = positions.get(parentId), to = positions.get(entry.id);
                if (!from || !to) continue;
                ctx.beginPath(); ctx.moveTo(from.x + 6, from.y); ctx.lineTo(to.x - 8, to.y); ctx.stroke();
            }
            visible.forEach(entry => {
                const pos = positions.get(entry.id), unlocked = !!game.achievements?.[entry.id];
                const nodeW = Math.max(90, Math.min(142, cellW - 10)), nodeH = Math.max(48, Math.min(68, cellH - 8));
                const nx = pos.x - nodeW / 2, ny = pos.y - nodeH / 2;
                ctx.fillStyle = unlocked ? 'rgba(20,83,45,0.94)' : 'rgba(30,41,59,0.96)';
                ctx.strokeStyle = unlocked ? '#4ade80' : '#64748b'; ctx.lineWidth = unlocked ? 2 : 1.3;
                ctx.beginPath(); ctx.roundRect(nx, ny, nodeW, nodeH, 9); ctx.fill(); ctx.stroke();
                ctx.textAlign = 'center'; ctx.fillStyle = unlocked ? '#bbf7d0' : '#e2e8f0';
                ctx.font = 'bold 11px sans-serif'; ctx.fillText(`${unlocked ? '🏆' : '🔒'} ${entry.name}`, pos.x, ny + 22, nodeW - 10);
                ctx.fillStyle = '#94a3b8'; ctx.font = '9px sans-serif'; ctx.fillText(entry.tip, pos.x, ny + nodeH - 11, nodeW - 10);
            });
            const total = Object.keys(game.achievements || {}).length;
            ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'right';
            ctx.fillText(`已解鎖 ${total} / ${entries.length}　分支會在前置成就完成後出現`, x + panelW - 24, y + panelH - 14);
        } else {
            const lines = [
                ['安全探索', '滑鼠瞄準互動物；右鍵開關門或開啟設備，E 搜刮或打開背包。先讓出生套房的門打開，再沿走廊前往公寓出口。'],
                ['維持生存', '注意生命、飢餓、口渴、體力與體溫。雪地會持續失溫；夜晚視野縮小，營火、火把和營燈可提供照明。'],
                ['營火烹飪', '把木柴、木炭、引火物拖到營火燃料欄；生肉或生魚拖進烤架。食材需要在熱度足夠時烤滿 30 秒。'],
                ['木材乾餾', '把鐵桶乾餾器放在營火同一格，加入木材並開始乾餾。乾餾需持續 12 分鐘；接上木煤氣管線才能收集氣體。'],
                ['收集與合成', '用對應工具採集樹木、石塊和機械；在背包查看已知配方。工作台附近能製作進階設備。'],
                ['電力連接', '手持電線，右鍵選取發電機或電池端點，再瞄準另一端右鍵完成連接。']
            ];
            lines.forEach(([title, body], i) => {
                const rowY = contentY + i * lineH * 1.5;
                if (rowY + 48 > y + panelH - 14) return;
                ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(title, contentX + 2, rowY);
                ctx.fillStyle = '#cbd5e1'; ctx.font = '11px sans-serif';
                const words = body;
                const maxWidth = panelW - 72;
                const charsPerLine = Math.max(24, Math.floor(maxWidth / 12));
                const chunks = [];
                for (let pos = 0; pos < words.length; pos += charsPerLine) chunks.push(words.slice(pos, pos + charsPerLine));
                chunks.slice(0, 2).forEach((chunk, j) => ctx.fillText(chunk, contentX + 2, rowY + 17 + j * 14, maxWidth));
            });
        }
        ctx.restore();
    }

    static getEngineLayout(W, H, isVehicle = false) {
        const dw = Math.min(600, W - 32), dh = Math.min(420, H - 24);
        const dx = Math.max((W - dw) / 2, Math.min(360, W - dw - 12)), dy = (H - dh) / 2, gap = 12, buttonW = (dw - 48 - gap) / 2;
        return {
            dx, dy, dw, dh,
            close: { x: dx + dw - 94, y: dy + 12, w: 78, h: 28 },
            addDiesel: { x: dx + 24, y: dy + 178, w: buttonW, h: 48 },
            addGas: { x: dx + 24 + buttonW + gap, y: dy + 178, w: buttonW, h: 48 },
            toggle: { x: dx + 24, y: dy + 252, w: buttonW, h: 52 },
            drive: isVehicle ? { x: dx + 24 + buttonW + gap, y: dy + 252, w: buttonW, h: 52 } : null,
            connect: { x: dx + 24, y: dy + 322, w: dw - 48, h: 42 }
        };
    }

    static getVehicleLayout(W, H) {
        const dw = Math.min(620, W - 32), dh = Math.min(520, H - 24);
        const dx = Math.max((W - dw) / 2, Math.min(360, W - dw - 12)), dy = (H - dh) / 2, gap = 12, bw = (dw - 48 - gap) / 2;
        return {
            dx, dy, dw, dh,
            close: { x: dx + dw - 94, y: dy + 12, w: 78, h: 28 },
            engine: { x: dx + 24, y: dy + 188, w: bw, h: 44 },
            tire: { x: dx + 24 + bw + gap, y: dy + 188, w: bw, h: 44 },
            battery: { x: dx + 24, y: dy + 244, w: bw, h: 44 },
            fuel: { x: dx + 24 + bw + gap, y: dy + 244, w: bw, h: 44 },
            upgrades: Array.from({ length: 6 }, (_, index) => {
                const col = index % 3, row = Math.floor(index / 3), slotW = Math.min(150, (dw - 72) / 3);
                return { x: dx + 24 + col * (slotW + 12), y: dy + 312 + row * 55, w: slotW, h: 46 };
            }),
            drive: { x: dx + 24, y: dy + 432, w: dw - 48, h: 50 }
        };
    }

    static getModalBackpackLayout(W, H) {
        const size = Math.max(24, Math.min(32, (W - 48) / 11));
        const gap = 3, x = 12, y = H - 180;
        return {
            panel: { x, y, w: size * 9 + gap * 8 + 18, h: size * 4 + gap * 3 + 32 },
            slots: Array.from({ length: 36 }, (_, index) => ({
                x: x + 9 + (index % 9) * (size + gap), y: y + 22 + Math.floor(index / 9) * (size + gap), w: size, h: size
            }))
        };
    }

    static renderModalBackpack(ctx, game, W, H) {
        const ui = this.getModalBackpackLayout(W, H);
        ctx.save(); ctx.fillStyle = 'rgba(2,6,23,0.92)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(ui.panel.x, ui.panel.y, ui.panel.w, ui.panel.h, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('🎒 背包　按住並拖曳可交換物品位置', ui.panel.x + 9, ui.panel.y + 14);
        ui.slots.forEach((rect, index) => {
            const row = Math.floor(index / 9), item = game.inventory.getSlot(index);
            ctx.fillStyle = row === 0 ? 'rgba(14,116,144,0.34)' : 'rgba(30,41,59,0.92)';
            ctx.strokeStyle = row === 0 && index % 9 === game.input.selectedHotbarIndex ? '#fef08a' : '#475569'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 3); ctx.fill(); ctx.stroke();
            if (item) {
                ArtRenderer.renderItem(ctx, item, rect.x + rect.w / 2, rect.y + rect.h * 0.55, Math.min(30, rect.w * 0.82));
            }
        });
        ctx.restore();
    }

    static getDrivingLayout(W, H) {
        const x = W - 274, y = H - 126;
        return {
            panel: { x, y, w: 262, h: 112 },
            throttle: { x: x + 12, y: y + 58, w: 72, h: 38 },
            brake: { x: x + 92, y: y + 58, w: 66, h: 38 },
            stop: { x: x + 166, y: y + 58, w: 84, h: 38 },
            mod: { x: x + 166, y: y + 12, w: 84, h: 32 }
        };
    }

    static renderDrivingHUD(ctx, game, W, H) {
        const vehicle = game.drivingVehicle, ui = this.getDrivingLayout(W, H);
        const speed = vehicle.speed || 0, fuel = Math.max(0, vehicle.dieselFuelSeconds || 0);
        ctx.save();
        ctx.fillStyle = 'rgba(15,23,42,0.92)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(ui.panel.x, ui.panel.y, ui.panel.w, ui.panel.h, 8); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px sans-serif';
        ctx.fillText(`🚙 ${vehicle.running ? '運轉中' : '已熄火'}　速度 ${speed.toFixed(1)}`, ui.panel.x + 12, ui.panel.y + 22);
        ctx.fillStyle = '#cbd5e1'; ctx.font = '10px sans-serif';
        ctx.fillText(`柴油 ${Math.floor(fuel)} 秒`, ui.panel.x + 12, ui.panel.y + 43);
        ctx.fillStyle = '#334155'; ctx.fillRect(ui.panel.x + 72, ui.panel.y + 35, 82, 8);
        ctx.fillStyle = fuel > 60 ? '#4ade80' : fuel > 0 ? '#fbbf24' : '#ef4444';
        ctx.fillRect(ui.panel.x + 72, ui.panel.y + 35, 82 * Math.min(1, fuel / 180), 8);
        ctx.fillStyle = '#fde68a'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText((vehicle.vehicleEquipment || []).includes('vehicle_turret')
            ? `左鍵開火　步槍彈 ${game.inventory.getItemCount('rifle_ammo')}`
            : '改裝砲塔後可用左鍵射擊', ui.panel.x + 12, ui.panel.y + 53);
        const button = (rect, text, color) => {
            ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 5); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(text, rect.x + rect.w / 2, rect.y + rect.h / 2 + 4);
        };
        button(ui.throttle, '油門 W', '#15803d'); button(ui.brake, '煞車／倒車 S', '#b91c1c'); button(ui.stop, vehicle.running ? '熄火' : '點火', '#475569'); button(ui.mod, '改裝 C', '#6d28d9');
        ctx.restore();
    }

    static renderVehicleUI(ctx, game, W, H) {
        const vehicle = game.vehicleUI;
        if (!vehicle) return;
        const ui = this.getVehicleLayout(W, H), parts = game.ensureVehicleParts(vehicle);
        const drawButton = (rect, label, enabled = true, color = '#38bdf8') => {
            ctx.fillStyle = enabled ? 'rgba(30,41,59,0.98)' : 'rgba(15,23,42,0.85)';
            ctx.strokeStyle = enabled ? color : '#475569'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = enabled ? '#f8fafc' : '#94a3b8'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 4, rect.w - 12);
        };
        ctx.save(); ctx.fillStyle = 'rgba(2,6,23,0.84)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(15,23,42,0.99)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(ui.dx, ui.dy, ui.dw, ui.dh, 12); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 20px sans-serif';
        ctx.fillText('🚙 車輛檢修與改裝', ui.dx + 24, ui.dy + 38);
        ctx.fillStyle = '#cbd5e1'; ctx.font = '13px sans-serif';
        ctx.fillText(`引擎：${parts.engine ? '完好' : '缺失'}　｜　輪胎：${parts.tires}/4　｜　電瓶：${parts.battery ? '完好' : '缺失'}`, ui.dx + 24, ui.dy + 76);
        ctx.fillText(`柴油：${Math.floor(vehicle.dieselFuelSeconds || 0)} 秒　｜　車輛${game.isVehicleReady(vehicle) ? '可行駛' : '尚不能行駛'}`, ui.dx + 24, ui.dy + 103);
        ctx.fillStyle = '#94a3b8'; ctx.font = '12px sans-serif';
        ctx.fillText('不同車輛保留的零件不同。用板手拆其他報廢車，回收可用引擎、輪胎或電瓶，再安裝到此車。', ui.dx + 24, ui.dy + 136, ui.dw - 48);
        ctx.fillText('行駛必須有可用引擎和四個完好輪胎；下方六格可安裝車輛改裝模組。', ui.dx + 24, ui.dy + 160);
        drawButton(ui.close, '關閉 (ESC)', true, '#94a3b8');
        drawButton(ui.engine, parts.engine ? '引擎已安裝' : `安裝引擎　可用 ${game.inventory.getItemCount('vehicle_engine') + game.inventory.getItemCount('diesel_engine')}`, !parts.engine, '#f97316');
        drawButton(ui.tire, `安裝輪胎　${parts.tires}/4｜背包 ${game.inventory.getItemCount('tire')}`, parts.tires < 4 && game.inventory.getItemCount('tire') > 0, '#38bdf8');
        drawButton(ui.battery, parts.battery ? '電瓶已安裝' : `安裝電瓶　背包 ${game.inventory.getItemCount('vehicle_battery')}`, !parts.battery && game.inventory.getItemCount('vehicle_battery') > 0, '#a3e635');
        drawButton(ui.fuel, `加入柴油　背包 ${game.inventory.getItemCount('diesel_fuel')}`, game.inventory.getItemCount('diesel_fuel') > 0, '#fbbf24');
        const upgradeIds = ['vehicle_headlights', 'vehicle_turret', 'vehicle_ram', 'vehicle_upgrade', 'vehicle_upgrade', 'vehicle_upgrade'];
        const upgradeNames = ['車燈', '車載砲塔', '撞擊前裝甲', '裝備模組 4', '裝備模組 5', '裝備模組 6'];
        ui.upgrades.forEach((rect, index) => {
            const installed = vehicle.vehicleEquipment?.[index], itemId = upgradeIds[index];
            drawButton(rect, installed ? `拆下｜${ITEMS[installed]?.name || upgradeNames[index]}` : `${upgradeNames[index]}　背包 ${game.inventory.getItemCount(itemId)}`,
                !!installed || game.inventory.getItemCount(itemId) > 0, index < 3 ? '#f97316' : '#a78bfa');
        });
        drawButton(ui.drive, vehicle.running ? '發動中｜上車駕駛' : '發動並駕駛', game.isVehicleReady(vehicle) && (vehicle.running || vehicle.dieselFuelSeconds > 0), '#4ade80');
        ctx.restore();
    }

    static renderEngineUI(ctx, game, W, H) {
        const engine = game.engineUI;
        if (!engine) return;
        const isVehicle = engine.type === 'vehicle';
        const ui = this.getEngineLayout(W, H, isVehicle);
        const pipedGas = game.getPipedRetortsFor(engine).some(retort => retort.woodGasStored > 0.02);
        const drawButton = (rect, label, enabled, accent) => {
            if (!rect) return;
            ctx.fillStyle = enabled ? 'rgba(30,41,59,0.96)' : 'rgba(15,23,42,0.86)';
            ctx.strokeStyle = enabled ? accent : '#475569'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = enabled ? '#f8fafc' : '#94a3b8'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 4, rect.w - 12);
        };
        ctx.save(); ctx.fillStyle = 'rgba(2,6,23,0.82)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(15,23,42,0.99)'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(ui.dx, ui.dy, ui.dw, ui.dh, 12); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 20px sans-serif';
        ctx.fillText(isVehicle ? '🚙 車輛柴油發動機' : '⚙️ 柴油發動機', ui.dx + 24, ui.dy + 36);
        ctx.fillStyle = '#cbd5e1'; ctx.font = '13px sans-serif';
        ctx.fillText('狀態：' + (engine.running ? (engine.fuelMode === 'diesel' ? '柴油運轉中' : '木煤氣運轉中') : '已停止'), ui.dx + 24, ui.dy + 76);
        ctx.fillText(`柴油：${Math.floor(engine.dieselFuelSeconds || 0)} 秒（每份可運轉 3 分鐘）`, ui.dx + 24, ui.dy + 104);
        ctx.fillText(`木煤氣緩衝：${(engine.woodGasFuel || 0).toFixed(2)}　管線供氣：${pipedGas ? '已接通且有氣' : '未接通或目前無氣'}`, ui.dx + 24, ui.dy + 132);
        ctx.fillStyle = '#94a3b8'; ctx.font = '11px sans-serif';
        ctx.fillText('柴油或木煤氣驅動機械；選取發電機連接後，由發電機接入電網供電。木煤氣緩衝約可維持 30 秒。', ui.dx + 24, ui.dy + 158, ui.dw - 48);
        drawButton(ui.close, '關閉 (ESC)', true, '#94a3b8');
        drawButton(ui.addDiesel, `加入柴油　背包 ${game.inventory.getItemCount('diesel_fuel')}`, game.inventory.getItemCount('diesel_fuel') > 0, '#fbbf24');
        drawButton(ui.addGas, `加入木煤氣　背包 ${game.inventory.getItemCount('wood_gas')}`, game.inventory.getItemCount('wood_gas') > 0, '#38bdf8');
        drawButton(ui.toggle, engine.running ? '停止發動機' : '發動引擎', engine.running || engine.dieselFuelSeconds > 0 || game.engineHasWoodGas(engine), '#4ade80');
        drawButton(ui.drive, '上車駕駛', isVehicle && engine.running, '#f97316');
        drawButton(ui.connect, engine.connectedGenerator ? '已連接發電機' : '選取要連接的發電機', !engine.connectedGenerator, '#38bdf8');
        ctx.restore();
    }

    static renderCampfireUI(ctx, game, W, H) {
        const fire = game.campfireUI;
        if (!fire) return;
        const ui = this.getCampfireLayout(W, H);
        fire.grillSlots ||= Array.from({ length: 4 }, () => null);
        ctx.save();
        ctx.fillStyle = 'rgba(2, 6, 23, 0.76)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(28, 25, 23, 0.98)'; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(ui.dx, ui.dy, ui.dw, ui.dh, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffedd5'; ctx.font = 'bold 19px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('🔥 營火管理', ui.dx + 24, ui.dy + 32);
        const drawButton = (rect, label, enabled = true, accent = '#f97316') => {
            ctx.fillStyle = enabled ? 'rgba(120,53,15,0.88)' : 'rgba(51,65,85,0.72)';
            ctx.strokeStyle = enabled ? accent : '#64748b'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = enabled ? '#fff7ed' : '#94a3b8'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 4, rect.w - 10);
        };
        drawButton(ui.close, '關閉 (ESC)', true, '#94a3b8');
        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('木柴 ' + (fire.fuelLogs || 0) + '　木炭 ' + (fire.fuelCharcoal || 0) + '　引火物 ' + (fire.kindling ? '已備妥' : '未放') + '　｜　' +
            (fire.isLit ? '燃燒剩餘 ' + Math.ceil(fire.burnTimer) + ' 秒' : '尚未點燃'), ui.dx + 24, ui.dy + 58);
        const tempX = ui.dx + 24, tempY = ui.dy + 76, tempW = ui.dw - 48;
        ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.roundRect(tempX, tempY, tempW, 16, 6); ctx.fill();
        const tempRatio = Math.max(0, Math.min(1, (fire.temperature || 20) / 450));
        ctx.fillStyle = tempRatio > 0.55 ? '#ef4444' : '#fb923c'; ctx.beginPath(); ctx.roundRect(tempX, tempY, tempW * tempRatio, 16, 6); ctx.fill();
        ctx.fillStyle = '#fff7ed'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(Math.round(fire.temperature || 20) + '°C', tempX + tempW / 2, tempY + 12);
        const drawFuelDrop = (rect, icon, title, count, color, locked = false) => {
            ctx.fillStyle = 'rgba(15,23,42,0.86)'; ctx.strokeStyle = locked ? '#475569' : color; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 8); ctx.fill(); ctx.stroke();
            ctx.textAlign = 'center'; ctx.fillStyle = locked ? '#94a3b8' : '#f8fafc'; ctx.font = 'bold 12px sans-serif';
            ctx.fillText(`${icon} ${title}　${count}`, rect.x + rect.w / 2, rect.y + 17, rect.w - 10);
            ctx.fillStyle = '#94a3b8'; ctx.font = '10px sans-serif';
            ctx.fillText(locked ? '已放入足量' : '將背包物品拖曳到此', rect.x + rect.w / 2, rect.y + 34, rect.w - 8);
        };
        drawFuelDrop(ui.wood, '🪵', '木柴', fire.fuelLogs || 0, '#fbbf24');
        drawFuelDrop(ui.tinder, '🌿', '引火物', fire.kindling ? '1/1' : '0/1', '#a3e635', !!fire.kindling);
        drawFuelDrop(ui.charcoal, '⬛', '木炭', fire.fuelCharcoal || 0, '#cbd5e1');
        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('把木材、木炭、引火物拖到燃料欄；生肉或生魚拖到烤架，熱度足夠後烤滿 30 秒。點擊食材可取回。', ui.dx + 24, ui.dy + 166, ui.dw - 48);
        const statusNames = { raw: '生的', cooked: '烤好了', burnt: '燒焦了' };
        for (let i = 0; i < ui.grillSlots.length; i++) {
            const rect = ui.grillSlots[i], slot = fire.grillSlots[i];
            const state = slot?.state || 'empty';
            const accent = state === 'cooked' ? '#4ade80' : state === 'burnt' ? '#ef4444' : state === 'raw' ? '#fb923c' : '#64748b';
            ctx.fillStyle = slot ? 'rgba(51, 35, 25, 0.96)' : 'rgba(15, 23, 42, 0.78)';
            ctx.strokeStyle = accent; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 8); ctx.fill(); ctx.stroke();
            ctx.textAlign = 'center'; ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px sans-serif';
            const itemId = !slot ? null : state === 'burnt' ? 'burnt_food' : state === 'cooked' ? slot.cookedItemId : slot.rawItemId;
            const itemName = itemId ? (ITEMS[itemId]?.name || '食物') : '空格';
            ctx.fillText((i + 1) + '　' + itemName, rect.x + rect.w / 2, rect.y + 28, rect.w - 10);
            ctx.fillStyle = slot ? '#cbd5e1' : '#94a3b8'; ctx.font = '11px sans-serif';
            ctx.fillText(slot ? statusNames[state] : '點擊放入選取食物', rect.x + rect.w / 2, rect.y + 50, rect.w - 10);
            if (slot) {
                const threshold = state === 'raw' ? slot.cookTime : slot.cookTime * 1.7;
                const ratio = Math.max(0, Math.min(1, slot.progress / threshold));
                ctx.fillStyle = '#1e293b'; ctx.fillRect(rect.x + 10, rect.y + 72, rect.w - 20, 6);
                ctx.fillStyle = accent; ctx.fillRect(rect.x + 10, rect.y + 72, (rect.w - 20) * ratio, 6);
                ctx.fillStyle = '#cbd5e1'; ctx.font = '10px sans-serif';
                ctx.fillText(state === 'burnt' ? '點擊取出焦炭' : state === 'cooked' ? '烤好了' : '剩餘 ' + Math.max(0, Math.ceil(threshold - slot.progress)) + ' 秒', rect.x + rect.w / 2, rect.y + 98);
            }
        }
        ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('🎒 背包　｜　拖曳燃料到上方燃料欄，拖曳食材到烤架', ui.dx + 24, ui.dy + 310);
        for (let i = 0; i < ui.inventorySlots.length; i++) {
            const rect = ui.inventorySlots[i], row = Math.floor(i / 9), col = i % 9;
            const item = game.inventory.getSlot(i);
            const active = row === 0 && col === game.input.selectedHotbarIndex;
            ctx.fillStyle = row === 0 ? 'rgba(14,116,144,0.3)' : 'rgba(30,41,59,0.92)';
            ctx.strokeStyle = active ? '#fef08a' : row === 0 ? '#38bdf8' : '#475569';
            ctx.lineWidth = active ? 2 : 1;
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 4); ctx.fill(); ctx.stroke();
            if (item) {
                ArtRenderer.renderItem(ctx, item, rect.x + rect.w / 2, rect.y + rect.h * 0.48, Math.min(32, rect.w * 0.8));
                ctx.fillStyle = '#fef08a'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'right';
                ctx.fillText(item.type === 'weapon' ? '武器' : 'x' + item.count, rect.x + rect.w - 3, rect.y + rect.h - 3);
            } else {
                ctx.fillStyle = '#64748b'; ctx.font = '9px monospace'; ctx.textAlign = 'left';
                ctx.fillText(row === 0 ? '[' + (col + 1) + ']' : String(i + 1), rect.x + 3, rect.y + 10);
            }
        }
        if (game.inventoryDragSource !== null && game.input.isAttackPressed()) {
            const dragged = game.inventory.getSlot(game.inventoryDragSource);
            if (dragged) {
                ctx.globalAlpha = 0.84; ArtRenderer.renderItem(ctx, dragged, game.input.mousePos.x, game.input.mousePos.y, 30);
                ctx.globalAlpha = 1;
            }
        }
        const activeSlot = game.inventory.hotbar[game.input.selectedHotbarIndex];
        const ignition = { lighter: [1, 2], flint: [2.6, 5], fire_drill: [7.5, 22] }[activeSlot?.itemDef?.toolType];
        const canIgnite = !fire.isLit && (fire.fuelLogs > 0 || fire.fuelCharcoal > 0) && fire.kindling > 0 && !!ignition;
        drawButton(ui.ignite, fire.isLit ? '營火燃燒中' : ignition ? '長按右鍵打火' : '裝備打火機、打火石或鑽木取火組', canIgnite, '#fb923c');
        if (fire.igniteProgress > 0 && fire.igniteDuration > 0) {
            const ratio = Math.min(1, fire.igniteProgress / fire.igniteDuration), barX = ui.ignite.x + 10, barY = ui.ignite.y + ui.ignite.h - 7;
            ctx.fillStyle = '#7c2d12'; ctx.fillRect(barX, barY, ui.ignite.w - 20, 4);
            ctx.fillStyle = '#fde68a'; ctx.fillRect(barX, barY, (ui.ignite.w - 20) * ratio, 4);
        }
        ctx.restore();
    }

    static getRetortLayout(W, H) {
        const dw = Math.min(660, W - 32), dh = Math.min(490, H - 24);
        const dx = (W - dw) / 2, dy = (H - dh) / 2;
        return {
            dx, dy, dw, dh,
            close: { x: dx + dw - 94, y: dy + 12, w: 78, h: 28 },
            addWood: { x: dx + 24, y: dy + 190, w: (dw - 58) / 2, h: 48 },
            start: { x: dx + 34 + (dw - 58) / 2, y: dy + 190, w: (dw - 58) / 2, h: 48 },
            takeCharcoal: { x: dx + 24, y: dy + 260, w: (dw - 58) / 2, h: 44 },
            takeGas: { x: dx + 34 + (dw - 58) / 2, y: dy + 260, w: (dw - 58) / 2, h: 44 },
            flare: { x: dx + 54, y: dy + dh - 70, w: dw - 108, h: 46 }
        };
    }

    static renderRetortUI(ctx, game, W, H) {
        const retort = game.retortUI;
        if (!retort) return;
        const ui = this.getRetortLayout(W, H);
        const drawButton = (rect, label, enabled, color) => {
            ctx.fillStyle = enabled ? 'rgba(51,65,85,0.95)' : 'rgba(30,41,59,0.82)';
            ctx.strokeStyle = enabled ? color : '#475569'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = enabled ? '#f8fafc' : '#94a3b8'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 4, rect.w - 12);
        };
        ctx.save();
        ctx.fillStyle = 'rgba(2,6,23,0.78)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(15,23,42,0.98)'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(ui.dx, ui.dy, ui.dw, ui.dh, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 19px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('🛢️ 木材乾餾器', ui.dx + 24, ui.dy + 34);
        ctx.fillStyle = '#cbd5e1'; ctx.font = '13px sans-serif';
        ctx.fillText('木材在營火上乾餾 12 分鐘，取得木炭；木煤氣會持續產生。', ui.dx + 24, ui.dy + 68);
        ctx.fillText('加熱狀態：' + (retort.isHeated ? '營火已點燃，乾餾進行中' : '需要把乾餾器放在已點燃的營火上'), ui.dx + 24, ui.dy + 94);
        ctx.fillText('木煤氣：' + (retort.gasPipeConnected ? '管線已連接，正在收集' : '未接管線，排出後會在空氣中燃燒'), ui.dx + 24, ui.dy + 116);
        ctx.fillText('木材 ' + retort.woodInput + '　木炭 ' + retort.charcoalStored + '　木煤氣 ' + Math.floor(retort.woodGasStored || 0), ui.dx + 24, ui.dy + 140);
        const bar = { x: ui.dx + 24, y: ui.dy + 151, w: ui.dw - 48, h: 10 };
        ctx.fillStyle = '#334155'; ctx.fillRect(bar.x, bar.y, bar.w, bar.h);
        const ratio = retort.isDistilling ? Math.max(0, Math.min(1, retort.distillProgress / retort.distillDuration)) : 0;
        ctx.fillStyle = '#f59e0b'; ctx.fillRect(bar.x, bar.y, bar.w * ratio, bar.h);
        ctx.fillStyle = '#cbd5e1'; ctx.font = '11px sans-serif'; ctx.textAlign = 'right';
        const remain = Math.max(0, retort.distillDuration - retort.distillProgress);
        ctx.fillText(retort.isDistilling ? (retort.isHeated ? `乾餾中 ${Math.floor(remain / 60)} 分 ${Math.ceil(remain % 60)} 秒` : '加熱中斷，等待營火') : '待命', bar.x + bar.w, bar.y + 23);
        drawButton(ui.close, '關閉 (ESC)', true, '#94a3b8');
        drawButton(ui.addWood, '投入木材 x2　(' + game.inventory.getItemCount('wood_plank') + ')', game.inventory.getItemCount('wood_plank') >= 2, '#fbbf24');
        drawButton(ui.start, retort.isDistilling ? '正在乾餾…' : '開始乾餾', !retort.isDistilling && retort.woodInput >= 2 && retort.isHeated, '#f97316');
        drawButton(ui.takeCharcoal, '收取木炭 x' + retort.charcoalStored, retort.charcoalStored > 0, '#cbd5e1');
        drawButton(ui.takeGas, '收集木煤氣 x' + Math.floor(retort.woodGasStored || 0), retort.gasPipeConnected && retort.woodGasStored >= 1, '#38bdf8');
        drawButton(ui.flare, retort.gasPipeConnected ? '管線收集中' : retort.isDistilling ? '木煤氣在空氣中燃燒' : '無管線時木煤氣會逸散燃燒', retort.gasPipeConnected, '#fb923c');
        if (retort.gasFlareProgress > 0) {
            ctx.fillStyle = '#7c2d12'; ctx.fillRect(ui.flare.x + 8, ui.flare.y + ui.flare.h - 6, ui.flare.w - 16, 3);
            ctx.fillStyle = '#fde68a'; ctx.fillRect(ui.flare.x + 8, ui.flare.y + ui.flare.h - 6, (ui.flare.w - 16) * Math.min(1, retort.gasFlareProgress / 1.5), 3);
        }
        ctx.restore();
    }

    static renderHotbarItemTooltip(ctx, game, W, H) {
        const gap = 6, slotSize = Math.min(46, (W - 24 - gap * 8) / 9);
        const startX = (W - (9 * slotSize + 8 * gap)) / 2, startY = H - slotSize - 16;
        const col = Math.floor((game.input.mousePos.x - startX) / (slotSize + gap));
        if (col < 0 || col >= 9 || game.input.mousePos.y < startY || game.input.mousePos.y > startY + slotSize) return;
        if (game.input.mousePos.x - (startX + col * (slotSize + gap)) > slotSize) return;
        const item = game.inventory.hotbar[col];
        if (item) this.renderItemTooltip(ctx, item, game.input.mousePos.x, game.input.mousePos.y, W, H);
    }

    static renderInventoryItemTooltip(ctx, game, W, H) {
        const { gridX, gridY, gap, slotSize } = this.getInventoryLayout(W, H);
        const mx = game.input.mousePos.x, my = game.input.mousePos.y;
        const col = Math.floor((mx - gridX) / (slotSize + gap));
        const row = Math.floor((my - gridY) / (slotSize + gap));
        if (col < 0 || col >= 9 || row < 0 || row >= 4) return;
        if (mx - gridX - col * (slotSize + gap) > slotSize || my - gridY - row * (slotSize + gap) > slotSize) return;
        const item = game.inventory.getSlot(row * 9 + col);
        if (item) this.renderItemTooltip(ctx, item, mx, my, W, H);
    }

    static getInventoryLayout(W, H) {
        const dw = Math.min(1000, W - 32), dh = Math.min(700, H - 24);
        const dx = (W - dw) / 2, dy = (H - dh) / 2;
        const gap = 6;
        const slotSize = Math.max(30, Math.min(64, (dh - 362) / 4, (dw - 44 - gap * 8) / 9));
        const gridY = dy + 326;
        const gridX = dx + (dw - (slotSize * 9 + gap * 8)) / 2;
        return {
            dx, dy, dw, dh, gap, slotSize, gridX, gridY,
            categoriesY: dy + 48,
            recipesY: dy + 84,
            recipeCardH: 46,
            recipeGap: 4,
            recipeColW: (dw - 58) / 2,
            recipeRows: Math.max(1, Math.floor((gridY - dy - 90) / 50))
        };
    }

    static getWeaponBenchLayout(W, H) {
        const base = this.getInventoryLayout(W, H), y = base.recipesY;
        const recipeW = Math.min(280, Math.max(210, Math.floor(base.dw * 0.28)));
        const modsW = Math.min(258, Math.max(218, Math.floor(base.dw * 0.26)));
        const previewX = base.dx + recipeW + 28;
        const previewW = base.dw - recipeW - modsW - 52;
        const modsX = base.dx + base.dw - modsW - 12;
        return {
            recipe: { x: base.dx + 18, y, w: recipeW - 10, h: base.gridY - y - 8 },
            panel: { x: previewX, y, w: previewW, h: Math.min(234, base.gridY - y - 8) },
            modsPanel: { x: modsX, y, w: modsW, h: Math.min(234, base.gridY - y - 8) },
            mods: Array.from({ length: 4 }, (_, i) => ({ x: modsX + 8, y: y + 42 + i * 43, w: modsW - 16, h: 36 }))
        };
    }

    static renderWeaponBenchPanel(ctx, game, W, H) {
        const ui = this.getWeaponBenchLayout(W, H);
        const key = game.weaponBenchSelection || 'PISTOL', baseWeapon = WEAPONS[key] || null;
        const selectedSlot = Array.from({ length: game.inventory.maxSlots }, (_, i) => game.inventory.getSlot(i))
            .find(slot => slot?.type === 'weapon' && slot.id === ({ PISTOL: 'pistol', SHOTGUN: 'shotgun', RIFLE: 'rifle', CROSSBOW: 'crossbow' }[key]));
        const weapon = selectedSlot?.weaponDef || baseWeapon;
        const mods = selectedSlot?.weaponDef.attachments || [];
        const base = { PISTOL: '9mm 廢土手槍', SHOTGUN: '短管霰彈槍', RIFLE: '廢土長槍', CROSSBOW: '反曲十字弓' }[key];
        const recipe = CRAFTING_RECIPES.find(entry => entry.outputItem?.weaponKey === key);
        const materials = recipe?.materials.map(entry => `${ITEMS[entry.itemId]?.name || entry.itemId} ${game.inventory.getItemCount(entry.itemId)}/${entry.count}`).join('　') || '—';
        ctx.save(); ctx.fillStyle = 'rgba(15,23,42,0.97)'; ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(ui.panel.x, ui.panel.y, ui.panel.w, ui.panel.h, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(15,23,42,0.97)'; ctx.strokeStyle = '#a78bfa';
        ctx.beginPath(); ctx.roundRect(ui.modsPanel.x, ui.modsPanel.y, ui.modsPanel.w, ui.modsPanel.h, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#e9d5ff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('廢土武器展示', ui.panel.x + ui.panel.w / 2, ui.panel.y + 20);
        ctx.fillStyle = '#c4b5fd'; ctx.textAlign = 'left'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('武器改裝', ui.modsPanel.x + 10, ui.modsPanel.y + 22);
        const cx = ui.panel.x + ui.panel.w / 2, cy = ui.panel.y + 95;
        const scale = Math.min(2.05, Math.max(1.35, ui.panel.w / 160));
        ctx.save(); ctx.translate(cx, cy); ctx.scale(scale, scale);
        ctx.fillStyle = '#5b4636'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
        if (key === 'CROSSBOW') {
            ctx.beginPath(); ctx.moveTo(-78, -17); ctx.lineTo(0, 0); ctx.lineTo(-78, 17); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-55, 0); ctx.lineTo(76, 0); ctx.stroke();
            ctx.fillStyle = '#64748b'; ctx.fillRect(-12, -5, 56, 10); ctx.fillStyle = '#92400e'; ctx.fillRect(-28, 3, 12, 23);
        } else {
            const longGun = key === 'RIFLE' || key === 'SHOTGUN';
            const length = key === 'RIFLE' ? 105 : key === 'SHOTGUN' ? 90 : 58;
            ctx.fillStyle = '#4b5563'; ctx.fillRect(-length / 2, -6, length, 12);
            ctx.fillStyle = '#783c2f'; ctx.fillRect(-length / 2 - 10, -8, 20, 16);
            ctx.fillStyle = '#7c2d12'; ctx.fillRect(-length / 2 + 9, 3, 12, 26);
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(length / 2 - 5, -3, 12, 6);
            if (longGun) { ctx.fillStyle = '#334155'; ctx.fillRect(-length / 2 - 18, -4, 18, 8); }
        }
        if (mods.includes('scope')) { ctx.fillStyle = '#38bdf8'; ctx.fillRect(-16, -17, 30, 7); ctx.fillRect(-8, -22, 13, 5); }
        if (mods.includes('suppressor')) { ctx.fillStyle = '#1e293b'; ctx.fillRect(42, -5, 24, 10); }
        if (mods.includes('extended_mag')) { ctx.fillStyle = '#64748b'; ctx.fillRect(-4, 5, 10, 22); }
        if (mods.includes('reinforced_stock')) { ctx.fillStyle = '#f59e0b'; ctx.fillRect(-58, -10, 10, 20); }
        ctx.restore();
        ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(base, cx, ui.panel.y + 157, ui.panel.w - 16);
        ctx.fillStyle = '#cbd5e1'; ctx.font = '11px sans-serif';
        ctx.fillText(weapon ? `傷害 ${weapon.damage}　射程 ${Math.round(weapon.range)}　彈匣 ${weapon.magSize || 0}` : '', cx, ui.panel.y + 177, ui.panel.w - 16);
        ctx.fillStyle = '#fde68a'; ctx.font = '10px sans-serif';
        ctx.fillText(`製作材料（現有/需求）：${materials}`, cx, ui.panel.y + 202, ui.panel.w - 18);
        const names = ['瞄準鏡（廢金屬 x2）', '消音器（廢金屬 x3／零件 x1）', '擴充彈匣（廢金屬 x3）', '強化槍托（廢金屬 x2）'];
        ui.mods.forEach((rect, i) => {
            ctx.fillStyle = mods.includes(['scope', 'suppressor', 'extended_mag', 'reinforced_stock'][i]) ? '#166534' : '#334155';
            ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 4); ctx.fill();
            ctx.fillStyle = '#e2e8f0'; ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
            ctx.fillText((mods.includes(['scope', 'suppressor', 'extended_mag', 'reinforced_stock'][i]) ? '✓ 已裝 ' : '+ ') + names[i], rect.x + 6, rect.y + 22, rect.w - 12);
        });
        ctx.restore();
    }

    static renderItemTooltip(ctx, item, x, y, W, H) {
        const def = item.itemDef;
        const weapon = item.type === 'weapon' ? item.weaponDef : null;
        const lines = [];
        const categoryNames = { food: '食物', drink: '飲品', medical: '醫療', ammo: '彈藥', material: '材料', seed: '種子', deployable: '可部署物', tool: '工具' };
        lines.push(`類別：${weapon ? (weapon.type === 'ranged' ? '槍械武器' : '近戰武器') : categoryNames[def?.category] || '物品'}`);
        if (def?.desc) lines.push(def.desc);
        if (item.count !== undefined) lines.push(`持有數量：${item.count}`);
        if (weapon) {
            lines.push(`傷害：${weapon.damage}　攻擊距離：${weapon.range}`);
            lines.push(`${weapon.type === 'ranged' ? '射擊間隔' : '攻擊間隔'}：${weapon.fireRate || weapon.cooldown} 秒　擊退：${weapon.knockback || 0}`);
            if (weapon.type === 'ranged') lines.push(`彈匣：${item.loadedAmmo}/${weapon.magSize}　換彈：${weapon.reloadTime} 秒`);
        }
        if (def?.healHunger) lines.push(`飽食：+${def.healHunger}`);
        if (def?.healThirst) lines.push(`水分：+${def.healThirst}`);
        if (def?.healHealth) lines.push(`生命：+${def.healHealth}`);
        if (def?.healStamina) lines.push(`體力：+${def.healStamina}`);
        if (def?.toolType) {
            const toolName = { axe: '伐木', pickaxe: '採石', hoe: '農耕' }[def.toolType] || def.toolType;
            const efficiency = def.toolType === 'hoe' ? def.farmSpeed : def.harvestSpeed;
            if (efficiency) lines.push(`工具用途：${toolName}　效率：${efficiency}×`);
            else lines.push(`工具用途：${toolName}`);
            const toolDamage = { axe: 30, pickaxe: 36, wrench: 28, welding_torch: 40, hoe: 20, spear: 32, bow: 18, saw: 25, torch: 16 }[def.toolType];
            if (toolDamage) lines.push(`近戰傷害：${toolDamage}`);
            if (def.toolType === 'spear') lines.push('蓄力投擲傷害：24–70');
            if (def.toolType === 'bow') lines.push('蓄力箭矢傷害：20–68');
        }
        if (item.id === 'stone') lines.push('投擲傷害：42（滿蓄力）');
        if (def?.amountPerBox) lines.push(`每盒彈藥：${def.amountPerBox} 發`);
        ctx.save(); ctx.font = '12px sans-serif';
        const width = 250, height = 30 + lines.length * 17;
        const boxX = Math.max(8, Math.min(W - width - 8, x + 16));
        const boxY = y + height + 20 <= H ? y + 16 : Math.max(8, y - height - 16);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.97)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(boxX, boxY, width, height, 7); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 14px sans-serif';
        ctx.fillText(weapon?.name || def?.name || item.id, boxX + 12, boxY + 21, width - 24);
        ctx.font = '11px sans-serif';
        lines.forEach((line, index) => {
            ctx.fillStyle = index === 1 && def?.desc ? '#cbd5e1' : '#94a3b8';
            ctx.fillText(line, boxX + 12, boxY + 40 + index * 17, width - 24);
        });
        ctx.restore();
    }

    /**
     * 左上角生存指標 (生命、飽食、水分、體力與體溫)
     */
    static renderSurvivalBars(ctx, player) {
        ctx.save();
        const startX = 16;
        const startY = 16;
        const barW = 160;
        const barH = 12;
        const spacing = 19;

        // 半透明背景框
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(startX - 6, startY - 6, barW + 72, spacing * 5 + 14, 6);
        ctx.fill();
        ctx.stroke();

        const drawBar = (label, current, max, color, y, icon) => {
            ctx.fillStyle = '#cbd5e1';
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(`${icon} ${label}`, startX, y + 10);

            // 底條
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(startX + 58, y, barW, barH);

            // 數值條
            const ratio = Math.max(0, Math.min(1, current / max));
            ctx.fillStyle = color;
            ctx.fillRect(startX + 58, y, barW * ratio, barH);

            // 數值文字
            ctx.fillStyle = '#ffffff';
            ctx.font = '10px monospace';
            ctx.textAlign = 'right';
            ctx.fillText(`${Math.ceil(current)}/${max}`, startX + 58 + barW - 4, y + 9.5);
        };

        // 生命值 (低血量紅閃)
        const isLowHp = player.health <= 25;
        const hpColor = isLowHp ? (Date.now() % 400 < 200 ? '#ef4444' : '#7f1d1d') : '#ef4444';
        drawBar('生命', player.health, 100, hpColor, startY, '❤️');

        // 飽食度
        drawBar('飽食', player.hunger, 100, '#f59e0b', startY + spacing, '🍖');

        // 水分值
        drawBar('水分', player.thirst, 100, '#0284c7', startY + spacing * 2, '💧');

        // 體力耐力
        drawBar('體力', player.stamina, SURVIVAL_CONFIG.MAX_STAMINA, '#22c55e', startY + spacing * 3, '⚡');
        const tempColor = player.bodyTemperature < 25 || player.bodyTemperature > 90 ? '#38bdf8' : '#fb923c';
        drawBar('體溫', player.bodyTemperature, 100, tempColor, startY + spacing * 4, '🌡️');

        ctx.restore();
    }

    /**
     * 上方中央日夜生存時鐘、階段指示與突發屍潮警報
     */
    static renderDayNightBanner(ctx, zm, timeSystem, W) {
        ctx.save();
        const centerX = W / 2;

        if (zm && zm.isHordeActive) {
            // 屍潮突發圍攻中 (赤紅呼吸光效)
            const pulse = 0.75 + 0.25 * Math.sin(Date.now() / 150);
            ctx.fillStyle = `rgba(185, 28, 28, ${pulse})`;
            ctx.beginPath();
            ctx.roundRect(centerX - 170, 14, 340, 36, 6);
            ctx.fill();
            ctx.strokeStyle = '#fca5a5';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#ffffff';
            ctx.font = '900 15px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`🚨 屍潮夜襲圍攻中！狂暴剩餘: ${Math.ceil(zm.hordeDurationTimer)}s 🚨`, centerX, 37);

        } else if (timeSystem) {
            const period = timeSystem.getPeriodInfo();
            const timeStr = timeSystem.getFormattedTime();
            const dayStr = `DAY ${timeSystem.currentDay}`;

            // 根據日夜狀態設定不同色系風格
            let bgFill = 'rgba(15, 23, 42, 0.88)';
            let borderStroke = '#38bdf8';
            if (timeSystem.isNight()) {
                bgFill = 'rgba(30, 10, 15, 0.92)';
                borderStroke = '#ef4444';
            } else if (timeSystem.isDusk()) {
                bgFill = 'rgba(40, 20, 10, 0.9)';
                borderStroke = '#f59e0b';
            } else if (timeSystem.isDawn()) {
                bgFill = 'rgba(10, 30, 25, 0.9)';
                borderStroke = '#34d399';
            }

            const bannerW = 320;
            ctx.fillStyle = bgFill;
            ctx.strokeStyle = borderStroke;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(centerX - bannerW / 2, 14, bannerW, 36, 6);
            ctx.fill();
            ctx.stroke();

            // 上排：天數、圖示與時鐘
            ctx.font = 'bold 14px monospace';
            ctx.fillStyle = period.color;
            ctx.textAlign = 'center';
            ctx.fillText(`${period.icon} ${dayStr}  ${timeStr}`, centerX, 30);

            // 下排：當前晝夜情境提示
            ctx.font = '11px sans-serif';
            ctx.fillStyle = '#cbd5e1';
            ctx.fillText(period.statusText, centerX, 44);

        } else {
            // 平常備援顯示
            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
            ctx.beginPath();
            ctx.roundRect(centerX - 120, 14, 240, 26, 4);
            ctx.fill();
            ctx.fillStyle = '#94a3b8';
            ctx.font = 'bold 11px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('末日求生進行中', centerX, 31);
        }

        ctx.restore();
    }

    /**
     * 右上角生存存活時間與擊殺數
     */
    static renderStats(ctx, game, W) {
        ctx.save();
        const boxW = 170;
        const boxX = W - boxW - 16;
        const boxY = 16;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, 58, 6);
        ctx.fill();
        ctx.stroke();

        const minutes = Math.floor(game.gameTime / 60).toString().padStart(2, '0');
        const seconds = Math.floor(game.gameTime % 60).toString().padStart(2, '0');

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`⏱️ 存活時間: ${minutes}:${seconds}`, boxX + 10, boxY + 20);

        ctx.fillStyle = '#f87171';
        ctx.fillText(`💀 擊殺喪屍: ${game.kills}`, boxX + 10, boxY + 36);

        ctx.fillStyle = '#fef08a';
        ctx.fillText(`⭐ 生存評分: ${game.score}`, boxX + 10, boxY + 51);

        ctx.restore();
    }

    /**
     * 底部 1~9 快捷欄 (Hotbar)
     */
    static renderHotbar(ctx, inventory, selectedIndex, W, H) {
        ctx.save();
        const gap = 6;
        const slotSize = Math.min(46, (W - 24 - gap * 8) / 9);
        const totalW = 9 * slotSize + 8 * gap;
        const startX = (W - totalW) / 2;
        const startY = H - slotSize - 16;

        // 即時顯示目前選取的物品名稱，方便滾輪切換時確認。
        const activeSlot = inventory.hotbar[selectedIndex];
        {
            const weapon = activeSlot?.type === 'weapon' ? activeSlot.weaponDef : null;
            const itemName = weapon?.name || activeSlot?.itemDef?.name || '空快捷欄';
            const itemIcon = weapon ? '⚔️' : activeSlot?.itemDef?.icon || '▫️';
            const details = weapon?.type === 'ranged'
                ? `　彈藥 ${activeSlot.loadedAmmo}/${weapon.magSize}（備彈 ${inventory.getItemCount(weapon.ammoType)}）[R 換彈]`
                : activeSlot?.type === 'item' ? `　持有 x${activeSlot.count}` : '';
            ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
            ctx.strokeStyle = activeSlot ? '#38bdf8' : '#475569';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(startX, startY - 28, totalW, 22, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#e0f2fe';
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${itemIcon} 快捷欄 ${selectedIndex + 1}　${itemName}${details}`, W / 2, startY - 13, totalW - 12);
        }

        // 繪製第一排 9 個快捷槽位
        for (let i = 0; i < inventory.hotbarSlots; i++) {
            const sx = startX + i * (slotSize + gap);
            const isSelected = i === selectedIndex;
            const slot = inventory.hotbar[i];

            // 槽位背景
            ctx.fillStyle = isSelected ? 'rgba(30, 41, 59, 0.95)' : 'rgba(15, 23, 42, 0.85)';
            ctx.strokeStyle = isSelected ? '#38bdf8' : '#334155';
            ctx.lineWidth = isSelected ? 2.5 : 1;
            ctx.beginPath();
            ctx.roundRect(sx, startY, slotSize, slotSize, 6);
            ctx.fill();
            ctx.stroke();

            // 快捷數字鍵提示 [1~9]
            ctx.fillStyle = isSelected ? '#38bdf8' : '#64748b';
            ctx.font = 'bold 10px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`[${i + 1}]`, sx + 4, startY + 12);

            // 繪製槽內物品或武器
            if (slot) {
                if (slot.type === 'weapon') {
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '10px sans-serif';
                    ctx.textAlign = 'center';
                    // 簡短名稱
                    const shortName = slot.weaponDef.id === 'fists' ? '空手' : (slot.weaponDef.id === 'pistol' ? '手槍' : slot.weaponDef.name);
                    ctx.fillText(shortName, sx + slotSize / 2, startY + slotSize / 2 + 5);

                    if (slot.weaponDef.type === 'ranged') {
                        ctx.fillStyle = '#38bdf8';
                        ctx.font = '9px monospace';
                        ctx.fillText(`${slot.loadedAmmo}`, sx + slotSize - 8, startY + slotSize - 4);
                    }
                } else if (slot.type === 'item') {
                    ArtRenderer.renderItem(ctx, slot, sx + slotSize / 2, startY + slotSize / 2, Math.min(27, slotSize * 0.76));

                    // 堆疊數量
                    ctx.fillStyle = '#fef08a';
                    ctx.font = 'bold 10px monospace';
                    ctx.textAlign = 'right';
                    ctx.fillText(`x${slot.count}`, sx + slotSize - 4, startY + slotSize - 4);
                }
            }
        }

        ctx.restore();
    }

    /**
     * 畫面操作引導與作者標記
     */
    static renderHelpGuide(ctx, W, H, game = null) {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'left';
        const selectedTool = game?.inventory.hotbar[game.input.selectedHotbarIndex]?.itemDef?.toolType;
        const hoeHint = selectedTool === 'hoe' ? '左鍵開墾草地' : '選鋤頭+左鍵開墾';
        ctx.fillText(`[WASD]移動 | [Shift]衝刺 | [空白]翻滾 | [E]搜刮/背包 | [G]生存指南/成就 | 走上樓梯換層 | [M]地圖 | 右鍵使用/種植/放置 | ${hoeHint} | [B]拒馬 | [1~9]/滾輪選快捷欄`, 16, H - 16);

        // 右下角作者署名
        ctx.textAlign = 'right';
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('作者：郭人華・陳彥竹・劉澈', W - 16, H - 16);
        ctx.restore();
    }

    static getMapColor(tile) {
        const colors = {
            [TILE_TYPES.ROAD]: '#52525b', [TILE_TYPES.SIDEWALK]: '#d1d5db',
            [TILE_TYPES.CONCRETE]: '#e5e7eb',
            [TILE_TYPES.GRASS_RUBBLE]: '#57534e', [TILE_TYPES.STORE_FLOOR]: '#0284c7',
            [TILE_TYPES.CLINIC_FLOOR]: '#0d9488', [TILE_TYPES.POLICE_FLOOR]: '#475569',
            [TILE_TYPES.WORKSHOP_FLOOR]: '#92400e', [TILE_TYPES.RESIDENTIAL_FLOOR]: '#9a3412',
            [TILE_TYPES.MILITARY_FLOOR]: '#1e293b', [TILE_TYPES.PLAZA_PAVER]: '#64748b',
            [TILE_TYPES.WALL]: '#cbd5e1', [TILE_TYPES.DOORWAY]: '#f59e0b',
            [TILE_TYPES.CLOSED_DOOR]: '#78350f',
            [TILE_TYPES.SUBURB_LAWN]: '#3f7a39', [TILE_TYPES.SUBURB_FLOOR]: '#a16207',
            [TILE_TYPES.CITY_PARK]: '#43804c',
            [TILE_TYPES.DIRT_PATH]: '#8b6b43', [TILE_TYPES.FARMLAND_SOIL]: '#72512b',
            [TILE_TYPES.WET_SOIL]: '#25636b', [TILE_TYPES.FOREST_FLOOR]: '#245b35',
            [TILE_TYPES.RIVER]: '#0284c7', [TILE_TYPES.RIVER_BANK]: '#b8a17b',
            [TILE_TYPES.CANAL_BANK]: '#64748b', [TILE_TYPES.RIVER_BRIDGE]: '#38bdf8',
            [TILE_TYPES.WASTELAND]: '#8b7750', [TILE_TYPES.BRIDGE]: '#d6a45b', [TILE_TYPES.TREE]: '#14532d',
            [TILE_TYPES.ROCK]: '#94a3b8', [TILE_TYPES.GRASSLAND]: '#65a30d',
            [TILE_TYPES.CAR_WRECK]: '#b45309', [TILE_TYPES.INDUSTRIAL_MACHINE]: '#64748b',
            [TILE_TYPES.LAKE]: '#0ea5e9', [TILE_TYPES.OCEAN]: '#075985',
            [TILE_TYPES.MOUNTAIN]: '#94a3b8', [TILE_TYPES.DESERT]: '#d6ad62',
            [TILE_TYPES.STAIRS]: '#f59e0b',
            [TILE_TYPES.SNOW]: '#e0f2fe', [TILE_TYPES.SAND_CITY_FLOOR]: '#c2a16b'
        };
        return colors[tile] || '#334155';
    }

    static renderMiniMap(ctx, game, W) {
        const size = 184, x0 = W - size - 16, y0 = 82, range = 16;
        ctx.save();
        ctx.fillStyle = 'rgba(2, 6, 23, 0.88)'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(x0 - 5, y0 - 5, size + 10, size + 43, 8); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(x0, y0, size, size, 4); ctx.clip();
        const cell = size / (range * 2 + 1), startX = Math.floor(game.player.x) - range, startY = Math.floor(game.player.y) - range;
        for (let x = 0; x <= range * 2; x++) for (let y = 0; y <= range * 2; y++) {
            const wx = startX + x, wy = startY + y;
            if (!game.cityMap.isExplored(wx, wy, game.player.floorLevel || 0)) continue;
            ctx.fillStyle = this.getMapColor(game.cityMap.grid[wx]?.[wy]);
            ctx.fillRect(x0 + x * cell, y0 + y * cell, Math.ceil(cell), Math.ceil(cell));
        }

        // Buildings are deliberately opaque on the map: reveal only their footprint.
        for (const building of game.cityMap.buildings) {
            for (let wx = Math.max(startX, building.x1); wx <= Math.min(startX + range * 2, building.x2); wx++) {
                for (let wy = Math.max(startY, building.y1); wy <= Math.min(startY + range * 2, building.y2); wy++) {
                    if (!game.cityMap.isExplored(wx, wy, game.player.floorLevel || 0)) continue;
                    ctx.fillStyle = '#64748b';
                    ctx.fillRect(x0 + (wx - startX) * cell, y0 + (wy - startY) * cell, Math.ceil(cell), Math.ceil(cell));
                }
            }
        }

        if (false) { // House interiors and room contents are intentionally not mapped.
        // Show discovered floor-plan rooms and loot points inside buildings.
        const exploredLootByRoom = new Map();
        for (const container of game.cityMap.containers) {
            const wx = Math.round(container.x), wy = Math.round(container.y);
            if (!game.cityMap.isExplored(wx, wy, game.player.floorLevel || 0)) continue;
            const roomId = game.cityMap.roomIndex?.[wx]?.[wy];
            if (!roomId) continue;
            if (!exploredLootByRoom.has(roomId)) exploredLootByRoom.set(roomId, []);
            exploredLootByRoom.get(roomId).push(container);
        }
        for (const building of game.cityMap.buildings) {
            if (building.x2 < startX || building.x1 > startX + range * 2 ||
                building.y2 < startY || building.y1 > startY + range * 2) continue;
            const rooms = new Map();
            for (let wx = building.x1 + 1; wx < building.x2; wx++) for (let wy = building.y1 + 1; wy < building.y2; wy++) {
                if (!game.cityMap.isExplored(wx, wy, game.player.floorLevel || 0)) continue;
                const roomId = game.cityMap.roomIndex?.[wx]?.[wy];
                if (!roomId) continue;
                if (!rooms.has(roomId)) rooms.set(roomId, { x: 0, y: 0, count: 0 });
                const room = rooms.get(roomId); room.x += wx; room.y += wy; room.count++;
                const mx = x0 + (wx - startX) * cell, my = y0 + (wy - startY) * cell;
                const roomNumber = Number(roomId.split(':').pop()) || 0;
                ctx.fillStyle = roomNumber % 2 ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.12)';
                ctx.fillRect(mx, my, Math.ceil(cell), Math.ceil(cell));
            }
            if (!rooms.size) continue;
            const label = /醫院|診所/.test(building.name) ? '醫' : /超市|商場|商店/.test(building.name) ? '商' :
                /警|消防/.test(building.name) ? '警' : /工廠|維修|機具|武器庫/.test(building.name) ? '工' :
                /基地|軍/.test(building.name) ? '軍' : /公寓|住宅|宿舍|小屋/.test(building.name) ? '住' : '建';
            const roomsSorted = [...rooms.entries()].sort((a, b) => a[0].localeCompare(b[0]));
            for (let index = 0; index < roomsSorted.length; index++) {
                const [roomId, room] = roomsSorted[index];
                const wx = room.x / room.count, wy = room.y / room.count;
                const px = x0 + (wx - startX + 0.5) * cell, py = y0 + (wy - startY + 0.5) * cell;
                const roomContainers = exploredLootByRoom.get(roomId) || [];
                if (roomContainers.length) {
                    const lootIds = roomContainers.flatMap(container => (container.lootPool || []).map(entry => entry.itemId || ''));
                    const markerColor = lootIds.some(id => /food|corn|wheat|water|berry|fish|pumpkin/.test(id)) ? '#facc15' :
                        lootIds.some(id => /bandage|medicine|antibiotic/.test(id)) ? '#4ade80' :
                        lootIds.some(id => /ammo|pistol|rifle|weapon|knife/.test(id)) ? '#fb7185' : '#38bdf8';
                    ctx.fillStyle = markerColor;
                    for (const container of roomContainers) {
                        const lootX = x0 + (container.x - startX + 0.5) * cell;
                        const lootY = y0 + (container.y - startY + 0.5) * cell;
                        ctx.beginPath(); ctx.arc(lootX, lootY, Math.max(1.8, cell * 0.28), 0, Math.PI * 2); ctx.fill();
                    }
                }
                if (index === 0) {
                    ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fillRect(px - cell * 0.65, py - cell * 0.65, cell * 1.3, cell * 1.3);
                    ctx.fillStyle = '#fff'; ctx.font = `bold ${Math.max(6, cell * 1.1)}px sans-serif`;
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, px, py);
                } else {
                    ctx.fillStyle = 'rgba(15,23,42,0.82)'; ctx.fillRect(px - cell * 0.45, py - cell * 0.45, cell * 0.9, cell * 0.9);
                    ctx.fillStyle = '#e2e8f0'; ctx.font = `bold ${Math.max(5, cell * 0.8)}px sans-serif`;
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(String(Number(roomId.split(':').pop()) + 1), px, py);
                }
            }
        }
        for (const prop of game.cityMap.scenery) {
            if (!['collapsed_building', 'damaged_house'].includes(prop.type) ||
                !game.cityMap.isExplored(Math.round(prop.x), Math.round(prop.y), game.player.floorLevel || 0)) continue;
            const px = x0 + (prop.x - startX + 0.5) * cell, py = y0 + (prop.y - startY + 0.5) * cell;
            ctx.fillStyle = prop.type === 'collapsed_building' ? '#f97316' : '#fbbf24';
            ctx.fillRect(px - 2, py - 2, 4, 4);
        }
        }
        for (const building of game.cityMap.buildings) {
            for (let wx = Math.max(startX, building.x1); wx <= Math.min(startX + range * 2, building.x2); wx++) {
                for (let wy = Math.max(startY, building.y1); wy <= Math.min(startY + range * 2, building.y2); wy++) {
                    if (!game.cityMap.isExplored(wx, wy, game.player.floorLevel || 0)) continue;
                    ctx.fillStyle = '#64748b';
                    ctx.fillRect(x0 + (wx - startX) * cell, y0 + (wy - startY) * cell, Math.ceil(cell), Math.ceil(cell));
                }
            }
        }
        ctx.fillStyle = '#f43f5e'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(x0 + (game.player.x - startX + 0.5) * cell, y0 + (game.player.y - startY + 0.5) * cell, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#cbd5e1'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('N  •  [M] 開啟已探索地圖', x0 + size / 2, y0 + size + 15);
        ctx.font = '8px sans-serif';
        ctx.fillStyle = '#facc15'; ctx.fillText('●食', x0 + 28, y0 + size + 29);
        ctx.fillStyle = '#4ade80'; ctx.fillText('●醫', x0 + 72, y0 + size + 29);
        ctx.fillStyle = '#fb7185'; ctx.fillText('●武', x0 + 116, y0 + size + 29);
        ctx.fillStyle = '#38bdf8'; ctx.fillText('●料', x0 + 160, y0 + size + 29);
    }

    static renderWorldMap(ctx, game, W, H) {
        ctx.save();
        ctx.fillStyle = 'rgba(2, 6, 23, 0.95)'; ctx.fillRect(0, 0, W, H);
        const marginX = 46, marginY = 54;
        const cell = Math.min((W - marginX * 2) / game.cityMap.cols, (H - marginY * 2) / game.cityMap.rows);
        const mapW = cell * game.cityMap.cols, mapH = cell * game.cityMap.rows;
        const x0 = (W - mapW) / 2, y0 = (H - mapH) / 2;
        ctx.fillStyle = '#0f172a'; ctx.fillRect(x0, y0, mapW, mapH);
        for (const key of game.cityMap.exploredTiles) {
            const [wx, wy, floor = 0] = key.split(',').map(Number);
            if (floor !== (game.player.floorLevel || 0)) continue;
            ctx.fillStyle = this.getMapColor(game.cityMap.grid[wx]?.[wy]);
            ctx.fillRect(x0 + wx * cell, y0 + wy * cell, Math.max(1, cell + 0.15), Math.max(1, cell + 0.15));
        }
        ctx.fillStyle = '#fb7185'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x0 + (game.player.x + 0.5) * cell, y0 + (game.player.y + 0.5) * cell, Math.max(4, cell * 2), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(`已探索地圖｜${(game.player.floorLevel || 0) + 1} 樓　—　[M] 或 [ESC] 返回遊戲`, W / 2, Math.max(28, y0 - 18));
        ctx.restore();
    }

    /**
     * 遊戲開場介紹介面
     */
    static getStartMenuButtons(W, H, game) {
        const cx = W / 2, w = Math.min(360, W - 48), h = 44, gap = 10;
        const x = cx - w / 2, top = H / 2 - (game.menuPage === 'settings' ? 155 : game.menuPage === 'saves' ? 100 : 120);
        if (game.menuPage === 'settings') {
            return [
                ...[['up','前進'],['down','後退'],['left','左移'],['right','右移'],['interact','互動／背包'],['map','地圖'],['dodge','翻滾'],['reload','裝彈']].map(([key,label],i)=>({ id:`bind:${key}`, label:`${label}　[${game.input.bindings[key] === ' ' ? '空白鍵' : game.input.bindings[key].toUpperCase()}]`, rect:{x,y:top+i*(h+6),w,h:38} })),
                { id:'back', label:'返回主選單', rect:{x,y:H/2+194,w,h} }
            ];
        }
        if (game.menuPage === 'saves') {
            return [
                ...[1, 2, 3].map((slot, index) => {
                    const saved = game.saveSlots?.[slot - 1];
                    const day = saved?.data?.time?.day || Math.floor((saved?.data?.gameTime || 0) / 1200) + 1;
                    return { id:`slot:${slot}`, label:saved ? `存檔 ${slot}｜第 ${day} 天｜點擊載入` : `空存檔 ${slot}｜點擊建立新世界`, rect:{x,y:top+index*(h+12),w,h:48} };
                }),
                { id:'back', label:'返回主選單', rect:{x,y:H/2+118,w,h} }
            ];
        }
        return [
            { id:'mode', label:`遊戲模式：${game.startMode === 'developer' ? '開發者模式' : '生存模式'}　點擊切換`, rect:{x,y:top,w,h} },
            { id:'lives', label:`生存規則：${game.survivalLives === 'one' ? '一命模式' : '多命模式（無限復活）'}　點擊切換`, rect:{x,y:top+h+gap,w,h} },
            { id:'new', label:'建立新世界', rect:{x,y:top+(h+gap)*2,w,h} },
            { id:'continue', label:game.hasSavedWorld ? `繼續存檔 ${game.currentSaveSlot}` : '目前沒有世界存檔', rect:{x,y:top+(h+gap)*3,w,h,disabled:!game.hasSavedWorld} },
            { id:'saves', label:'管理多個存檔', rect:{x,y:top+(h+gap)*4,w,h} },
            { id:'settings', label:'按鍵設定', rect:{x,y:top+(h+gap)*5,w,h} }
        ];
    }

    static getPauseButtons(W, H, game) {
        const w = Math.min(360, W - 48), h = 42, x = (W - w) / 2;
        if (game.pausePage === 'settings') {
            const top = H / 2 - 186;
            return [
                ...[['up','前進'],['down','後退'],['left','左移'],['right','右移'],['interact','互動／背包'],['map','地圖'],['dodge','翻滾'],['reload','裝彈']]
                    .map(([key,label],i)=>({ id:`bind:${key}`, label:`${label}　[${game.input.bindings[key] === ' ' ? '空白鍵' : game.input.bindings[key].toUpperCase()}]`, rect:{x,y:top+i*43,w,h:36} })),
                { id:'back', label:'返回暫停選單', rect:{x,y:H / 2 + 173,w,h} }
            ];
        }
        const top = H / 2 - 35;
        return [
            { id:'resume', label:'繼續遊戲', rect:{x,y:top,w,h} },
            { id:'save-exit', label:'儲存並退出到主選單', rect:{x,y:top+h+10,w,h} },
            { id:'settings', label:'修改鍵位', rect:{x,y:top+(h+10)*2,w,h} }
        ];
    }

    static renderPauseScreen(ctx, W, H, game) {
        ctx.save();
        ctx.fillStyle = 'rgba(2, 6, 23, 0.84)'; ctx.fillRect(0, 0, W, H);
        ctx.textAlign = 'center'; ctx.fillStyle = '#f8fafc'; ctx.font = '900 32px sans-serif';
        ctx.fillText(game.pausePage === 'settings' ? '按鍵設定' : '遊戲暫停', W / 2, H / 2 - (game.pausePage === 'settings' ? 215 : 94));
        if (game.pausePage === 'main') {
            ctx.fillStyle = '#94a3b8'; ctx.font = '14px sans-serif';
            ctx.fillText('按 ESC 可繼續遊戲；遊戲時間已暫停。', W / 2, H / 2 - 65);
        }
        for (const button of this.getPauseButtons(W, H, game)) {
            const {x,y,w,h} = button.rect;
            const hovering = game.input.mousePos.x >= x && game.input.mousePos.x <= x+w && game.input.mousePos.y >= y && game.input.mousePos.y <= y+h;
            ctx.fillStyle = hovering ? '#1d4ed8' : '#172554';
            ctx.strokeStyle = hovering ? '#93c5fd' : '#38bdf8'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(x,y,w,h,7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 14px sans-serif'; ctx.fillText(button.label,x+w/2,y+h/2+5,w-18);
        }
        if (game.rebindingAction) { ctx.fillStyle='#fde68a'; ctx.font='bold 14px sans-serif'; ctx.fillText('請按下新的按鍵；按 ESC 取消。',W/2,H-24); }
        ctx.restore();
    }

    static renderStartScreen(ctx, W, H, game) {
        ctx.save();
        ctx.fillStyle = 'rgba(5, 10, 18, 0.94)';
        ctx.fillRect(0, 0, W, H);
        const cx = W / 2;
        ctx.fillStyle = '#ef4444'; ctx.font = '900 34px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('☣️ 3D 末日荒廢城市生存 ☣️', cx, H / 2 - 190);
        ctx.fillStyle = '#94a3b8'; ctx.font = '14px sans-serif';
        ctx.fillText(game.menuPage === 'saves' ? '選擇要載入的世界，或挑選空存檔建立新世界。' : '選擇遊戲模式與存檔，開始或繼續你的旅程。', cx, H / 2 - 158);
        ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 13px sans-serif';
        ctx.fillText('固定 3D 視角　｜　WASD 移動　｜　E 互動／背包　｜　M 地圖', cx, H / 2 - 135);
        const buttons = this.getStartMenuButtons(W, H, game);
        for (const button of buttons) {
            const {x,y,w,h,disabled} = button.rect;
            const hovering = game.input.mousePos.x >= x && game.input.mousePos.x <= x+w && game.input.mousePos.y >= y && game.input.mousePos.y <= y+h;
            ctx.fillStyle = disabled ? '#263244' : hovering ? '#1d4ed8' : '#172554';
            ctx.strokeStyle = disabled ? '#475569' : hovering ? '#93c5fd' : '#38bdf8'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(x,y,w,h,7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = disabled ? '#64748b' : '#f8fafc'; ctx.font = 'bold 14px sans-serif';
            ctx.fillText(button.label, x+w/2, y+h/2+5, w-18);
        }
        if (game.rebindingAction) { ctx.fillStyle='#fde68a'; ctx.font='bold 14px sans-serif'; ctx.fillText('請按下新的按鍵；按 ESC 取消。',cx,H-34); }
        ctx.restore();
    }

    /**
     * 遊戲結束 (死亡) 結算畫面
     */
    static renderGameOver(ctx, game, W, H) {
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        ctx.fillRect(0, 0, W, H);

        const cx = W / 2;

        ctx.fillStyle = '#ef4444';
        ctx.font = '900 38px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('☠️ 你未能撐過這場浩劫 ☠️', cx, H / 2 - 90);

        const minutes = Math.floor(game.gameTime / 60).toString().padStart(2, '0');
        const seconds = Math.floor(game.gameTime % 60).toString().padStart(2, '0');

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '16px monospace';
        ctx.fillText(`最終存活時間: ${minutes}:${seconds}`, cx, H / 2 - 30);
        ctx.fillText(`擊殺喪屍數量: ${game.kills} 隻`, cx, H / 2 - 5);
        ctx.fillText(`抵禦屍潮波數: ${game.zombieManager.hordeWave - 1} 波`, cx, H / 2 + 20);

        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 20px monospace';
        ctx.fillText(`生存總評分: ${game.score}`, cx, H / 2 + 55);

        const pulse = 0.6 + 0.4 * Math.sin(Date.now() / 200);
        ctx.fillStyle = `rgba(56, 189, 248, ${pulse})`;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('按下 [空白鍵] 重新挑戰', cx, H / 2 + 105);

        ctx.restore();
    }

    static renderInventoryDialog(ctx, game, W, H) {
        const layout = this.getInventoryLayout(W, H);
        const { dx, dy, dw, dh, gap, slotSize, gridX, gridY } = layout;
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.98)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(dx, dy, dw, dh, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('🎒 背包與合成工坊', dx + 22, dy + 30);
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.roundRect(dx + dw - 90, dy + 10, 72, 28, 5); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('關閉 (ESC)', dx + dw - 54, dy + 29);

        const categoryWidth = Math.min(96, (dw - 44 - 30) / CRAFTING_CATEGORIES.length), categoryGap = 5;
        CRAFTING_CATEGORIES.forEach((category, index) => {
            const x = dx + 22 + index * (categoryWidth + categoryGap), y = layout.categoriesY;
            const active = game.craftingCategory === category;
            ctx.fillStyle = active ? 'rgba(14, 165, 233, 0.35)' : 'rgba(30, 41, 59, 0.9)';
            ctx.strokeStyle = active ? '#38bdf8' : '#475569'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.roundRect(x, y, categoryWidth, 28, 5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = active ? '#e0f2fe' : '#94a3b8'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(category, x + categoryWidth / 2, y + 18);
        });
        ctx.fillStyle = '#94a3b8'; ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('配方已可直接查看；材料充足時按綠色按鈕合成。', dx + 22, dy + 78);

        const recipes = CRAFTING_RECIPES.filter(recipe => (game.activeWorkbenchType === 'weapon_workbench'
            ? recipe.reqWorkbench === 'weapon_workbench' && !!recipe.outputItem?.isWeapon
            : (!recipe.reqWorkbench || (game.craftingAtWorkbench && recipe.reqWorkbench === game.activeWorkbenchType))) && game.inventory.hasDiscoveredMaterials(recipe) &&
            (game.craftingCategory === '全部' || getCraftingCategory(recipe) === game.craftingCategory));
        const weaponBench = game.activeWorkbenchType === 'weapon_workbench';
        const colW = layout.recipeColW;
        const maxScroll = Math.max(0, weaponBench
            ? Math.ceil(recipes.length / layout.recipeRows) - 1
            : Math.ceil(recipes.length / 2) - layout.recipeRows);
        game.craftingScroll = Math.min(game.craftingScroll || 0, maxScroll);
        const buttonW = 76;
        if (weaponBench) {
            const workbenchLayout = this.getWeaponBenchLayout(W, H), colW = workbenchLayout.recipe.w;
            for (let row = 0; row < layout.recipeRows; row++) {
                const recipe = recipes[game.craftingScroll * layout.recipeRows + row];
                if (!recipe) continue;
                const x = workbenchLayout.recipe.x, y = layout.recipesY + row * 50;
                const unlocked = game.inventory.hasDiscoveredMaterials(recipe);
                const enough = recipe.materials.every(m => game.inventory.getItemCount(m.itemId) >= m.count);
                const feedback = game.craftFeedback?.recipeId === recipe.id && game.craftFeedback.timer > 0;
                const selected = game.weaponBenchSelection === recipe.outputItem.weaponKey;
                ctx.fillStyle = selected ? 'rgba(76,29,149,0.9)' : 'rgba(30,41,59,0.95)';
                ctx.strokeStyle = selected ? '#c4b5fd' : '#475569'; ctx.lineWidth = selected ? 2 : 1;
                ctx.beginPath(); ctx.roundRect(x, y, colW, 46, 5); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left';
                ctx.fillText(recipe.name, x + 8, y + 15, colW - buttonW - 20);
                ctx.fillStyle = '#cbd5e1'; ctx.font = '9px sans-serif';
                const materials = recipe.materials.map(m => `${ITEMS[m.itemId]?.name || m.itemId} ${game.inventory.getItemCount(m.itemId)}/${m.count}`).join('、');
                ctx.fillText(materials, x + 8, y + 33, colW - buttonW - 20);
                const buttonColor = feedback ? (game.craftFeedback.success ? '#16a34a' : '#dc2626') : (enough ? '#15803d' : '#b91c1c');
                ctx.fillStyle = buttonColor; ctx.strokeStyle = enough ? '#86efac' : '#fca5a5';
                ctx.beginPath(); ctx.roundRect(x + colW - buttonW - 6, y + 7, buttonW, 31, 5); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
                ctx.fillText(feedback ? (game.craftFeedback.success ? '✓ 完成' : '✕ 失敗') : (enough ? '製作' : '材料不足'), x + colW - buttonW / 2 - 6, y + 27);
            }
        } else for (let row = 0; row < layout.recipeRows; row++) {
            for (let col = 0; col < 2; col++) {
                const index = game.craftingScroll * 2 + row * 2 + col;
                const recipe = recipes[index];
                if (!recipe) continue;
                const x = dx + 18 + col * (colW + 22), y = layout.recipesY + row * (layout.recipeCardH + layout.recipeGap);
                const unlocked = game.inventory.hasDiscoveredMaterials(recipe);
                const enough = recipe.materials.every(m => game.inventory.getItemCount(m.itemId) >= m.count);
                const feedback = game.craftFeedback?.recipeId === recipe.id && game.craftFeedback.timer > 0;
                const buttonColor = feedback ? (game.craftFeedback.success ? '#16a34a' : '#dc2626') :
                    (!unlocked ? '#475569' : (enough ? '#15803d' : '#b91c1c'));
                ctx.fillStyle = 'rgba(30, 41, 59, 0.95)'; ctx.strokeStyle = unlocked ? '#475569' : '#334155'; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.roundRect(x, y, colW, layout.recipeCardH, 5); ctx.fill(); ctx.stroke();
                ctx.fillStyle = unlocked ? '#f8fafc' : '#94a3b8'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left';
                ctx.fillText(`${unlocked ? '' : '🔒 '}${recipe.name}${recipe.reqWorkbench ? ' 🔧' : ''}`, x + 8, y + 15, colW - buttonW - 20);
                ctx.fillStyle = '#94a3b8'; ctx.font = '9px sans-serif';
                const materials = recipe.materials.map(m => `${ITEMS[m.itemId]?.name || m.itemId} ${game.inventory.getItemCount(m.itemId)}/${m.count}`).join('、');
                ctx.fillText(materials, x + 8, y + 33, colW - buttonW - 20);
                const pressOffset = feedback ? 2 : 0;
                ctx.fillStyle = buttonColor; ctx.strokeStyle = feedback ? '#f8fafc' : (enough && unlocked ? '#86efac' : '#fca5a5');
                ctx.beginPath(); ctx.roundRect(x + colW - buttonW - 6, y + 7 + pressOffset, buttonW, 31, 5); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
                ctx.fillText(feedback ? (game.craftFeedback.success ? '✓ 完成' : '✕ 失敗') : (!unlocked ? '待研究' : (enough ? '合成' : '材料不足')), x + colW - buttonW / 2 - 6, y + 27 + pressOffset);
            }
        }
        if (maxScroll > 0) {
            ctx.fillStyle = '#64748b'; ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
            ctx.fillText(`配方 ${game.craftingScroll + 1}/${maxScroll + 1}（滾輪瀏覽）`, dx + dw - 22, gridY - 8);
        }

        if (game.activeWorkbenchType === 'weapon_workbench') this.renderWeaponBenchPanel(ctx, game, W, H);

        // 背包物品格固定顯示在合成清單下方，快捷欄仍是第一排。
        for (let index = 0; index < game.inventory.maxSlots; index++) {
            const row = Math.floor(index / 9), col = index % 9;
            const x = gridX + col * (slotSize + gap), y = gridY + row * (slotSize + gap);
            const item = game.inventory.getSlot(index);
            const selected = game.inventorySelectedSlot === index || (row === 0 && col === game.input.selectedHotbarIndex);
            ctx.fillStyle = row === 0 ? 'rgba(14, 116, 144, 0.34)' : 'rgba(30, 41, 59, 0.9)';
            ctx.strokeStyle = selected ? '#fef08a' : (row === 0 ? '#38bdf8' : '#475569'); ctx.lineWidth = selected ? 2.5 : 1;
            ctx.beginPath(); ctx.roundRect(x, y, slotSize, slotSize, 5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = row === 0 ? '#7dd3fc' : '#64748b'; ctx.font = 'bold 9px monospace'; ctx.textAlign = 'left';
            ctx.fillText(row === 0 ? `[${col + 1}]` : `${index + 1}`, x + 4, y + 11);
            if (item) {
                ArtRenderer.renderItem(ctx, item, x + slotSize / 2, y + slotSize / 2, Math.min(30, slotSize * 0.78));
                ctx.fillStyle = '#fef08a'; ctx.font = 'bold 9px monospace'; ctx.textAlign = 'right';
                ctx.fillText(item.type === 'weapon' ? '武器' : `x${item.count}`, x + slotSize - 4, y + slotSize - 4);
            }
        }
        if (game.inventoryDragSource !== null && game.input.isAttackPressed()) {
            const dragged = game.inventory.getSlot(game.inventoryDragSource);
            if (dragged) {
                ctx.globalAlpha = 0.82; ArtRenderer.renderItem(ctx, dragged, game.input.mousePos.x, game.input.mousePos.y, 30);
                ctx.globalAlpha = 1;
            }
        }
        ctx.fillStyle = '#94a3b8'; ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('第一排為快捷欄；拖曳格子可移動物品，右鍵背包格可放入目前快捷欄。', dx + 22, dy + dh - 8);
        ctx.restore();
    }

    /**
     * 容器物資搜刮轉移視窗 (自由選擇拿取/放入)
     */
    static renderLootDialog(ctx, game, W, H) {
        const container = game.lootingContainer;
        if (!container) return;

        ctx.save();
        // 半透明暗色背景遮罩
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.fillRect(0, 0, W, H);

        const dw = Math.min(680, W - 40);
        const dh = Math.min(480, H - 40);
        const dx = (W - dw) / 2;
        const dy = (H - dh) / 2;

        // 主視窗外框
        ctx.fillStyle = 'rgba(15, 23, 42, 0.96)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(dx, dy, dw, dh, 10);
        ctx.fill();
        ctx.stroke();

        // 標題列
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(dx, dy, dw, 42, [10, 10, 0, 0]);
        ctx.fill();

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`📦 搜刮容器：${container.name}`, dx + 20, dy + 27);

        // 關閉按鈕 [✕ 關閉 (ESC)]
        const closeBtn = { x: dx + dw - 95, y: dy + 8, w: 80, h: 26 };
        ctx.fillStyle = 'rgba(239, 68, 68, 0.85)';
        ctx.strokeStyle = '#fca5a5';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(closeBtn.x, closeBtn.y, closeBtn.w, closeBtn.h, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✕ 關閉 (ESC)', closeBtn.x + closeBtn.w / 2, closeBtn.y + 18);

        // [全部拿取] 按鈕
        const takeAllBtn = { x: dx + 20, y: dy + 48, w: 120, h: 28 };
        const hasItems = container.items && container.items.length > 0;
        ctx.fillStyle = hasItems ? 'rgba(34, 197, 94, 0.85)' : 'rgba(71, 85, 105, 0.5)';
        ctx.strokeStyle = hasItems ? '#86efac' : '#475569';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(takeAllBtn.x, takeAllBtn.y, takeAllBtn.w, takeAllBtn.h, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡ 全部拿取', takeAllBtn.x + takeAllBtn.w / 2, takeAllBtn.y + 19);

        const colW = (dw - 60) / 2;
        const startY = dy + 88;
        const itemH = 42;
        const visibleRows = Math.max(1, Math.floor((dh - 128) / (itemH + 6)));
        const carried = [
            ...game.inventory.hotbar.filter(slot => slot?.type === 'item').map(slot => ({ itemDef: slot.itemDef, count: slot.count })),
            ...game.inventory.items.filter(Boolean)
        ];
        const scroll = Math.min(game.lootingScroll || 0, Math.max(0, Math.max(container.items?.length || 0, carried.length) - visibleRows));

        // --- 左側：容器物資清單 ---
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`箱內物品 (${container.items ? container.items.length : 0})：`, dx + 20, startY - 8);

        if (!container.items || container.items.length === 0) {
            ctx.fillStyle = '#64748b';
            ctx.font = 'italic 13px sans-serif';
            ctx.fillText('（此容器目前空無一物）', dx + 20, startY + 30);
        } else {
            container.items.slice(scroll, scroll + visibleRows).forEach((entry, visibleIndex) => {
                const iy = startY + visibleIndex * (itemH + 6);

                // 物資方框
                ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
                ctx.strokeStyle = '#334155';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.roundRect(dx + 20, iy, colW, itemH, 6);
                ctx.fill();
                ctx.stroke();

                // 圖示與名稱
                ArtRenderer.renderItem(ctx, entry.item, dx + 39, iy + 21, 22);
                ctx.fillStyle = '#f8fafc';
                ctx.font = '14px sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(entry.item.name, dx + 58, iy + 26);

                // 數量標籤
                ctx.fillStyle = '#fef08a';
                ctx.font = 'bold 13px monospace';
                ctx.textAlign = 'right';
                ctx.fillText(`x${entry.count}`, dx + 20 + colW - 65, iy + 26);

                // [拿取] 按鈕標籤
                ctx.fillStyle = '#22c55e';
                ctx.beginPath();
                ctx.roundRect(dx + 20 + colW - 55, iy + 9, 45, 24, 4);
                ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 11px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('拿取', dx + 20 + colW - 32.5, iy + 25);
            });
        }

        // 中間垂直分隔線
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(dx + dw / 2, dy + 50);
        ctx.lineTo(dx + dw / 2, dy + dh - 40);
        ctx.stroke();

        // --- 右側：玩家背包清單 ---
        const rightX = dx + dw / 2 + 10;
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`🎒 玩家背包 (${carried.length}/${game.inventory.maxSlots})：`, rightX, startY - 8);

        if (carried.length === 0) {
            ctx.fillStyle = '#64748b';
            ctx.font = 'italic 13px sans-serif';
            ctx.fillText('（背包空空如也）', rightX, startY + 30);
        } else {
            carried.slice(scroll, scroll + visibleRows).forEach((pItem, visibleIndex) => {
                const iy = startY + visibleIndex * (itemH + 6);

                ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
                ctx.strokeStyle = '#334155';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.roundRect(rightX, iy, colW, itemH, 6);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#f8fafc';
                ctx.font = '14px sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(`${pItem.itemDef.icon || '📦'} ${pItem.itemDef.name}`, rightX + 10, iy + 26);

                ctx.fillStyle = '#fef08a';
                ctx.font = 'bold 13px monospace';
                ctx.textAlign = 'right';
                ctx.fillText(`x${pItem.count}`, rightX + colW - 65, iy + 26);

                // [放入] 按鈕標籤
                ctx.fillStyle = '#f59e0b';
                ctx.beginPath();
                ctx.roundRect(rightX + colW - 55, iy + 9, 45, 24, 4);
                ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 11px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('放入', rightX + colW - 32.5, iy + 25);
            });
        }

        // 底部操作提示
        ctx.fillStyle = '#64748b';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        const storageHint = container.type === 'storage_box' ? `（最多 ${container.maxStorageItems} 組）` : '';
        ctx.fillText(`💡 滑鼠滾輪翻頁；點【拿取】或【放入】管理物品${storageHint}，按 [ESC] 或 [E] 關閉`, dx + dw / 2, dy + dh - 16);

        ctx.restore();
    }
}


// --- File: js\core\InputHandler.js ---
/**
 * js/core/InputHandler.js
 * 鍵盤、滑鼠瞄準、攻擊點擊與搜刮交互事件監聽器
 */
class InputHandler {
    constructor(canvas) {
        this.canvas = canvas;
        this.bindings = { up: 'w', down: 's', left: 'a', right: 'd', interact: 'e', map: 'm', dodge: ' ', reload: 'r' };

        // 鍵盤狀態表記錄
        this.keys = new Map();
        this.justPressed = new Set();

        // 滑鼠狀態
        this.mousePos = { x: 0, y: 0 };
        this.isMouseDown = false;
        this.isRightMouseDown = false;
        this.rightMouseJustPressed = false;
        this.rightMouseJustReleased = false;
        this.mouseJustPressed = false;
        this.mouseJustReleased = false;
        this.mouseDownPos = { x: 0, y: 0 };
        this.mouseReleasePos = { x: 0, y: 0 };
        this.hotbarWheelDelta = 0;

        // 當前選擇的快捷欄 (0~8 對應 1~9 號鍵)
        this.selectedHotbarIndex = 0;

        this.initListeners();
    }

    initListeners() {
        // 鍵盤按下
        window.addEventListener('keydown', (e) => {
            const key = e.key.toLowerCase();
            if (!this.keys.get(key)) {
                this.justPressed.add(key);
            }
            this.keys.set(key, true);

            // 數字鍵 1~9 切換第一排快捷欄
            if (e.key >= '1' && e.key <= '9') {
                this.selectedHotbarIndex = parseInt(e.key, 10) - 1;
            }

            // 防止空格、方向鍵等導致網頁滾動
            if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
                e.preventDefault();
            }
        });

        // 鍵盤放開
        window.addEventListener('keyup', (e) => {
            const key = e.key.toLowerCase();
            this.keys.set(key, false);
            this.justPressed.delete(key);
        });

        // 滑鼠移動
        window.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mousePos.x = e.clientX - rect.left;
            this.mousePos.y = e.clientY - rect.top;
        });

        window.addEventListener('wheel', (e) => {
            this.hotbarWheelDelta += Math.sign(e.deltaY);
            e.preventDefault();
        }, { passive: false });

        // 滑鼠按下
        this.canvas.addEventListener('mousedown', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mousePos.x = e.clientX - rect.left;
            this.mousePos.y = e.clientY - rect.top;
            if (e.button === 0) { // 左鍵
                this.isMouseDown = true;
                this.mouseJustPressed = true;
                this.mouseDownPos = { ...this.mousePos };
            } else if (e.button === 2) { // 右鍵
                this.isRightMouseDown = true;
                this.rightMouseJustPressed = true;
            }
        });

        // 滑鼠放開
        window.addEventListener('mouseup', (e) => {
            if (e.button === 0) {
                this.isMouseDown = false;
                const rect = this.canvas.getBoundingClientRect();
                this.mousePos.x = e.clientX - rect.left;
                this.mousePos.y = e.clientY - rect.top;
                this.mouseJustReleased = true;
                this.mouseReleasePos = { ...this.mousePos };
            } else if (e.button === 2) {
                this.isRightMouseDown = false;
                this.rightMouseJustReleased = true;
            }
        });

        // 停用 Canvas 上的滑鼠右鍵選單以支援精確瞄準
        this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

        // 視窗失焦時重設所有輸入狀態
        window.addEventListener('blur', () => {
            this.keys.clear();
            this.justPressed.clear();
            this.isMouseDown = false;
            this.isRightMouseDown = false;
            this.rightMouseJustPressed = false;
            this.rightMouseJustReleased = false;
        });
    }

    /**
     * 每幀末呼叫，重設單次觸發標記 (Just Pressed)
     */
    endFrame() {
        this.justPressed.clear();
        this.mouseJustPressed = false;
        this.mouseJustReleased = false;
        this.rightMouseJustPressed = false;
        this.rightMouseJustReleased = false;
    }

    consumeHotbarWheel() {
        const delta = this.hotbarWheelDelta;
        this.hotbarWheelDelta = 0;
        return delta;
    }

    isRightClickTriggered() {
        return this.rightMouseJustPressed;
    }

    isRightClickReleased() {
        return this.rightMouseJustReleased;
    }

    isDeveloperFlyTriggered() { return this.justPressed.has('f'); }
    isDeveloperCatalogTriggered() { return this.justPressed.has('f2'); }

    // 移動檢查 (支援 WASD 與 方向鍵)
    isMoveUp() {
        return !!(this.keys.get(this.bindings.up) || (this.bindings.up === 'w' && this.keys.get('arrowup')));
    }

    isMoveDown() {
        return !!(this.keys.get(this.bindings.down) || (this.bindings.down === 's' && this.keys.get('arrowdown')));
    }

    isMoveLeft() {
        return !!(this.keys.get(this.bindings.left) || (this.bindings.left === 'a' && this.keys.get('arrowleft')));
    }

    isMoveRight() {
        return !!(this.keys.get(this.bindings.right) || (this.bindings.right === 'd' && this.keys.get('arrowright')));
    }

    // 衝刺加速 (Shift)
    isSprinting() {
        return !!(this.keys.get('shift'));
    }

    // 緊急翻滾 (空白鍵單次觸發)
    isDodgeTriggered() {
        return this.justPressed.has(this.bindings.dodge);
    }

    // 搜刮交互 (E 鍵持續按住)
    isInteracting() {
        return !!(this.keys.get(this.bindings.interact));
    }

    // 交互單次觸發 (E 鍵單擊)
    isInteractTriggered() {
        return this.justPressed.has(this.bindings.interact);
    }

    // 取消/關閉視窗 (ESC 鍵單次觸發)
    isCancelTriggered() {
        return this.justPressed.has('escape');
    }

    // 換彈 (R 鍵單次觸發)
    isReloadTriggered() {
        return this.justPressed.has(this.bindings.reload);
    }

    // 建造拒馬 (B 鍵單次觸發)
    isBuildTriggered() {
        return this.justPressed.has('b');
    }

    isMapTriggered() {
        return this.justPressed.has(this.bindings.map);
    }

    // 開火攻擊
    isAttackPressed() {
        return this.isMouseDown;
    }

    isAttackTriggered() {
        return this.mouseJustPressed;
    }

    // 右鍵專注瞄準
    isAiming() {
        return this.isRightMouseDown;
    }

    // 重新開始 (空白鍵或 Enter)
    isRestartTriggered() {
        return this.justPressed.has(' ') || this.justPressed.has('enter');
    }
}


// --- File: js\core\GameLoop.js ---
/**
 * js/core/GameLoop.js
 * 基於 requestAnimationFrame 之高精度 Delta Time 幀循環管理器
 */
class GameLoop {
    constructor(updateFn, renderFn) {
        this.updateFn = updateFn;
        this.renderFn = renderFn;
        this.lastTime = 0;
        this.isRunning = false;
        this.animationFrameId = null;

        this.loop = this.loop.bind(this);
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = performance.now();
        this.animationFrameId = requestAnimationFrame(this.loop);
    }

    stop() {
        this.isRunning = false;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    loop(currentTime) {
        if (!this.isRunning) return;

        // 計算真實 deltaTime (秒)，設定 0.1s 安全上限避免切換分頁時的時間跳躍
        const rawDelta = (currentTime - this.lastTime) / 1000;
        const dt = Math.min(rawDelta, 0.1);
        this.lastTime = currentTime;

        this.updateFn(dt, rawDelta);
        this.renderFn();

        this.animationFrameId = requestAnimationFrame(this.loop);
    }
}


// --- File: js\core\Game.js ---
/**
 * js/core/Game.js
 * 遊戲世界總調度器、2.5D 深度遮擋排序渲染管線與狀態機
 */
class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.sound = new SoundSystem(canvas);
        canvas.addEventListener('pointerdown', () => {
            if (this.state !== 'playing' || this.pauseOpen || this.inventoryOpen || this.lootingContainer || this.guideOpen || this.vehicleUI || this.engineUI || this.campfireUI || this.retortUI) this.sound.play('ui');
        }, { passive: true });
        this.voxelRenderer = new VoxelRenderer(document.getElementById('world3d'));
        this.use3DMode = true;

        // 攝影機鏡頭
        this.camera = { x: 0, y: 0 };

        // 核心子系統
        this.input = new InputHandler(this.canvas);
        try { Object.assign(this.input.bindings, JSON.parse(localStorage.getItem('wasteland-keybindings') || '{}')); } catch {}
        this.cityMap = new CityMap();
        this.player = new Player(STARTER_APARTMENT.spawn.x, STARTER_APARTMENT.spawn.y);
        this.lootingContainer = null;
        this.campfireUI = null;
        this.retortUI = null;
        this.engineUI = null;
        this.vehicleUI = null;
        this.pendingEngineLink = null;
        this.drivingVehicle = null;
        this.viewZoom = 1.3;
        this.guideOpen = false;
        this.guideTab = 'guide';
        this.achievements = {};
        this.pendingAchievements = new Set();
        this.achievementList = [
            { id: 'leave_apartment', name: '走出安全屋', tip: '離開出生公寓，開始探索。', col: 0, row: 2, parents: [] },
            { id: 'first_scavenge', name: '第一批補給', tip: '完成第一次搜刮。', col: 1, row: 1, parents: ['leave_apartment'] },
            { id: 'first_dawn', name: '熬過第一夜', tip: '活到第一個黎明。', col: 1, row: 3, parents: ['leave_apartment'] },
            { id: 'first_craft', name: '動手製作', tip: '用材料完成第一件合成品。', col: 2, row: 0, parents: ['first_scavenge'] },
            { id: 'first_fire', name: '黑暗中的火光', tip: '準備燃料與引火物，點燃營火。', col: 2, row: 2, parents: ['first_scavenge'] },
            { id: 'first_hunt', name: '第一次狩獵', tip: '擊倒野生動物並收集獵物。', col: 2, row: 4, parents: ['first_scavenge'] },
            { id: 'first_retort', name: '木材乾餾', tip: '讓乾餾器完成一批木材。', col: 3, row: 0, parents: ['first_craft'] },
            { id: 'first_power', name: '恢復電力', tip: '讓一組電網成功供電。', col: 3, row: 1, parents: ['first_craft'] },
            { id: 'first_cook', name: '熟食更安全', tip: '在營火上烤好第一份食物。', col: 3, row: 2, parents: ['first_fire'] },
            { id: 'first_drive', name: '重上公路', tip: '修好並駕駛一輛報廢車。', col: 4, row: 1, parents: ['first_power'] }
        ];
        this.fireIgniteArmed = true;
        this.mapOpen = false;
        this.lootingScroll = 0;
        this.inventoryOpen = false;
        this.inventoryTab = 'bag';
        this.inventorySelectedSlot = null;
        this.inventoryDragSource = null;
        this.craftingCategory = '全部';
        this.craftingScroll = 0;
        this.craftFeedback = null;
        this.developerMode = false;
        this.developerCatalogOpen = false;
        this.craftingAtWorkbench = false;
        this.activeWorkbenchType = null;
        this.weaponBenchSelection = 'PISTOL';
        this.zombieManager = new ZombieManager();
        this.inventory = new InventorySystem();
        this.timeSystem = new TimeSystem();
        this.particleSystem = new ParticleSystem();
        this.notifications = new NotificationSystem();

        // 離屏暗夜光照緩衝畫布
        this.lightingCanvas = null;
        this.lightingCtx = null;

        // 實體容器
        this.bullets = [];
        this.barricades = [];
        this.powerComponents = [];
        this.pendingPowerNode = null;

        // 預設在中央避難所廣場周圍布置防禦工事
        this.barricades.push(new Barricade(156, 273)); // 中央掩體防爆門前掩體
        this.barricades.push(new Barricade(155, 267)); // 廣場北側入口掩體
        this.barricades.push(new Barricade(155, 283)); // 廣場南側入口掩體

        // 遊戲狀態機: 'start' | 'playing' | 'gameover'
        this.state = 'start';
        this.startMode = 'survival';
        this.menuPage = 'main';
        this.pauseOpen = false;
        this.pausePage = 'main';
        this.survivalLives = 'multiple';
        this.livesRemaining = -1;
        this.respawnX = STARTER_APARTMENT.bed.x;
        this.respawnY = STARTER_APARTMENT.bed.y;
        this.respawnFloor = 0;
        this.deathMenuOpen = false;
        this.worldLoadingProgress = 0;
        this.worldLoadingTimer = 0;
        this.rebindingAction = null;
        this.lastAutosaveAt = 0;
        this.currentSaveSlot = 1;
        this.saveSlots = [];
        this.refreshSaveSlots();
        window.addEventListener('pagehide', () => this.saveWorld());
        this.gameTime = 0;
        this.dayBannerTimer = 0;
        this.score = 0;
        this.kills = 0;

        this.initCanvasSize();
        this.centerStartCamera();
    }

    centerStartCamera() {
        const p = IsoEngine.worldToScreen(STARTER_APARTMENT.spawn.x, STARTER_APARTMENT.spawn.y, 0, { x: 0, y: 0 });
        this.camera.x = p.x - this.canvas.width / 2;
        this.camera.y = p.y - this.canvas.height / 2;
    }

    centerCameraOnPlayer() {
        const p = IsoEngine.worldToScreen(this.player.x, this.player.y, this.player.z, { x: 0, y: 0 });
        this.camera.x = p.x - this.canvas.width / 2;
        this.camera.y = p.y - this.canvas.height / 2;
    }

    refreshSaveSlots() {
        this.saveSlots = [1, 2, 3].map(slot => {
            try {
                const data = JSON.parse(localStorage.getItem(`wasteland-world-slot-${slot}`) || 'null');
                return data?.version ? { slot, data } : null;
            } catch { return null; }
        });
        this.hasSavedWorld = this.saveSlots.some(Boolean);
        if (!this.saveSlots[this.currentSaveSlot - 1]) {
            this.currentSaveSlot = this.saveSlots.find(Boolean)?.slot || 1;
        }
        return this.saveSlots;
    }

    initCanvasSize() {
        const resize = () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
            if (this.state === 'start') this.centerStartCamera();
        };
        window.addEventListener('resize', resize);
        resize();
    }

    /**
     * 重設開始全新一局遊戲
     */
    startNewGame() {
        this.developerMode = this.startMode === 'developer';
        this.livesRemaining = this.survivalLives === 'one' ? 1 : -1;
        this.respawnX = STARTER_APARTMENT.bed.x;
        this.respawnY = STARTER_APARTMENT.bed.y;
        this.respawnFloor = 0;
        this.developerCatalogOpen = false;
        this.craftingAtWorkbench = false;
        this.activeWorkbenchType = null;
        this.weaponBenchSelection = 'PISTOL';
        this.cityMap.reset();
        this.player.reset(STARTER_APARTMENT.spawn.x, STARTER_APARTMENT.spawn.y);
        this.player.radius = 0.24;
        this.input.selectedHotbarIndex = 0;
        this.lootingContainer = null;
        this.campfireUI = null;
        this.retortUI = null;
        this.engineUI = null;
        this.vehicleUI = null;
        this.pendingEngineLink = null;
        this.drivingVehicle = null;
        this.guideOpen = false;
        this.guideTab = 'guide';
        this.achievements = {};
        this.pendingAchievements = new Set();
        this.fireIgniteArmed = true;
        this.mapOpen = false;
        this.lootingScroll = 0;
        this.inventoryOpen = false;
        this.inventoryTab = 'bag';
        this.inventorySelectedSlot = null;
        this.inventoryDragSource = null;
        this.craftingCategory = '全部';
        this.craftingScroll = 0;
        this.craftFeedback = null;
        this.zombieManager.reset();
        this.inventory.reset();
        this.timeSystem.reset();
        this.particleSystem.reset();
        this.notifications.reset();
        this.bullets = [];
        this.barricades = [
            new Barricade(156, 273),
            new Barricade(155, 267),
            new Barricade(155, 283)
        ];
        this.powerComponents = [];
        this.pendingPowerNode = null;
        this.gameTime = 0;
        this.dayBannerTimer = 4.5;
        this.score = 0;
        this.kills = 0;
        this.state = 'playing';

        this.notifications.add('🛏️ 你從公寓套房的床上醒來。', '#fef08a', 4.0);
        this.notifications.add('🎮 DAY 1：先查看床頭櫃與套房儲物櫃。', '#22c55e', 4.5);
        this.notifications.add('📘 按 G 查看生存指南與可解鎖成就。', '#38bdf8', 4.5);
        this.saveWorld();
    }

    beginWorldCreation() {
        this.worldLoadingProgress = 0;
        this.worldLoadingTimer = 0;
        this.state = 'world-loading';
    }

    respawnAtBed() {
        this.player.reset(this.respawnX, this.respawnY);
        this.player.floorLevel = this.respawnFloor || 0;
        this.player.z = this.cityMap.getPlayerFloorElevation(this.player);
        this.centerCameraOnPlayer();
        this.state = 'playing';
        this.notifications.add('🛏️ 你在重生床醒來，重新投入求生。', '#86efac', 3);
        this.saveWorld();
    }

    saveWorld() {
        if (this.state !== 'playing' || !this.cityMap || !this.player || !this.inventory) return false;
        try {
            const plain = value => JSON.parse(JSON.stringify(value));
            const map = this.cityMap;
            const structures = this.barricades.map((item, index) => ({ ...plain(Object.fromEntries(Object.entries(item).filter(([key]) => key !== 'connections'))), connections: (item.connections || []).map(target => this.barricades.indexOf(target)).filter(i => i >= 0), index }));
            const snapshot = {
                version: 1, savedAt: Date.now(), mode: this.survivalLives, gameMode: this.developerMode ? 'developer' : 'survival', livesRemaining: this.livesRemaining,
                respawnX: this.respawnX, respawnY: this.respawnY, respawnFloor: this.respawnFloor || 0,
                gameTime: this.gameTime, score: this.score, kills: this.kills, player: plain(Object.fromEntries(Object.entries(this.player).filter(([key]) => key !== 'searchingContainer'))),
                inventory: { hotbar: plain(this.inventory.hotbar), items: plain(this.inventory.items), discoveredItems: [...this.inventory.discoveredItems], researchedRecipes: [...this.inventory.researchedRecipes], researchedMaterials: [...this.inventory.researchedMaterials] },
                time: plain(this.timeSystem), map: { grid: map.grid, buildings: map.buildings, walls: map.walls, containers: map.containers.map(c => ({ id: c.id, x: c.x, y: c.y, type: c.type, name: c.name, searchTime: c.searchTime, lootPool: c.lootPool, locked: c.locked, unlockTime: c.unlockTime, searchProgress: c.searchProgress, isLooted: c.isLooted, items: c.items?.map(entry => ({ itemId: entry.item?.id, count: entry.count })) ?? null })), scenery: map.scenery, growingCrops: map.growingCrops, exploredTiles: [...map.exploredTiles], stairwells: map.stairwells, floorWalls: map.floorWalls, closedDoorKeys: [...map.closedDoorKeys], snowPineTiles: [...map.snowPineTiles], sandstormActive: map.sandstormActive, sandstormTimeLeft: map.sandstormTimeLeft, sandstormCooldown: map.sandstormCooldown },
                structures, zombies: this.zombieManager.zombies.map(z => plain(Object.fromEntries(Object.entries(z).filter(([key]) => key !== 'config')))), horde: { hordeWave: this.zombieManager.hordeWave, hordeTimer: this.zombieManager.hordeTimer, isHordeWarning: this.zombieManager.isHordeWarning, isHordeActive: this.zombieManager.isHordeActive, hordeDurationTimer: this.zombieManager.hordeDurationTimer, hasNightHordeTriggered: this.zombieManager.hasNightHordeTriggered }, achievements: this.achievements
            };
            localStorage.setItem(`wasteland-world-slot-${this.currentSaveSlot}`, JSON.stringify(snapshot));
            this.refreshSaveSlots();
            return true;
        } catch (error) { console.warn('世界存檔失敗：', error); return false; }
    }

    loadWorld(slot = this.currentSaveSlot) {
        try {
            this.currentSaveSlot = Math.max(1, Math.min(3, Number(slot) || 1));
            const storageKey = `wasteland-world-slot-${this.currentSaveSlot}`;
            const data = JSON.parse(localStorage.getItem(storageKey) || 'null');
            if (!data || data.version !== 1 || (data.mode === 'one' && data.livesRemaining <= 0) || data.player?.health <= 0) {
                try { localStorage.removeItem(storageKey); } catch {}
                this.refreshSaveSlots();
                return false;
            }
            this.cityMap.grid = data.map.grid; this.cityMap.buildings = data.map.buildings; this.cityMap.walls = data.map.walls;
            this.cityMap.containers = data.map.containers.map(raw => { const c = new Container(raw); Object.assign(c, raw); c.items = raw.items?.map(entry => ({ item: ITEMS[entry.itemId], count: entry.count })).filter(entry => entry.item) ?? null; return c; });
            this.cityMap.scenery = data.map.scenery; this.cityMap.growingCrops = data.map.growingCrops; this.cityMap.exploredTiles = new Set(data.map.exploredTiles);
            this.cityMap.stairwells = data.map.stairwells; this.cityMap.floorWalls = data.map.floorWalls; this.cityMap.closedDoorKeys = new Set(data.map.closedDoorKeys); this.cityMap.snowPineTiles = new Set(data.map.snowPineTiles);
            this.cityMap.sandstormActive = data.map.sandstormActive; this.cityMap.sandstormTimeLeft = data.map.sandstormTimeLeft; this.cityMap.sandstormCooldown = data.map.sandstormCooldown;
            Object.assign(this.player, data.player); this.player.searchingContainer = null;
            Object.assign(this.inventory, data.inventory); this.inventory.discoveredItems = new Set(data.inventory.discoveredItems); this.inventory.researchedRecipes = new Set(data.inventory.researchedRecipes); this.inventory.researchedMaterials = new Set(data.inventory.researchedMaterials);
            Object.assign(this.timeSystem, data.time);
            this.barricades = data.structures.map(raw => { const b = new Barricade(raw.x, raw.y, raw.maxHealth, raw.type); Object.assign(b, raw); return b; });
            data.structures.forEach((raw, i) => { this.barricades[i].connections = (raw.connections || []).map(index => this.barricades[index]).filter(Boolean); });
            this.zombieManager.zombies = data.zombies.map(raw => { const config = ZOMBIE_TYPES[raw.type?.toUpperCase()] || ZOMBIE_TYPES.WALKER; const z = new Zombie(raw.x, raw.y, config); Object.assign(z, raw, { config }); return z; });
            Object.assign(this.zombieManager, data.horde); this.achievements = data.achievements || {}; this.gameTime = data.gameTime; this.score = data.score; this.kills = data.kills;
            this.survivalLives = data.mode; this.livesRemaining = data.livesRemaining; this.developerMode = data.gameMode === 'developer'; this.startMode = this.developerMode ? 'developer' : 'survival'; this.respawnX = data.respawnX ?? STARTER_APARTMENT.bed.x; this.respawnY = data.respawnY ?? STARTER_APARTMENT.bed.y; this.respawnFloor = data.respawnFloor || 0; this.state = 'playing'; this.centerCameraOnPlayer(); this.notifications.add('💾 世界存檔已載入。', '#86efac', 2.5); return true;
        } catch (error) { console.warn('讀取世界存檔失敗：', error); return false; }
    }

    unlockAchievement(id) {
        if (!this.achievementList?.some(entry => entry.id === id) || this.achievements[id]) return;
        this.pendingAchievements.add(id);
        let changed = true;
        while (changed) {
            changed = false;
            for (const achievement of this.achievementList) {
                if (!this.pendingAchievements.has(achievement.id) ||
                    !achievement.parents.every(parentId => this.achievements[parentId])) continue;
                this.pendingAchievements.delete(achievement.id);
                this.achievements[achievement.id] = true;
                this.notifications.add(`🏆 成就解鎖：${achievement.name}`, '#fbbf24', 3.2);
                changed = true;
            }
        }
    }

    worldToViewport(wx, wy, wz = 0) {
        const screen = IsoEngine.worldToScreen(wx, wy, wz, this.camera);
        const zoom = this.viewZoom;
        const cx = this.canvas.width / 2, cy = this.canvas.height / 2;
        return { x: cx + (screen.x - cx) * zoom, y: cy + (screen.y - cy) * zoom };
    }

    viewportToWorld(sx, sy, wz = 0) {
        const zoom = this.viewZoom;
        const cx = this.canvas.width / 2, cy = this.canvas.height / 2;
        const baseX = cx + (sx - cx) / zoom, baseY = cy + (sy - cy) / zoom;
        return IsoEngine.screenToWorld(baseX, baseY, this.camera, wz);
    }

    /**
     * 遊戲狀態邏輯更新
     * @param {number} dt 
     */
    openLootUI(container) {
        this.lootingContainer = container;
        this.lootingScroll = 0;
        this.sound.play('ui');
    }

    closeLootUI() {
        this.lootingContainer = null;
        this.lootingScroll = 0;
        this.sound.play('ui');
    }

    toggleInventoryUI() {
        this.inventoryOpen = !this.inventoryOpen;
        this.inventoryTab = 'bag';
        this.inventorySelectedSlot = null;
        this.craftingAtWorkbench = false;
        this.sound.play('ui');
    }

    getAimedTarget(mx = this.input.mousePos.x, my = this.input.mousePos.y) {
        let best = null;
        let bestDistance = Infinity;
        const consider = (object, kind, name, action, offsetY = 0, radius = 28, requiredTool = null, requiredTools = null) => {
            const activeBuilding = this.player.floorLevel > 0 ? this.cityMap.getBuildingAt(this.player.x, this.player.y) : null;
            const objectBuilding = this.cityMap.getBuildingAt(object.x, object.y);
            if (this.player.floorLevel > 0 && (!activeBuilding || objectBuilding?.id !== activeBuilding.id || (object.floorLevel ?? 0) !== this.player.floorLevel)) return;
            if (this.player.floorLevel === 0 && objectBuilding && (object.floorLevel ?? 0) > 0) return;
            const floorLevel = this.cityMap.getFloorLevelAt(object.x, object.y, this.player);
            const screen = this.worldToViewport(object.x, object.y, floorLevel);
            const distance = Math.hypot(mx - screen.x, my - screen.y + offsetY);
            if (distance <= radius && distance < bestDistance && this.cityMap.isVisibleToPlayer(object.x, object.y, this.player.x, this.player.y, this.player.floorLevel || 0)) {
                best = { object, kind, name, action, requiredTool, requiredTools };
                bestDistance = distance;
            }
        };
        for (const container of this.cityMap.containers) {
            if (container.isLooted && container.type !== 'storage_box') continue;
            const isCrop = container.type.startsWith('crop_') || container.type === 'crops' || container.type === 'berry_bush' || container.type === 'fruit_tree' || container.type === 'dry_weeds';
            const offset = container.type === 'crop_corn' || container.type === 'crops' ? 14 :
                (container.type === 'crop_pumpkin' || container.type === 'berry_bush' ? 8 : (container.type === 'ground_loot' ? 14 : 18));
            const inRange = this.cityMap.isWithinPlacementRange(Math.round(container.x), Math.round(container.y), this.player.x, this.player.y);
            const kind = container.type === 'ground_loot' ? 'ground_loot' : (isCrop ? 'harvestable' : 'container');
            let action;
            if (kind === 'ground_loot') action = inRange ? '右鍵點擊拾取' : '走近後右鍵點擊拾取';
            else if (container.type === 'cargo_container' && container.locked) action = inRange ? '裝備撬棍後長按 E 撬開' : '走近後裝備撬棍並長按 E 撬開';
            else if (container.type === 'cargo_container') action = inRange ? '長按 E 搜刮貨櫃' : '走近後長按 E 搜刮貨櫃';
            else if (container.type === 'fishing_spot') action = inRange ? '按 E 捕魚' : '走近湖邊後按 E 捕魚';
            else if (container.type === 'fruit_tree') action = inRange ? '長按左鍵採集果實' : '走近後長按左鍵採集果實';
            else if (container.type === 'storage_box') action = inRange ? '右鍵開啟儲物箱' : '走近後右鍵開啟儲物箱';
            else action = isCrop ? '長按左鍵徒手收割／採集' : (inRange ? '瞄準並按 E 檢查' : '走近後瞄準並按 E 檢查');
            consider(container, kind, container.name, action, offset, 30, null,
                container.type === 'storage_box' ? ['pickaxe', 'wrench', 'axe'] : null);
        }
        for (const prop of this.cityMap.scenery) {
            if (prop.type === 'collapsed_building') continue;
            if (prop.type === 'apartment_bed') {
                consider(prop, 'bed', '公寓床鋪', '右鍵設為重生點；夜間右鍵睡到早晨', 2, 30);
                continue;
            }
            if (prop.type === 'vehicle') {
                consider(prop, 'vehicle', '改裝車輛', this.cityMap.isWithinPlacementRange(Math.round(prop.x), Math.round(prop.y), this.player.x, this.player.y)
                    ? (prop.running ? '右鍵檢視零件；按 E 下車' : '右鍵檢查零件與改裝') : '走近車輛後右鍵檢查零件', 8, 48);
                continue;
            }
            if (['rabbit', 'deer', 'lizard', 'goat', 'bear', 'fox', 'boar'].includes(prop.type)) {
                const type = this.inventory.hotbar[this.input.selectedHotbarIndex]?.itemDef?.toolType;
                const ready = type === 'spear' || type === 'bow';
                const names = { rabbit: '草原野兔', deer: '林地野鹿', lizard: '沙漠蜥蜴', goat: '山地野山羊', bear: '針葉林棕熊', fox: '荒原狐狸', boar: '森林野豬' };
                consider(prop, 'wildlife', names[prop.type], ready ? '長按右鍵蓄力，放開投擲／射擊' : '裝備長矛或弓箭後長按右鍵狩獵', 2, 27, null);
                continue;
            }
            if (prop.type === 'mine_entrance') {
                consider(prop, 'landmark', '北境煤礦坑口', '使用石工鎬採掘周圍煤脈', 4, 34);
                continue;
            }
            const isSalvage = ['car_wreck', 'industrial_machine', 'generator_wreck', 'crane', 'ship_wreck', 'fishing_boat'].includes(prop.type);
            const requiredTools = isSalvage ? ['wrench', 'welding_torch'] : [prop.type === 'tree' ? 'axe' : (prop.type === 'timber_stack' ? 'saw' : 'pickaxe')];
            const requiredTool = requiredTools[0];
            const equippedToolType = this.inventory.hotbar[this.input.selectedHotbarIndex]?.itemDef?.toolType;
            const toolEquipped = requiredTools.includes(equippedToolType);
            const kind = isSalvage ? 'salvage' : prop.type === 'coal_vein' ? 'rock' : prop.type === 'timber_stack' ? 'tree' : prop.type;
            const label = prop.type === 'tree' ? '樹木' : prop.type === 'timber_stack' ? '廢木料堆' : prop.type === 'coal_vein' ? '煤礦礦脈' : prop.type === 'rock' ? '石塊' : prop.type === 'car_wreck' ? '報廢車輛' : prop.type === 'generator_wreck' ? '報廢發電機' : prop.type === 'crane' ? '報廢起重機' : prop.type === 'ship_wreck' ? '廢棄貨船' : prop.type === 'fishing_boat' ? '廢棄漁船' : '工業機械';
            const action = isSalvage
                ? (prop.type === 'car_wreck' ? '右鍵檢查零件／裝備板手長按左鍵拆解' :
                    equippedToolType === 'welding_torch' && !this.isGeneratorPowering(this.player.x, this.player.y)
                    ? '電焊槍需要附近發電機供電；可改用板手拆解'
                    : (toolEquipped ? '長按左鍵拆解並回收廢金屬' : '需要板手或電焊槍，長按左鍵拆解'))
                : (toolEquipped ? (prop.type === 'tree' ? '長按左鍵砍伐並收集木材' : prop.type === 'timber_stack' ? '使用手鋸長按左鍵回收木料' : prop.type === 'coal_vein' ? '使用石工鎬長按左鍵採煤' : '長按左鍵敲碎並收集石塊') : `裝備${ITEMS[requiredTool].name}後長按左鍵`);
            consider(prop, kind, label, action, prop.type === 'tree' ? 40 : 5, isSalvage ? 30 : (prop.type === 'tree' ? 28 : 23), requiredTool, requiredTools);
        }
        for (const structure of this.barricades) {
            if (!structure.isActive) continue;
            const inUseRange = this.cityMap.isWithinPlacementRange(Math.round(structure.x), Math.round(structure.y), this.player.x, this.player.y);
            if (structure.type === 'bed') {
                consider(structure, 'bed', '可攜式床鋪', inUseRange ? '右鍵設為重生點；夜間右鍵睡到早晨' : '走近床鋪後右鍵設定', 18, 32);
                continue;
            }
            const isWorkbench = ['workbench', 'metal_workbench', 'weapon_workbench'].includes(structure.type);
            const isGenerator = structure.type === 'wind_generator';
            const powerName = structure.type === 'power_wire' ? '電線' : structure.type === 'battery' ? '蓄電池' : null;
            const isCampfire = structure.type === 'campfire';
            const isRetort = structure.type === 'wood_retort';
            const isDieselEngine = structure.type === 'diesel_engine';
            const structureName = isWorkbench
                ? (structure.type === 'weapon_workbench' ? '廢土武器製作台' : structure.type === 'metal_workbench' ? '金屬加工工作台' : '木工工作台')
                : isCampfire ? '營火' : isRetort ? '木汽化爐' : isDieselEngine ? '柴油發動機'
                    : structure.type === 'gas_pipe' ? '木煤氣管線'
                        : structure.type === 'rabbit_trap' ? '野兔陷阱'
                            : powerName || (isGenerator ? '發電機轉軸' : structure.type === 'camp_lantern' ? '露營燈' : '功能方塊');
            const structureAction = isWorkbench
                ? (inUseRange ? '右鍵開啟工作台' : '走近工作台 10×10 格內再按右鍵')
                : isCampfire ? (inUseRange ? '右鍵開啟營火介面' : '走近營火後按右鍵開啟介面')
                    : isRetort ? (inUseRange ? '右鍵管理木材乾餾' : '走近乾餾器後按右鍵')
                        : isDieselEngine ? (inUseRange ? '右鍵管理柴油或木煤氣發動機' : '走近發動機後右鍵操作')
                        : structure.type === 'power_wire' ? '手持電線右鍵選取端點；長按左鍵拆解'
                            : structure.type === 'battery' ? `蓄電量 ${Math.floor(structure.charge)} / ${structure.capacity} 秒｜長按左鍵拆解`
                                : isGenerator ? (structure.addon ? '轉軸模組運轉中；長按左鍵拆解' : '轉軸等待風扇／水車模組；長按左鍵拆解')
                                    : '長按左鍵拆解';
            consider(structure, isWorkbench ? 'workbench' : (isCampfire ? 'campfire' : 'functional_block'),
                structureName, structureAction, 22, 32, null, ['pickaxe', 'wrench', 'axe']);
        }
        for (const stair of this.cityMap.stairwells) {
            const building = this.cityMap.buildings.find(candidate => candidate.id === stair.buildingId);
            const name = building?.name || '高樓';
            if (stair.floor === (this.player.floorLevel || 0)) {
                const directionName = stair.direction === 'up' ? '上樓梯' : '下樓梯';
                consider(stair, 'stairwell', `${name}${directionName}`, '靠近後右鍵點擊前往相鄰樓層', 5, 30);
            }
        }
        for (const building of this.cityMap.buildings) for (const door of building.doors || []) {
            const closed = this.cityMap.closedDoorKeys.has(`${door.x},${door.y}`);
            consider(door, 'door', closed ? '關閉的門' : '門', `右鍵${closed ? '打開' : '關閉'}`, 8, 22);
        }
        return best;
    }

    updatePowerSystem(dt) {
        const nodes = this.barricades.filter(structure => structure.isActive &&
            ['wind_generator', 'power_wire', 'battery'].includes(structure.type));
        const unvisited = new Set(nodes);
        this.powerComponents = [];

        while (unvisited.size) {
            const first = unvisited.values().next().value;
            unvisited.delete(first);
            const component = [first];
            for (let i = 0; i < component.length; i++) {
                const node = component[i];
                for (const candidate of [...unvisited]) {
                    if ((node.connections || []).includes(candidate)) {
                        unvisited.delete(candidate);
                        component.push(candidate);
                    }
                }
            }

            const generators = component.filter(node => node.type === 'wind_generator');
            const hasGenerator = generators.some(node =>
                (node.poweredByEngine?.running && Math.hypot(node.x - node.poweredByEngine.x, node.y - node.poweredByEngine.y) <= 1.5) ||
                (!node.poweredByEngine && !!node.addon));
            for (const generator of generators) if (generator.type === 'wind_generator' && generator.addon) generator.rotorAngle += dt * 3.5;
            const batteries = component.filter(node => node.type === 'battery');
            if (hasGenerator) {
                for (const battery of batteries) battery.charge = Math.min(battery.capacity, battery.charge + dt * 1.5);
            } else {
                let drain = dt;
                for (const battery of batteries) {
                    const used = Math.min(battery.charge, drain);
                    battery.charge -= used;
                    drain -= used;
                    if (drain <= 0) break;
                }
            }
            const storedPower = batteries.reduce((sum, battery) => sum + battery.charge, 0);
            this.powerComponents.push({ nodes: component, powered: hasGenerator || storedPower > 0 });
            if (hasGenerator || storedPower > 0) this.unlockAchievement('first_power');
        }
    }

    getPipedRetortsFor(target) {
        if (!target) return [];
        const pipes = this.barricades.filter(node => node.isActive && node.type === 'gas_pipe');
        const retorts = this.barricades.filter(node => node.isActive && node.type === 'wood_retort');
        const connected = [];
        for (const retort of retorts) {
            const frontier = pipes.filter(pipe => (pipe.floorLevel || 0) === (retort.floorLevel || 0) && Math.hypot(pipe.x - retort.x, pipe.y - retort.y) <= 1.5);
            const visited = new Set(frontier);
            for (let i = 0; i < frontier.length; i++) {
                const pipe = frontier[i];
                if ((target.floorLevel || 0) === (pipe.floorLevel || 0) && Math.hypot(pipe.x - target.x, pipe.y - target.y) <= 1.5) {
                    connected.push(retort);
                    break;
                }
                for (const candidate of pipes) {
                    if (visited.has(candidate) || (candidate.floorLevel || 0) !== (retort.floorLevel || 0) || Math.hypot(candidate.x - pipe.x, candidate.y - pipe.y) > 1.5) continue;
                    visited.add(candidate); frontier.push(candidate);
                }
            }
        }
        return connected;
    }

    engineHasWoodGas(engine) {
        return (engine.woodGasFuel || 0) > 0.02 || this.getPipedRetortsFor(engine).some(retort => (retort.woodGasStored || 0) > 0.02);
    }

    startDieselEngine(engine) {
        if (engine.dieselFuelSeconds > 0) engine.fuelMode = 'diesel';
        else if (this.engineHasWoodGas(engine)) engine.fuelMode = 'wood_gas';
        else {
            this.notifications.add('發動機需要柴油，或接通有木煤氣的管線。', '#fbbf24', 2.5);
            return false;
        }
        engine.running = true;
        this.notifications.add(engine.fuelMode === 'diesel' ? '🛢️ 柴油發動機已發動。' : '🫧 木煤氣發動機已發動。', '#a3e635', 2.5);
        return true;
    }

    updateDieselEngines(dt) {
        const engines = [
            ...this.barricades.filter(node => node.isActive && node.type === 'diesel_engine'),
            ...this.cityMap.scenery.filter(prop => prop.type === 'vehicle' && prop.engineInstalled)
        ];
        for (const engine of engines) {
            if (!engine.running) continue;
            if (engine.fuelMode === 'diesel') {
                engine.dieselFuelSeconds = Math.max(0, (engine.dieselFuelSeconds || 0) - dt);
                if (engine.dieselFuelSeconds <= 0) {
                    engine.running = false;
                    this.notifications.add('柴油耗盡，發動機已停止。', '#fbbf24', 3);
                }
            } else {
                const reserveTarget = 0.06;
                for (const retort of this.getPipedRetortsFor(engine)) {
                    const refill = Math.min(retort.woodGasStored || 0, Math.max(0, reserveTarget - (engine.woodGasFuel || 0)));
                    retort.woodGasStored -= refill;
                    engine.woodGasFuel = (engine.woodGasFuel || 0) + refill;
                    if (engine.woodGasFuel >= reserveTarget) break;
                }
                engine.woodGasFuel = Math.max(0, (engine.woodGasFuel || 0) - dt * 0.002);
                if (engine.woodGasFuel <= 0.0001) {
                    engine.running = false;
                    this.notifications.add('木煤氣供應中斷，發動機已停止。', '#fbbf24', 3);
                }
            }
        }
    }

    updateVehicleSystems(dt) {
        const vehicles = this.cityMap.scenery.filter(prop => prop.type === 'vehicle' && prop.engineInstalled);
        if (this.drivingVehicle && !vehicles.includes(this.drivingVehicle)) vehicles.push(this.drivingVehicle);
        for (const vehicle of vehicles) {
            const equipment = vehicle.vehicleEquipment || [];
            const parts = vehicle.vehicleParts || {};
            const drivingAndAiming = vehicle === this.drivingVehicle && !this.vehicleUI &&
                !this.vehicleControlCapture && this.input.isAttackPressed() &&
                equipment.includes('vehicle_turret');
            if (vehicle === this.drivingVehicle && equipment.includes('vehicle_turret') && this.aimWorld) {
                vehicle.turretAimAngle = Math.atan2(this.aimWorld.wy - vehicle.y, this.aimWorld.wx - vehicle.x);
            }
            if (drivingAndAiming && vehicle.running) {
                vehicle.turretCooldown = Math.max(0, (vehicle.turretCooldown || 0) - dt);
                if (vehicle.turretCooldown <= 0) {
                    if (this.inventory.removeItem('rifle_ammo', 1)) {
                        this.bullets.push(new Bullet({ x: vehicle.x, y: vehicle.y, z: (vehicle.z || 0) + 0.65,
                            angle: vehicle.turretAimAngle, speed: 32, damage: 40, range: 26,
                            shooter: 'vehicle', projectileType: 'vehicle_turret',
                            floorLevel: vehicle.floorLevel || 0, buildingId: vehicle.buildingId || null }));
                        vehicle.turretCooldown = 0.32;
                        this.sound?.play('gun');
                    } else {
                        vehicle.turretCooldown = 0.8;
                        if (this.gameTime >= (vehicle.turretNoAmmoNoticeAt || 0)) {
                            this.notifications.add('車載砲塔需要步槍子彈。', '#fbbf24', 1.4);
                            vehicle.turretNoAmmoNoticeAt = this.gameTime + 2;
                        }
                    }
                }
                continue;
            }
            if (vehicle.running && equipment.includes('vehicle_turret') && parts.battery) {
                vehicle.turretCooldown = Math.max(0, (vehicle.turretCooldown || 0) - dt);
                if (vehicle.turretCooldown <= 0) {
                    const target = this.zombieManager.zombies.find(z => z.isActive && (z.floorLevel || 0) === (vehicle.floorLevel || 0) &&
                        (!(vehicle.floorLevel > 0) || this.cityMap.getBuildingAt(z.x, z.y)?.id === vehicle.buildingId) &&
                        Math.hypot(z.x - vehicle.x, z.y - vehicle.y) <= 16);
                    if (target && this.inventory.removeItem('rifle_ammo', 1)) {
                        const angle = Math.atan2(target.y - vehicle.y, target.x - vehicle.x);
                        this.bullets.push(new Bullet({ x: vehicle.x, y: vehicle.y, z: (vehicle.z || 0) + 0.65,
                            angle, speed: 27, damage: 36, range: 18, projectileType: 'vehicle_turret',
                            floorLevel: vehicle.floorLevel || 0, buildingId: vehicle.buildingId || null }));
                        vehicle.turretCooldown = 0.8;
                    } else if (!target) vehicle.turretCooldown = 0.25;
                    else vehicle.turretCooldown = 0.8;
                }
            }
        }

        const vehicle = this.drivingVehicle;
        if (vehicle?.running && (vehicle.vehicleEquipment || []).includes('vehicle_ram') && (vehicle.speed || 0) >= 2.4) {
            vehicle.ramCooldown = Math.max(0, (vehicle.ramCooldown || 0) - dt);
            if (vehicle.ramCooldown <= 0) {
                const zombie = this.zombieManager.zombies.find(z => z.isActive && (z.floorLevel || 0) === (vehicle.floorLevel || 0) &&
                    Math.hypot(z.x - vehicle.x, z.y - vehicle.y) <= 1.2);
                if (zombie) {
                    const angle = Math.atan2(zombie.y - vehicle.y, zombie.x - vehicle.x);
                    this.particleSystem.addBlood(zombie.x, zombie.y, angle, 7);
                    zombie.takeDamage(58, angle, 1.8);
                    vehicle.ramCooldown = 0.7;
                    this.notifications.add('🚙 車頭撞擊裝甲擊中殭屍！', '#fbbf24', 1.2);
                }
            }
        }
    }

    damageAnimal(animal, damage, angle, floorLevel = 0, buildingId = null) {
        if (!animal || !this.cityMap.scenery.includes(animal) || (animal.floorLevel || 0) !== (floorLevel || 0)) return;
        if ((floorLevel || 0) > 0 && this.cityMap.getBuildingAt(animal.x, animal.y)?.id !== buildingId) return;
        const toughness = { rabbit: 18, lizard: 20, fox: 28, deer: 42, goat: 36, boar: 48, bear: 110 }[animal.type] || 30;
        if (!Number.isFinite(animal.maxHealth)) animal.maxHealth = toughness;
        animal.health = (animal.health ?? toughness) - damage;
        this.particleSystem.addBlood(animal.x, animal.y, angle, 6);
        this.particleSystem.addFloatingText(animal.x, animal.y, `-${damage}`, '#fecaca');
        this.sound?.play('damage');
        if (animal.health > 0) {
            animal.x += Math.cos(angle) * 0.9; animal.y += Math.sin(angle) * 0.9;
            animal.isoDepth = IsoEngine.getDepth(animal.x, animal.y, 0.15);
            this.notifications.add('攻擊命中生物！牠受傷並移動了。', '#fde68a', 1.2);
            return;
        }
        const meatId = animal.type === 'lizard' ? 'raw_lizard' : animal.type === 'rabbit' ? 'rabbit_meat' : 'raw_game_meat';
        const meatCount = animal.type === 'bear' ? 4 + Math.floor(Math.random() * 4) : animal.type === 'deer' ? 3 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 2);
        const animalName = animal.type === 'bear' ? '棕熊' : animal.type === 'deer' ? '野鹿' : animal.type === 'goat' ? '山羊' : animal.type === 'fox' ? '狐狸' : animal.type === 'boar' ? '野豬' : animal.type === 'lizard' ? '蜥蜴' : '野兔';
        this.cityMap.scenery.splice(this.cityMap.scenery.indexOf(animal), 1);
        const carcass = new Container({ id: `carcass_${animal.type}_${Date.now()}_${Math.floor(Math.random() * 9999)}`, x: animal.x, y: animal.y, type: 'ground_loot', name: `${animalName}遺體`, searchTime: 0.2, lootPool: [{ itemId: meatId, minCount: meatCount, maxCount: meatCount, chance: 1 }] });
        carcass.items = [{ item: ITEMS[meatId], count: meatCount }]; carcass.isCarcass = true; carcass.carcassSpecies = animal.type;
        carcass.floorLevel = floorLevel || 0; carcass.buildingId = buildingId; this.cityMap.containers.push(carcass);
        this.unlockAchievement('first_hunt');
        this.notifications.add(`☠️ ${animalName}倒下了；可到遺體旁右鍵收集。`, '#86efac', 2.4);
    }

    resolveMeleeAttackAgainstAnimals(swing) {
        if (!swing) return;
        const animals = this.cityMap.scenery.filter(prop => ['rabbit', 'deer', 'lizard', 'goat', 'bear', 'fox', 'boar'].includes(prop.type));
        for (const animal of animals) {
            const dx = animal.x - this.player.x, dy = animal.y - this.player.y, distance = Math.hypot(dx, dy);
            if (distance > swing.range || (animal.floorLevel || 0) !== (this.player.floorLevel || 0)) continue;
            const angle = Math.atan2(dy, dx); let difference = Math.abs(angle - swing.angle);
            while (difference > Math.PI) difference = Math.abs(difference - Math.PI * 2);
            if (difference < 1.1) this.damageAnimal(animal, swing.damage, swing.angle, this.player.floorLevel, this.cityMap.getBuildingAt(this.player.x, this.player.y)?.id || null);
        }
    }

    setBedRespawn(bed) {
        this.respawnX = bed.x; this.respawnY = bed.y; this.respawnFloor = bed.floorLevel || this.player.floorLevel || 0;
        this.notifications.add('🛏️ 已將此床設為重生點。', '#86efac', 2.2);
        if (this.timeSystem.isNight()) {
            if (this.timeSystem.currentHour >= 20) this.timeSystem.currentDay++;
            this.timeSystem.currentHour = 6; this.timeSystem.lastHour = 6;
            this.timeSystem.hasWarnedDusk = false; this.timeSystem.hasWarnedNight = false; this.timeSystem.hasRewardedDawn = true;
            this.player.stamina = this.player.maxStamina || 100; this.player.health = Math.min(100, this.player.health + 25);
            this.dayBannerTimer = 4.5;
            this.notifications.add('🌅 睡到清晨 06:00，體力恢復。', '#fef08a', 3);
        }
        this.saveWorld();
    }

    openEngineUI(engine) { this.engineUI = engine; }
    closeEngineUI() { this.engineUI = null; }

    ensureVehicleParts(vehicle) {
        if (!vehicle.vehicleParts) {
            vehicle.vehicleParts = {
                engine: vehicle.engineInstalled ?? Math.random() < 0.5,
                tires: Math.floor(Math.random() * 5),
                battery: Math.random() < 0.45
            };
            vehicle.engineInstalled = vehicle.vehicleParts.engine;
            vehicle.dieselFuelSeconds ||= 0;
            vehicle.woodGasFuel ||= 0;
            vehicle.running = false;
            vehicle.connections ||= [];
            vehicle.vehicleEquipment ||= Array(6).fill(null);
        }
        vehicle.vehicleEquipment ||= Array(6).fill(null);
        return vehicle.vehicleParts;
    }

    isVehicleReady(vehicle) {
        const parts = this.ensureVehicleParts(vehicle);
        return !!parts.engine && parts.tires >= 4;
    }

    openVehicleUI(vehicle) {
        this.ensureVehicleParts(vehicle);
        this.vehicleUI = vehicle;
    }

    closeVehicleUI() { this.vehicleUI = null; }

    handleVehicleUIClick(mx, my) {
        const vehicle = this.vehicleUI;
        if (!vehicle) return;
        const ui = HUD.getVehicleLayout(this.canvas.width, this.canvas.height);
        const inside = rect => mx >= rect.x && mx <= rect.x + rect.w && my >= rect.y && my <= rect.y + rect.h;
        const parts = this.ensureVehicleParts(vehicle);
        if (inside(ui.close)) { this.closeVehicleUI(); return; }
        if (inside(ui.engine) && !parts.engine) {
            const itemId = this.inventory.getItemCount('vehicle_engine') > 0 ? 'vehicle_engine' : 'diesel_engine';
            if (this.inventory.removeItem(itemId, 1)) {
                parts.engine = true; vehicle.engineInstalled = true; vehicle.dieselFuelSeconds ||= 0;
                this.notifications.add('🔧 已安裝引擎；還需燃料才能發動。', '#a3e635', 2.5);
            } else this.notifications.add('需要一具可用汽車引擎或柴油發動機。', '#fbbf24', 2.5);
            return;
        }
        if (inside(ui.tire) && parts.tires < 4) {
            if (this.inventory.removeItem('tire', 1)) { parts.tires++; this.notifications.add(`🛞 已安裝輪胎（${parts.tires}/4）。`, '#a3e635', 2); }
            else this.notifications.add('背包裡沒有完好輪胎。', '#fbbf24', 2);
            return;
        }
        if (inside(ui.battery) && !parts.battery) {
            if (this.inventory.removeItem('vehicle_battery', 1)) { parts.battery = true; this.notifications.add('🔋 已裝上汽車電瓶。', '#a3e635', 2); }
            else this.notifications.add('背包裡沒有汽車電瓶。', '#fbbf24', 2);
            return;
        }
        const upgradeIndex = ui.upgrades.findIndex(inside);
        if (upgradeIndex >= 0) {
            const requiredId = ['vehicle_headlights', 'vehicle_turret', 'vehicle_ram', 'vehicle_upgrade', 'vehicle_upgrade', 'vehicle_upgrade'][upgradeIndex];
            if (vehicle.vehicleEquipment[upgradeIndex]) {
                const oldId = vehicle.vehicleEquipment[upgradeIndex];
                if (this.inventory.canAddItem(ITEMS[oldId], 1)) {
                    this.inventory.addItem(ITEMS[oldId], 1);
                    vehicle.vehicleEquipment[upgradeIndex] = null;
                    this.notifications.add(`已拆下${ITEMS[oldId]?.name || oldId}。`, '#cbd5e1', 2);
                } else this.notifications.add('背包沒有空位，無法拆下此配件。', '#f87171', 2);
            } else if (this.inventory.removeItem(requiredId, 1)) {
                vehicle.vehicleEquipment[upgradeIndex] = requiredId;
                this.notifications.add(`🔧 已安裝${ITEMS[requiredId]?.name || requiredId}。`, '#a3e635', 2);
            } else this.notifications.add(`需要${ITEMS[requiredId]?.name || '車輛改裝模組'}。`, '#fbbf24', 2);
            return;
        }
        if (inside(ui.fuel)) {
            if (this.inventory.removeItem('diesel_fuel', 1)) { vehicle.dieselFuelSeconds = (vehicle.dieselFuelSeconds || 0) + 180; this.notifications.add('⛽ 已加入三分鐘份量的柴油。', '#fbbf24', 2); }
            else this.notifications.add('背包裡沒有柴油。', '#fbbf24', 2);
            return;
        }
        if (inside(ui.drive)) {
            if (!this.isVehicleReady(vehicle)) { this.notifications.add('車輛需要可用引擎和四個完好輪胎。', '#f87171', 2.5); return; }
            if (!vehicle.running) {
                if (vehicle.dieselFuelSeconds <= 0) { this.notifications.add('請先加柴油再發動。', '#fbbf24', 2); return; }
                vehicle.running = true; vehicle.fuelMode = 'diesel';
            }
            if (vehicle.type === 'car_wreck') this.cityMap.grid[Math.round(vehicle.x)][Math.round(vehicle.y)] = vehicle.groundTile ?? TILE_TYPES.ROAD;
            vehicle.type = 'vehicle'; this.drivingVehicle = vehicle;
            vehicle.heading = Number.isFinite(vehicle.heading) ? vehicle.heading : this.player.aimAngle;
            this.player.x = vehicle.x; this.player.y = vehicle.y; this.player.radius = 0.55;
            this.closeVehicleUI(); this.unlockAchievement('first_drive');
            this.notifications.add('🚙 車輛已發動；使用 WASD 行駛，按 E 下車。', '#a3e635', 3);
        }
    }

    beginEngineGeneratorConnection(engine) {
        this.pendingEngineLink = engine;
        this.closeEngineUI();
        this.notifications.add('將發電機放在發動機旁邊，再右鍵點擊發電機完成傳動連接。', '#38bdf8', 3.2);
    }

    handleEngineUIClick(mx, my) {
        const engine = this.engineUI;
        if (!engine) return;
        const ui = HUD.getEngineLayout(this.canvas.width, this.canvas.height, engine.type === 'vehicle');
        const inside = rect => mx >= rect.x && mx <= rect.x + rect.w && my >= rect.y && my <= rect.y + rect.h;
        if (inside(ui.close)) { this.closeEngineUI(); return; }
        if (inside(ui.addDiesel)) {
            if (this.inventory.removeItem('diesel_fuel', 1)) {
                engine.dieselFuelSeconds = (engine.dieselFuelSeconds || 0) + 180;
                this.notifications.add('⛽ 加入一份柴油，可供發動機運轉 3 分鐘。', '#fbbf24', 2.5);
            } else this.notifications.add('背包裡沒有柴油。', '#fbbf24', 2);
            return;
        }
        if (inside(ui.addGas)) {
            if (this.inventory.removeItem('wood_gas', 1)) {
                engine.woodGasFuel = (engine.woodGasFuel || 0) + 1;
                this.notifications.add('🫧 已將木煤氣充入發動機氣體緩衝槽。', '#38bdf8', 2.5);
            } else this.notifications.add('沒有可用的木煤氣；也可接上乾餾器管線。', '#fbbf24', 2.5);
            return;
        }
        if (inside(ui.toggle)) {
            if (engine.running) {
                engine.running = false;
                this.notifications.add('發動機已熄火。', '#cbd5e1', 1.8);
            } else this.startDieselEngine(engine);
            return;
        }
        if (inside(ui.connect) && !engine.connectedGenerator) {
            this.beginEngineGeneratorConnection(engine);
            return;
        }
        if (ui.drive && inside(ui.drive) && engine.type === 'vehicle') {
            if (!engine.running) this.notifications.add('先發動車輛再上車。', '#fbbf24', 2);
            else {
                this.drivingVehicle = engine;
                this.player.x = engine.x; this.player.y = engine.y;
                this.player.radius = 0.55;
                this.closeEngineUI();
                this.unlockAchievement('first_drive');
                this.notifications.add('🚙 已上車。WASD 駕駛，按 E 下車。', '#a3e635', 3);
            }
        }
    }

    openCampfireUI(fire) {
        this.campfireUI = fire;
        this.sound.play('ui');
        this.sound.play('ui');
        this.fireIgniteArmed = false;
        fire.igniteProgress = 0;
        fire.grillSlots ||= Array.from({ length: 4 }, () => null);
    }

    closeCampfireUI() {
        if (this.campfireUI) this.campfireUI.igniteProgress = 0;
        this.campfireUI = null;
        this.fireIgniteArmed = true;
    }

    handleCampfireUIClick(mx, my) {
        const fire = this.campfireUI;
        if (!fire) return;
        fire.grillSlots ||= Array.from({ length: 4 }, () => null);
        const ui = HUD.getCampfireLayout(this.canvas.width, this.canvas.height);
        const inside = rect => mx >= rect.x && mx <= rect.x + rect.w && my >= rect.y && my <= rect.y + rect.h;
        if (inside(ui.close)) { this.closeCampfireUI(); return; }
        if (inside(ui.wood) || inside(ui.charcoal) || inside(ui.tinder)) return;
        const index = ui.grillSlots.findIndex(inside);
        if (index < 0) return;
        const grillSlot = fire.grillSlots[index];
        if (grillSlot) {
            const itemId = grillSlot.state === 'burnt' ? 'burnt_food' :
                grillSlot.state === 'cooked' ? grillSlot.cookedItemId : grillSlot.rawItemId;
            const item = ITEMS[itemId];
            if (!item || !this.inventory.canAddItem(item, 1)) {
                this.notifications.add('背包沒有空位，食物留在烤架上。', '#f87171', 2);
                return;
            }
            this.inventory.addItem(item, 1);
            fire.grillSlots[index] = null;
            this.notifications.add('🍽️ 已取下' + (grillSlot.state === 'raw' ? '生的' : '') + item.name + '。', '#86efac', 2);
            return;
        }
        this.putCampfireFoodInSlot(this.input.selectedHotbarIndex, index);
    }

    putCampfireFoodInSlot(sourceIndex, grillIndex) {
        const fire = this.campfireUI;
        if (!fire || fire.grillSlots?.[grillIndex]) return false;
        const active = this.inventory.getSlot(sourceIndex);
        const foodId = active?.type === 'item' ? active.id : null;
        const recipes = {
            rabbit_meat: { cookedItemId: 'cooked_rabbit', cookTime: 30 },
            raw_game_meat: { cookedItemId: 'cooked_game_meat', cookTime: 30 },
            raw_lizard: { cookedItemId: 'cooked_lizard', cookTime: 30 },
            raw_fish: { cookedItemId: 'cooked_fish', cookTime: 30 }
        };
        const recipe = recipes[foodId];
        if (!recipe) {
            this.notifications.add('只能放入生肉或生魚；請從背包拖到空烤架格。', '#fbbf24', 2.5);
            return false;
        }
        if (!this.inventory.removeFromSlot(sourceIndex, 1)) {
            this.notifications.add('無法從背包取出這份食物。', '#f87171', 2);
            return false;
        }
        fire.grillSlots[grillIndex] = { rawItemId: foodId, cookedItemId: recipe.cookedItemId, cookTime: recipe.cookTime, progress: 0, state: 'raw' };
        this.notifications.add('🥩 已將' + ITEMS[foodId].name + '放入第 ' + (grillIndex + 1) + ' 格。', '#fbbf24', 2);
        return true;
    }

    putCampfireFuelInFire(sourceIndex, fuelType) {
        const fire = this.campfireUI;
        const source = this.inventory.getSlot(sourceIndex);
        const itemId = source?.type === 'item' ? source.id : null;
        const accepted = { wood: 'wood_plank', tinder: 'fire_starter', charcoal: 'charcoal' };
        if (!fire || itemId !== accepted[fuelType]) return false;
        if (fuelType === 'tinder' && fire.kindling >= 1) {
            this.notifications.add('引火物欄一次只需要一份，已經放好了。', '#a3e635', 2);
            return false;
        }
        if (!this.inventory.removeFromSlot(sourceIndex, 1)) return false;
        if (fuelType === 'wood') fire.fuelLogs++;
        else if (fuelType === 'charcoal') fire.fuelCharcoal++;
        else fire.kindling = 1;
        const label = fuelType === 'wood' ? '木柴' : fuelType === 'charcoal' ? '木炭' : '引火物';
        this.notifications.add(`已將${label}放進營火燃料欄。`, '#fbbf24', 1.8);
        return true;
    }
    openRetortUI(retort) {
        this.retortUI = retort;
        retort.gasFlareProgress = 0;
    }

    closeRetortUI() {
        if (this.retortUI) this.retortUI.gasFlareProgress = 0;
        this.retortUI = null;
    }

    handleRetortUIClick(mx, my) {
        const retort = this.retortUI;
        if (!retort) return;
        const ui = HUD.getRetortLayout(this.canvas.width, this.canvas.height);
        const inside = rect => mx >= rect.x && mx <= rect.x + rect.w && my >= rect.y && my <= rect.y + rect.h;
        if (inside(ui.close)) { this.closeRetortUI(); return; }
        if (inside(ui.addWood)) {
            if (this.inventory.getItemCount('wood_plank') < 2 || !this.inventory.removeItem('wood_plank', 2)) {
                this.notifications.add('投入乾餾需要 2 份木材。', '#fbbf24', 2);
            } else {
                retort.woodInput += 2;
                this.notifications.add('🪵 已放入兩份木材。', '#fbbf24', 1.8);
            }
            return;
        }
        if (inside(ui.start)) {
            if (retort.isDistilling) this.notifications.add('乾餾尚未完成。', '#fbbf24', 1.8);
            else if (!retort.isHeated) this.notifications.add('需要把鐵桶乾餾器放在已點燃的營火上。', '#fbbf24', 2.5);
            else if (retort.woodInput < 2) this.notifications.add('鐵桶中至少要有 2 份木材。', '#fbbf24', 2);
            else {
                retort.woodInput -= 2;
                retort.isDistilling = true;
                retort.distillProgress = 0;
                this.notifications.add('🛢️ 開始 12 分鐘木材乾餾；木煤氣會持續釋放。', '#cbd5e1', 3);
            }
            return;
        }
        if (inside(ui.takeCharcoal)) {
            const count = retort.charcoalStored || 0;
            if (!count) return;
            if (!this.inventory.canAddItem(ITEMS.charcoal, count)) this.notifications.add('背包空間不足，木炭留在桶中。', '#f87171', 2);
            else {
                this.inventory.addItem(ITEMS.charcoal, count);
                retort.charcoalStored = 0;
                this.notifications.add('⬛ 收取木炭 x' + count + '。', '#cbd5e1', 2);
            }
            return;
        }
        if (inside(ui.takeGas)) {
            const count = Math.floor(retort.woodGasStored || 0);
            if (!retort.gasPipeConnected) this.notifications.add('先在乾餾桶旁放置木煤氣管線。', '#fbbf24', 2);
            else if (!count) this.notifications.add('目前沒有可收集的木煤氣。', '#fbbf24', 2);
            else if (!this.inventory.canAddItem(ITEMS.wood_gas, count)) this.notifications.add('背包空間不足，木煤氣留在桶中。', '#f87171', 2);
            else {
                this.inventory.addItem(ITEMS.wood_gas, count);
                retort.woodGasStored = 0;
                retort.gasLeakTimer = 0;
                this.notifications.add('🫧 收取木煤氣 x' + count + '。', '#38bdf8', 2);
            }
        }
    }

    updateRetortUI(dt) {
        const retort = this.retortUI;
        if (!retort) return;
        if (this.input.isAttackTriggered()) this.handleRetortUIClick(this.input.mouseDownPos.x, this.input.mouseDownPos.y);
    }

    updateRetorts(dt) {
        for (const retort of this.barricades.filter(item => item.isActive && item.type === 'wood_retort')) {
            const hasGasPipe = this.barricades.some(pipe => pipe.isActive && pipe.type === 'gas_pipe' &&
                (pipe.floorLevel || 0) === (retort.floorLevel || 0) && Math.hypot(pipe.x - retort.x, pipe.y - retort.y) <= 1.5);
            if (retort.gasPipeConnected && !hasGasPipe && retort.woodGasStored > 0) retort.gasLeakTimer = 15;
            retort.gasPipeConnected = hasGasPipe;
            const fire = this.barricades.find(item => item.isActive && item.type === 'campfire' &&
                (item.floorLevel || 0) === (retort.floorLevel || 0) &&
                Math.hypot(item.x - retort.x, item.y - retort.y) < 0.65);
            retort.isHeated = !!fire?.isLit && fire.temperature >= 110;
            retort.gasBurning = !!retort.isDistilling && retort.isHeated && !retort.gasPipeConnected;
            if (retort.isDistilling && retort.isHeated) {
                const activeDt = Math.min(dt, Math.max(0, retort.distillDuration - retort.distillProgress));
                retort.distillProgress += activeDt;
                if (retort.gasPipeConnected) retort.woodGasStored = Math.min(999, (retort.woodGasStored || 0) + activeDt / retort.distillDuration);
                if (retort.distillProgress >= retort.distillDuration) {
                    retort.isDistilling = false;
                    retort.distillProgress = retort.distillDuration;
                    retort.charcoalStored += 2;
                    this.unlockAchievement('first_retort');
                    this.notifications.add('🛢️ 乾餾完成：取得 2 份木炭' + (retort.gasPipeConnected ? '，木煤氣已由管線收集。' : '；木煤氣已在空氣中燃燒。'), '#cbd5e1', 3.5);
                }
            }
            if (!retort.gasPipeConnected) retort.woodGasStored = 0;
        }
    }

    updateCampfireUI(dt) {
        const fire = this.campfireUI;
        if (!fire) return;
        if (!this.input.isRightMouseDown && this.input.isRightClickReleased()) this.fireIgniteArmed = true;
        const ui = HUD.getCampfireLayout(this.canvas.width, this.canvas.height);
        const pointer = this.input.mousePos;
        const overIgnite = pointer.x >= ui.ignite.x && pointer.x <= ui.ignite.x + ui.ignite.w && pointer.y >= ui.ignite.y && pointer.y <= ui.ignite.y + ui.ignite.h;
        if (this.input.isRightMouseDown && this.fireIgniteArmed && overIgnite && !fire.isLit) {
            const toolType = this.inventory.hotbar[this.input.selectedHotbarIndex]?.itemDef?.toolType;
            const ignition = { lighter: [1, 2], flint: [2.6, 5], fire_drill: [7.5, 22] }[toolType];
            const hasFuel = fire.fuelLogs > 0 || fire.fuelCharcoal > 0;
            if (!hasFuel || !fire.kindling || !ignition) {
                fire.igniteProgress = 0;
                if (this.input.isRightClickTriggered()) this.notifications.add(!hasFuel ? '先添木柴或木炭，再點火。' : !fire.kindling ? '先放入一份引火物，再點火。' : '請裝備打火機、打火石或鑽木取火組。', '#fbbf24', 2);
            } else {
                fire.igniteDuration = ignition[0];
                fire.igniteProgress = Math.min(ignition[0], fire.igniteProgress + dt);
                if (fire.igniteProgress >= ignition[0]) {
                    fire.kindling--;
                    fire.isLit = true;
                    this.sound.play('fire');
                    fire.burnTimer = Math.max(fire.burnTimer, 0);
                    fire.burnDamageTimer = 0;
                    fire.igniteProgress = 0;
                    this.player.stamina = Math.max(0, this.player.stamina - ignition[1]);
                    this.unlockAchievement('first_fire');
                    this.notifications.add('🔥 營火點著了，正在升溫。', '#fb923c', 2.5);
                }
            }
        } else if (!this.input.isRightMouseDown || !overIgnite) fire.igniteProgress = 0;
        if (this.input.isAttackTriggered()) this.handleCampfireUIClick(pointer.x, pointer.y);
        this.updateCampfires(dt);
        this.updateRetorts(dt);
    }

    updateCampfires(dt) {
        for (const fire of this.barricades.filter(item => item.isActive && item.type === 'campfire')) {
            if (!fire.isLit) {
                fire.temperature = Math.max(20, (fire.temperature || 20) - dt * 12);
                continue;
            }
            if (fire.burnTimer <= 0) {
                if (fire.fuelCharcoal > 0) {
                    fire.fuelCharcoal--;
                    fire.activeFuelType = 'charcoal';
                    fire.burnTimer = 150;
                } else if (fire.fuelLogs > 0) {
                    fire.fuelLogs--;
                    fire.activeFuelType = 'wood';
                    fire.burnTimer = 60;
                } else {
                    fire.isLit = false;
                    fire.temperature = Math.max(20, fire.temperature - dt * 8);
                    continue;
                }
            }
            fire.burnTimer -= dt;
            const heatRate = fire.activeFuelType === 'charcoal' ? 82 : 55;
            const maxTemperature = fire.activeFuelType === 'charcoal' ? 650 : 450;
            fire.temperature = Math.min(maxTemperature, (fire.temperature || 20) + dt * heatRate);
            fire.burnDamageTimer -= dt;
            if (fire.cookingItemId && !fire.cookedItemId && fire.temperature >= 110) {
                fire.cookingProgress += dt * Math.min(1.5, fire.temperature / 260);
                if (fire.cookingProgress >= fire.cookingDuration) {
                    fire.cookedItemId = fire.cookingOutputId;
                    fire.cookingItemId = null;
                    this.notifications.add(`🍖 ${ITEMS[fire.cookedItemId]?.name || '食物'}烤好了，可從營火取下。`, '#86efac', 2.5);
                }
            }
            fire.grillSlots ||= Array.from({ length: 4 }, () => null);
            for (const grillSlot of fire.grillSlots) {
                if (!grillSlot || fire.temperature < 110) continue;
                grillSlot.progress += dt;
                if (grillSlot.state === 'raw' && grillSlot.progress >= grillSlot.cookTime) {
                    grillSlot.state = 'cooked';
                    this.unlockAchievement('first_cook');
                    this.notifications.add('🍖 ' + (ITEMS[grillSlot.cookedItemId]?.name || '食物') + '烤好了，繼續加熱會燒焦。', '#86efac', 2.5);
                } else if (grillSlot.state === 'cooked' && grillSlot.progress >= grillSlot.cookTime * 1.7) {
                    grillSlot.state = 'burnt';
                    this.notifications.add('🔥 烤架上的食物燒焦了。', '#f87171', 3);
                }
            }
            if (fire.burnDamageTimer > 0) continue;
            fire.burnDamageTimer = 1;
            const playerOnFireFloor = (this.player.floorLevel || 0) === (fire.floorLevel || 0) &&
                ((fire.floorLevel || 0) === 0 || this.cityMap.getBuildingAt(this.player.x, this.player.y)?.id === fire.buildingId);
            if (!this.developerMode && playerOnFireFloor && Math.hypot(this.player.x - fire.x, this.player.y - fire.y) < 0.8) this.player.health = Math.max(0, this.player.health - 5);
            for (const zombie of this.zombieManager.zombies) {
                const sameFloor = (zombie.floorLevel || 0) === (fire.floorLevel || 0) &&
                    ((fire.floorLevel || 0) === 0 || this.cityMap.getBuildingAt(zombie.x, zombie.y)?.id === this.cityMap.getBuildingAt(fire.x, fire.y)?.id);
                if (zombie.isActive && sameFloor && Math.hypot(zombie.x - fire.x, zombie.y - fire.y) < 0.8) zombie.takeDamage(8, 0, 0);
            }
        }
    }

    updateRabbitTraps(dt) {
        for (const trap of this.barricades.filter(item => item.isActive && item.type === 'rabbit_trap' && !item.caught)) {
            trap.timer = (trap.timer || 0) + dt;
            const rabbit = this.cityMap.scenery.find(prop => prop.type === 'rabbit' && Math.hypot(prop.x - trap.x, prop.y - trap.y) < 2.5);
            if (!rabbit || trap.timer < 12) continue;
            this.cityMap.scenery.splice(this.cityMap.scenery.indexOf(rabbit), 1);
            trap.caught = true;
            this.cityMap.containers.push(new Container({
                id: `trap_catch_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
                x: trap.x, y: trap.y, type: 'ground_loot', name: '陷阱捕獲的野兔', searchTime: 0.2,
                lootPool: [{ itemId: 'rabbit_meat', minCount: 1, maxCount: 2, chance: 1 }]
            }));
            this.notifications.add('🪤 陷阱捕獲了一隻野兔，右鍵撿取肉。', '#a3e635', 3);
        }
    }

    isGeneratorPowering(x, y) {
        return this.powerComponents.some(component => component.powered &&
            component.nodes.some(node => Math.hypot(node.x - x, node.y - y) <= 1.65));
    }

    craft(recipe) {
        if (!recipe || !this.inventory.hasDiscoveredMaterials(recipe)) {
            this.notifications.add('🔒 尚未解鎖此配方；請先取得相關材料。', '#94a3b8', 2.0);
            return false;
        }
        if (!recipe || recipe.materials.some(m => this.inventory.getItemCount(m.itemId) < m.count)) {
            this.notifications.add('⚠️ 合成材料不足！', '#f59e0b', 2.0);
            return false;
        }
        const requiredStation = recipe.reqWorkbench === true ? 'workbench' : recipe.reqWorkbench;
        if (requiredStation && !this.barricades.some(b => b.isActive && b.type === requiredStation &&
            this.cityMap.isWithinPlacementRange(Math.round(b.x), Math.round(b.y), this.player.x, this.player.y))) {
            const stationName = requiredStation === 'weapon_workbench' ? '廢土武器製作台' : requiredStation === 'metal_workbench' ? '金屬加工工作台' : '木工工作台';
            this.notifications.add(`⚠️ 需要靠近${stationName}才能製作！`, '#f59e0b', 2.0);
            return false;
        }
        const output = recipe.outputItem;
        if (output.isWeapon) {
            const hotbarSlot = this.inventory.hotbar.findIndex(s => !s);
            const bagSlot = hotbarSlot < 0 ? this.inventory.items.findIndex(s => !s) : -1;
            if (hotbarSlot < 0 && bagSlot < 0) {
                this.notifications.add('⚠️ 背包沒有空位，無法放入武器。', '#f59e0b', 2.0);
                return false;
            }
            const weapon = WEAPONS[output.weaponKey];
            if (!weapon) return false;
            for (const material of recipe.materials) this.inventory.removeItem(material.itemId, material.count);
            const weaponItem = { id: weapon.id, name: weapon.name, icon: '🔫', category: 'weapon', weaponDef: weapon };
            const slot = { type: 'weapon', id: weapon.id, itemDef: weaponItem, weaponDef: { ...weapon, attachments: [] }, loadedAmmo: 0 };
            if (hotbarSlot >= 0) {
                this.inventory.hotbar[hotbarSlot] = slot;
                this.input.selectedHotbarIndex = hotbarSlot;
            } else {
                this.inventory.items[bagSlot] = slot;
                this.notifications.add('🎒 快捷欄已滿，武器已放進背包。', '#38bdf8', 2.2);
            }
            this.weaponBenchSelection = output.weaponKey;
        } else {
            const item = ITEMS[output.itemId];
            if (!item || !this.inventory.canAddItem(item, output.count)) {
                this.notifications.add('⚠️ 背包空間不足，無法放入成品。', '#f59e0b', 2.0);
                return false;
            }
            for (const material of recipe.materials) this.inventory.removeItem(material.itemId, material.count);
            this.inventory.addItem(item, output.count);
            const placedInHotbar = this.inventory.preferredHotbarIndex !== null && this.inventory.preferredHotbarIndex !== undefined;
            if (placedInHotbar) this.selectNewPlaceable(item);
            else if (['seed', 'deployable'].includes(item.category)) {
                this.notifications.add(`🎒 快捷欄已滿，${item.name} 已放入背包。`, '#38bdf8', 2.2);
            }
        }
        this.notifications.add(`🛠️ 合成完成：${recipe.name}`, '#22c55e', 2.0);
        this.sound.play('craft');
        this.unlockAchievement('first_craft');
        return true;
    }

    handleWeaponBenchClick(mx, my) {
        if (this.activeWorkbenchType !== 'weapon_workbench') return false;
        const ui = HUD.getWeaponBenchLayout(this.canvas.width, this.canvas.height);
        const inside = rect => mx >= rect.x && mx <= rect.x + rect.w && my >= rect.y && my <= rect.y + rect.h;
        const attachment = ui.mods.findIndex(inside);
        if (attachment < 0) return false;
        const keys = ['scope', 'suppressor', 'extended_mag', 'reinforced_stock'];
        const key = keys[attachment], weaponKey = this.weaponBenchSelection, weaponId = WEAPONS[weaponKey]?.id;
        const slots = Array.from({ length: this.inventory.maxSlots }, (_, i) => this.inventory.getSlot(i));
        const weaponSlot = slots.find(slot => slot?.type === 'weapon' && slot.id === weaponId);
        if (!weaponSlot) {
            this.notifications.add('先在此工作台製作該武器，並將它保留在背包或快捷欄。', '#fbbf24', 2.5);
            return true;
        }
        const mods = [...(weaponSlot.weaponDef.attachments || [])];
        if (mods.includes(key)) {
            this.notifications.add('此配件已安裝；改裝介面目前只能新增配件。', '#94a3b8', 2);
            return true;
        }
        const cost = key === 'suppressor' ? [['scrap_metal', 3], ['generator_parts', 1]] :
            key === 'extended_mag' ? [['scrap_metal', 3]] : [['scrap_metal', 2]];
        if (cost.some(([id, count]) => this.inventory.getItemCount(id) < count)) {
            this.notifications.add('改裝材料不足。', '#f87171', 2);
            return true;
        }
        for (const [id, count] of cost) this.inventory.removeItem(id, count);
        mods.push(key);
        const base = WEAPONS[weaponKey], next = { ...base, attachments: mods };
        if (mods.includes('scope')) {
            next.range *= 1.2;
            if (next.accuracy) next.accuracy = Math.max(0.008, next.accuracy * 0.65);
            if (next.spread) next.spread *= 0.65;
        }
        if (mods.includes('suppressor')) next.noiseRadius = Math.max(1, (next.noiseRadius || 4) * 0.45);
        if (mods.includes('extended_mag')) next.magSize = Math.ceil(next.magSize * 1.5);
        if (mods.includes('reinforced_stock')) next.damage = Math.round(next.damage * 1.15);
        weaponSlot.weaponDef = next;
        this.notifications.add(`🔩 已安裝${['瞄準鏡', '消音器', '擴充彈匣', '強化槍托'][attachment]}；展示圖同步更新。`, '#a3e635', 2.5);
        return true;
    }

    selectNewPlaceable(itemDef) {
        if (!itemDef || !['seed', 'deployable', 'weapon'].includes(itemDef.category)) return;
        let index = this.inventory.preferredHotbarIndex;
        if (index === null || index === undefined) {
            const bagIndex = this.inventory.items.findIndex(slot => slot?.id === itemDef.id);
            if (bagIndex >= 0) {
                index = this.inventory.hotbar.findIndex(slot => !slot);
                if (index >= 0) this.inventory.moveSlot(this.inventory.hotbarSlots + bagIndex, index);
                else {
                    this.notifications.add(`🎒 快捷欄已滿，${itemDef.name} 留在背包。`, '#38bdf8', 2.2);
                    return;
                }
            }
        }
        if (index !== null && index !== undefined) {
            this.input.selectedHotbarIndex = index;
            this.notifications.add(`✅ ${itemDef.name} 已放入快捷欄 [${index + 1}]，右鍵即可使用。`, '#22c55e', 2.2);
        }
        this.inventory.preferredHotbarIndex = null;
    }

    moveBagItemToSelectedHotbar(mx, my) {
        const { gridX, gridY, gap, slotSize } = HUD.getInventoryLayout(this.canvas.width, this.canvas.height);
        const col = Math.floor((mx - gridX) / (slotSize + gap));
        const row = Math.floor((my - gridY) / (slotSize + gap));
        const withinCell = col >= 0 && col < 9 && row > 0 && row < 4 &&
            mx - (gridX + col * (slotSize + gap)) <= slotSize && my - (gridY + row * (slotSize + gap)) <= slotSize;
        if (!withinCell) return;
        const bagIndex = row * 9 + col;
        const item = this.inventory.getSlot(bagIndex);
        if (!item) return;
        const targetIndex = this.input.selectedHotbarIndex;
        this.inventory.moveSlot(bagIndex, targetIndex);
        this.inventorySelectedSlot = null;
        this.inventoryDragSource = null;
        this.notifications.add(`🎒 ${item.itemDef?.name || '物品'} 已移到快捷欄 [${targetIndex + 1}]。`, '#38bdf8', 2.0);
    }

    handleLootUIClick(mx, my) {
        if (!this.lootingContainer) return;

        const W = this.canvas.width;
        const H = this.canvas.height;
        const dw = Math.min(680, W - 40);
        const dh = Math.min(480, H - 40);
        const dx = (W - dw) / 2;
        const dy = (H - dh) / 2;

        // 1. 關閉按鈕 [✕ 關閉 (ESC)]
        const closeBtn = { x: dx + dw - 95, y: dy + 8, w: 80, h: 26 };
        if (mx >= closeBtn.x && mx <= closeBtn.x + closeBtn.w && my >= closeBtn.y && my <= closeBtn.y + closeBtn.h) {
            this.closeLootUI();
            return;
        }

        // 2. 全部拿取按鈕 [⚡ 全部拿取]
        const takeAllBtn = { x: dx + 20, y: dy + 48, w: 120, h: 28 };
        if (mx >= takeAllBtn.x && mx <= takeAllBtn.x + takeAllBtn.w && my >= takeAllBtn.y && my <= takeAllBtn.y + takeAllBtn.h) {
            if (this.lootingContainer.items && this.lootingContainer.items.length > 0) {
                const list = [...this.lootingContainer.items];
                let taken = 0;
                for (const entry of list) {
                    const added = this.inventory.canAddItem(entry.item, entry.count) && this.inventory.addItem(entry.item, entry.count);
                    if (added) {
                        taken++;
                        this.selectNewPlaceable(entry.item);
                        const idx = this.lootingContainer.items.indexOf(entry);
                        if (idx !== -1) this.lootingContainer.items.splice(idx, 1);
                    }
                }
                if (taken > 0) {
                    this.notifications.add('📦 已成功拿取物資放入背包！', '#22c55e', 2.0);
                } else {
                    this.notifications.add('⚠️ 背包已滿，無法拿取更多！', '#ef4444', 2.0);
                }
                if (this.lootingContainer.items.length === 0) {
                    this.lootingContainer.isLooted = this.lootingContainer.type !== 'storage_box';
                    if (this.lootingContainer.type !== 'storage_box') this.closeLootUI();
                }
            }
            return;
        }

        const colW = (dw - 60) / 2;
        const startY = dy + 88;
        const itemH = 42;
        const visibleRows = Math.max(1, Math.floor((dh - 128) / (itemH + 6)));
        const carried = [
            ...this.inventory.hotbar.map((slot, index) => slot?.type === 'item' ? { ...slot, source: 'hotbar', index } : null).filter(Boolean),
            ...this.inventory.items.map((slot, index) => slot ? { ...slot, source: 'bag', index } : null).filter(Boolean)
        ];
        const scroll = Math.min(this.lootingScroll, Math.max(0, Math.max(this.lootingContainer.items?.length || 0, carried.length) - visibleRows));

        // 3. 點擊容器內個別物資 [拿取]
        const leftX = dx + 20;
        if (this.lootingContainer.items) {
            for (let i = scroll; i < Math.min(this.lootingContainer.items.length, scroll + visibleRows); i++) {
                const iy = startY + (i - scroll) * (itemH + 6);
                if (mx >= leftX && mx <= leftX + colW && my >= iy && my <= iy + itemH) {
                    const entry = this.lootingContainer.items[i];
                    if (entry) {
                        const added = this.inventory.canAddItem(entry.item, entry.count) && this.inventory.addItem(entry.item, entry.count);
                        if (added) {
                            this.selectNewPlaceable(entry.item);
                            this.notifications.add(`🎒 獲得：${entry.item.name} x${entry.count}`, '#38bdf8', 2.0);
                            this.lootingContainer.items.splice(i, 1);
                            if (this.lootingContainer.items.length === 0) {
                                this.lootingContainer.isLooted = this.lootingContainer.type !== 'storage_box';
                            }
                        } else {
                            this.notifications.add('⚠️ 背包空間不足！', '#ef4444', 2.0);
                        }
                    }
                    return;
                }
            }
        }

        // 4. 點擊右側玩家背包物資 [放入容器]
        const rightX = dx + dw / 2 + 10;
        if (carried.length) {
            for (let i = scroll; i < Math.min(carried.length, scroll + visibleRows); i++) {
                const iy = startY + (i - scroll) * (itemH + 6);
                if (mx >= rightX && mx <= rightX + colW && my >= iy && my <= iy + itemH) {
                    const pItem = carried[i];
                    if (pItem) {
                        if (!this.lootingContainer.items) this.lootingContainer.items = [];
                        if (this.lootingContainer.maxStorageItems && this.lootingContainer.items.length >= this.lootingContainer.maxStorageItems) {
                            this.notifications.add(`⚠️ ${this.lootingContainer.name}已滿（${this.lootingContainer.maxStorageItems} 組物品）。`, '#ef4444', 2.0);
                            return;
                        }
                        this.lootingContainer.items.push({ item: pItem.itemDef, count: pItem.count });
                        this.lootingContainer.isLooted = false;
                        if (pItem.source === 'hotbar') this.inventory.hotbar[pItem.index] = null;
                        else this.inventory.items[pItem.index] = null;
                        this.notifications.add(`📥 已將【${pItem.itemDef.name}】放入容器`, '#f59e0b', 2.0);
                    }
                    return;
                }
            }
        }

        // 點擊彈窗外部區域關閉
        if (mx < dx || mx > dx + dw || my < dy || my > dy + dh) {
            this.closeLootUI();
        }
    }

    update(dt, realDt = dt) {
        if (this.state === 'world-loading') {
            this.worldLoadingTimer += dt;
            this.worldLoadingProgress = Math.min(1, this.worldLoadingTimer / 1.8);
            if (this.worldLoadingProgress >= 1) this.startNewGame();
            this.input.endFrame();
            return;
        }
        if (this.state === 'death') {
            if (this.input.isAttackTriggered()) {
                const option = HUD.getDeathChoiceButtons(this.canvas.width, this.canvas.height).find(button => {
                    const { x, y, w, h } = button.rect, p = this.input.mouseDownPos;
                    return p.x >= x && p.x <= x + w && p.y >= y && p.y <= y + h;
                })?.id;
                if (option === 'respawn') this.respawnAtBed();
                else if (option === 'save-exit') {
                    this.player.reset(this.respawnX, this.respawnY);
                    this.player.floorLevel = this.respawnFloor || 0;
                    this.centerCameraOnPlayer();
                    this.state = 'playing';
                    this.saveWorld();
                    this.state = 'start'; this.menuPage = 'main'; this.notifications.add('💾 世界已儲存，可隨時繼續。', '#86efac', 2.5);
                }
            }
            this.input.endFrame();
            return;
        }
        if (this.state === 'start') {
            if (this.rebindingAction) {
                const key = [...this.input.justPressed].find(value => !['escape', 'f2'].includes(value));
                if (key !== undefined) {
                    this.input.bindings[this.rebindingAction] = key;
                    try { localStorage.setItem('wasteland-keybindings', JSON.stringify(this.input.bindings)); } catch {}
                    this.notifications.add(`按鍵已設定：${key === ' ' ? '空白鍵' : key.toUpperCase()}`, '#86efac', 2);
                    this.rebindingAction = null;
                } else if (this.input.isCancelTriggered()) this.rebindingAction = null;
            } else if (this.input.isCancelTriggered() && this.menuPage === 'settings') this.menuPage = 'main';
            else if (this.input.isAttackTriggered()) {
                const action = HUD.getStartMenuButtons(this.canvas.width, this.canvas.height, this).find(button => {
                    const { x, y, w, h } = button.rect, p = this.input.mouseDownPos;
                    return p.x >= x && p.x <= x + w && p.y >= y && p.y <= y + h;
                })?.id;
                if (action === 'mode') this.startMode = this.startMode === 'developer' ? 'survival' : 'developer';
                else if (action === 'lives') this.survivalLives = this.survivalLives === 'one' ? 'multiple' : 'one';
                else if (action === 'new' || action === 'saves') this.menuPage = 'saves';
                else if (action === 'continue' && this.hasSavedWorld) { if (!this.loadWorld(this.currentSaveSlot)) this.notifications.add('世界存檔讀取失敗。', '#f87171', 2); }
                else if (action?.startsWith('slot:')) {
                    const slot = Number(action.slice(5));
                    const saved = this.saveSlots[slot - 1];
                    this.currentSaveSlot = slot;
                    if (saved) {
                        if (!this.loadWorld(slot)) this.notifications.add('世界存檔讀取失敗。', '#f87171', 2);
                    } else this.beginWorldCreation();
                }
                else if (action === 'settings') this.menuPage = 'settings';
                else if (action === 'back') this.menuPage = 'main';
                else if (action?.startsWith('bind:')) this.rebindingAction = action.slice(5);
            }
            this.input.endFrame();
            return;
        }

        if (this.state === 'gameover') {
            if (this.input.isRestartTriggered()) {
                this.startNewGame();
            }
            this.input.endFrame();
            return;
        }

        if (!this.pauseOpen && this.input.isCancelTriggered() &&
            (this.lootingContainer || this.inventoryOpen || this.mapOpen || this.developerCatalogOpen || this.guideOpen || this.vehicleUI || this.engineUI || this.campfireUI || this.retortUI)) {
            if (this.lootingContainer) this.closeLootUI();
            else if (this.inventoryOpen) {
                this.inventoryOpen = false;
                this.inventoryDragSource = null;
                this.inventorySelectedSlot = null;
                this.craftingAtWorkbench = false;
                this.activeWorkbenchType = null;
            } else if (this.mapOpen) this.mapOpen = false;
            else if (this.developerCatalogOpen) this.developerCatalogOpen = false;
            else if (this.guideOpen) this.guideOpen = false;
            else if (this.vehicleUI) this.closeVehicleUI();
            else if (this.engineUI) this.closeEngineUI();
            else if (this.campfireUI) this.closeCampfireUI();
            else if (this.retortUI) this.closeRetortUI();
            this.input.endFrame();
            return;
        }

        if (this.pauseOpen) {
            if (this.rebindingAction) {
                const key = [...this.input.justPressed].find(value => !['escape', 'f2'].includes(value));
                if (key !== undefined) {
                    this.input.bindings[this.rebindingAction] = key;
                    try { localStorage.setItem('wasteland-keybindings', JSON.stringify(this.input.bindings)); } catch {}
                    this.notifications.add(`按鍵已設定：${key === ' ' ? '空白鍵' : key.toUpperCase()}`, '#86efac', 2);
                    this.rebindingAction = null;
                } else if (this.input.isCancelTriggered()) this.rebindingAction = null;
            } else if (this.input.isCancelTriggered()) {
                this.pauseOpen = false;
                this.pausePage = 'main';
            } else if (this.input.isAttackTriggered()) {
                const action = HUD.getPauseButtons(this.canvas.width, this.canvas.height, this).find(button => {
                    const { x, y, w, h } = button.rect, p = this.input.mouseDownPos;
                    return p.x >= x && p.x <= x + w && p.y >= y && p.y <= y + h;
                })?.id;
                if (action === 'resume') { this.pauseOpen = false; this.pausePage = 'main'; }
                else if (action === 'save-exit') {
                    const saved = this.saveWorld();
                    this.pauseOpen = false;
                    this.pausePage = 'main';
                    this.state = 'start';
                    this.menuPage = 'main';
                    this.centerStartCamera();
                    this.notifications.add(saved ? '💾 世界已儲存，可從主選單繼續。' : '⚠️ 存檔失敗，仍已返回主選單。', saved ? '#86efac' : '#f87171', 3);
                } else if (action === 'settings') this.pausePage = 'settings';
                else if (action === 'back') this.pausePage = 'main';
                else if (action?.startsWith('bind:')) this.rebindingAction = action.slice(5);
            }
            this.input.endFrame();
            return;
        }
        if (this.input.isCancelTriggered()) {
            this.pauseOpen = true;
            this.pausePage = 'main';
            this.rebindingAction = null;
            this.input.endFrame();
            return;
        }

        const hasModalBackpack = !!(this.vehicleUI || this.engineUI || this.retortUI || this.guideOpen || this.drivingVehicle);
        if (hasModalBackpack && this.input.isAttackTriggered()) {
            const slots = HUD.getModalBackpackLayout(this.canvas.width, this.canvas.height).slots;
            const slotIndex = slots.findIndex(rect => this.input.mouseDownPos.x >= rect.x && this.input.mouseDownPos.x <= rect.x + rect.w &&
                this.input.mouseDownPos.y >= rect.y && this.input.mouseDownPos.y <= rect.y + rect.h);
            if (slotIndex >= 0) {
                this.inventoryDragSource = this.inventory.getSlot(slotIndex) ? slotIndex : null;
                if (slotIndex < this.inventory.hotbarSlots) this.input.selectedHotbarIndex = slotIndex;
                this.inventorySelectedSlot = slotIndex;
                this.input.endFrame();
                return;
            }
        }
        if (hasModalBackpack && this.inventoryDragSource !== null && this.input.mouseJustReleased) {
            const slots = HUD.getModalBackpackLayout(this.canvas.width, this.canvas.height).slots;
            const point = this.input.mouseReleasePos;
            const targetIndex = slots.findIndex(rect => point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h);
            if (targetIndex >= 0) {
                this.inventory.moveSlot(this.inventoryDragSource, targetIndex);
                if (targetIndex < this.inventory.hotbarSlots) this.input.selectedHotbarIndex = targetIndex;
            }
            this.inventoryDragSource = null; this.inventorySelectedSlot = null;
        }

        this.vehicleControlCapture = false;
        if (this.drivingVehicle && !this.vehicleUI) {
            const vehicle = this.drivingVehicle;
            const controls = HUD.getDrivingLayout(this.canvas.width, this.canvas.height);
            const mx = this.input.mousePos.x, my = this.input.mousePos.y;
            const over = rect => mx >= rect.x && mx <= rect.x + rect.w && my >= rect.y && my <= rect.y + rect.h;
            if (this.input.justPressed.has('c')) this.openVehicleUI(vehicle);
            if (this.input.isAttackTriggered() && over(controls.stop)) {
                if (vehicle.running) {
                    vehicle.running = false; vehicle.speed = 0;
                    this.notifications.add('⏹️ 車輛已熄火。', '#cbd5e1', 2);
                } else if (this.isVehicleReady(vehicle) && (vehicle.fuelMode === 'diesel' ? vehicle.dieselFuelSeconds > 0 : this.engineHasWoodGas(vehicle))) {
                    vehicle.running = true;
                    this.notifications.add('🔑 車輛已發動。', '#86efac', 2);
                } else this.notifications.add('需要完整零件並補充柴油或木煤氣才能發動。', '#fbbf24', 2.5);
                this.vehicleControlCapture = true;
            }
            if (this.input.isAttackTriggered() && over(controls.mod)) {
                this.openVehicleUI(vehicle); this.vehicleControlCapture = true;
            }
            const throttle = this.input.isMoveUp() || (this.input.isAttackPressed() && over(controls.throttle));
            const brake = this.input.isMoveDown() || (this.input.isAttackPressed() && over(controls.brake));
            if (this.input.isAttackPressed() && (over(controls.throttle) || over(controls.brake))) this.vehicleControlCapture = true;
            vehicle.speed ||= 0;
            if (vehicle.running) {
                if (brake) vehicle.speed = Math.max(-2.5, vehicle.speed - 7.0 * dt);
                else if (throttle) vehicle.speed = Math.min(8.2, vehicle.speed + 6.2 * dt);
                else if (vehicle.speed > 0) vehicle.speed = Math.max(0, vehicle.speed - 0.55 * dt);
                else vehicle.speed = Math.min(0, vehicle.speed + 0.55 * dt);
            } else vehicle.speed = 0;
        }

        if (this.drivingVehicle && !this.vehicleUI && this.input.isInteractTriggered()) {
            this.drivingVehicle.running = this.drivingVehicle.running &&
                (this.drivingVehicle.fuelMode === 'diesel' ? this.drivingVehicle.dieselFuelSeconds > 0 : this.engineHasWoodGas(this.drivingVehicle));
            this.player.x = this.drivingVehicle.x + 0.68;
            this.player.y = this.drivingVehicle.y;
            this.player.radius = 0.24;
            this.drivingVehicle = null;
            this.notifications.add('🚶 已下車。', '#cbd5e1', 1.8);
            this.input.endFrame();
            return;
        }

        if (this.developerMode && this.input.isDeveloperCatalogTriggered()) {
            this.developerCatalogOpen = !this.developerCatalogOpen;
        }
        if (this.developerCatalogOpen) {
            if (this.input.isCancelTriggered()) this.developerCatalogOpen = false;
            else if (this.input.isAttackTriggered()) {
                const cols = 8, cellW = 78, cellH = 58;
                const panelW = Math.min(this.canvas.width - 32, cols * cellW + 32);
                const panelH = Math.min(this.canvas.height - 100, 430);
                const panelX = (this.canvas.width - panelW) / 2, panelY = (this.canvas.height - panelH) / 2;
                const mx = this.input.mouseDownPos.x, my = this.input.mouseDownPos.y;
                const col = Math.floor((mx - panelX - 16) / cellW), row = Math.floor((my - panelY - 58) / cellH);
                const item = Object.values(ITEMS)[(this.developerCatalogScroll || 0) * cols + row * cols + col];
                if (item && col >= 0 && col < cols && row >= 0) {
                    if (this.inventory.addItem(item, 1)) {
                        this.selectNewPlaceable(item);
                        this.notifications.add(`🛠️ 取得 ${item.name}`, '#c4b5fd', 1.5);
                    } else this.notifications.add('背包沒有空位。', '#f87171', 1.5);
                }
            } else {
                const delta = this.input.consumeHotbarWheel();
                if (delta) this.developerCatalogScroll = Math.max(0, (this.developerCatalogScroll || 0) + Math.sign(delta));
            }
            this.input.endFrame();
            return;
        }

        if (this.engineUI) {
            if (this.input.isCancelTriggered() || this.input.isInteractTriggered()) this.closeEngineUI();
            else if (this.input.isAttackTriggered()) this.handleEngineUIClick(this.input.mouseDownPos.x, this.input.mouseDownPos.y);
            this.updateDieselEngines(dt);
            this.updatePowerSystem(dt);
            this.input.endFrame();
            return;
        }
        if (this.vehicleUI) {
            if (this.input.isCancelTriggered() || this.input.isInteractTriggered()) this.closeVehicleUI();
            else if (this.input.isAttackTriggered()) this.handleVehicleUIClick(this.input.mouseDownPos.x, this.input.mouseDownPos.y);
            this.updateDieselEngines(dt);
            this.updatePowerSystem(dt);
            this.input.endFrame();
            return;
        }

        if (this.input.justPressed.has('g') && !this.campfireUI && !this.retortUI && !this.inventoryOpen && !this.lootingContainer) {
            this.guideOpen = !this.guideOpen;
            this.input.endFrame();
            return;
        }
        if (this.guideOpen) {
            if (this.input.isCancelTriggered() || this.input.justPressed.has('g')) this.guideOpen = false;
            else if (this.input.isAttackTriggered()) {
                const panelW = Math.min(720, this.canvas.width - 36), panelH = Math.min(650, this.canvas.height - 36);
                const x = (this.canvas.width - panelW) / 2, y = (this.canvas.height - panelH) / 2;
                const tabY = y + 55, tabW = (panelW - 56) / 2, mx = this.input.mouseDownPos.x, my = this.input.mouseDownPos.y;
                if (my >= tabY && my <= tabY + 34) this.guideTab = mx < x + 24 + tabW ? 'guide' : 'achievements';
            }
            this.input.endFrame();
            return;
        }

        if (this.campfireUI) {
            if (this.input.isCancelTriggered() || this.input.isInteractTriggered()) this.closeCampfireUI();
            else {
                const ui = HUD.getCampfireLayout(this.canvas.width, this.canvas.height);
                if (this.input.isAttackTriggered()) {
                    const point = this.input.mouseDownPos;
                    const sourceIndex = ui.inventorySlots.findIndex(rect =>
                        point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h);
                    if (sourceIndex >= 0 && this.inventory.getSlot(sourceIndex)) {
                        this.inventoryDragSource = sourceIndex;
                        this.inventorySelectedSlot = sourceIndex;
                        if (sourceIndex < this.inventory.hotbarSlots) this.input.selectedHotbarIndex = sourceIndex;
                    } else this.handleCampfireUIClick(point.x, point.y);
                }
                if (this.inventoryDragSource !== null && this.input.mouseJustReleased) {
                    const point = this.input.mouseReleasePos;
                    const targetIndex = ui.grillSlots.findIndex(rect =>
                        point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h);
                    const fuelTargets = [['wood', ui.wood], ['tinder', ui.tinder], ['charcoal', ui.charcoal]];
                    const fuelTarget = fuelTargets.find(([, rect]) => point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h);
                    if (targetIndex >= 0) this.putCampfireFoodInSlot(this.inventoryDragSource, targetIndex);
                    else if (fuelTarget) this.putCampfireFuelInFire(this.inventoryDragSource, fuelTarget[0]);
                    this.inventoryDragSource = null;
                    this.inventorySelectedSlot = null;
                }
                this.updateCampfireUI(Math.max(0, realDt));
            }
            this.input.endFrame();
            return;
        }

        if (this.retortUI) {
            if (this.input.isCancelTriggered() || this.input.isInteractTriggered()) this.closeRetortUI();
            else this.updateRetortUI(Math.max(0, realDt));
            this.updateCampfires(dt);
            this.updateRetorts(dt);
            this.input.endFrame();
            return;
        }

        if (this.mapOpen) {
            if (this.input.isMapTriggered() || this.input.isCancelTriggered()) this.mapOpen = false;
            this.input.endFrame();
            return;
        }
        if (this.input.isMapTriggered()) {
            this.mapOpen = true;
            this.input.endFrame();
            return;
        }

        const wheelDelta = this.input.consumeHotbarWheel();
        if (wheelDelta && this.inventoryOpen) {
            const layout = HUD.getInventoryLayout(this.canvas.width, this.canvas.height);
            const recipes = CRAFTING_RECIPES.filter(recipe => (this.activeWorkbenchType === 'weapon_workbench'
                ? recipe.reqWorkbench === 'weapon_workbench' && !!recipe.outputItem?.isWeapon
                : (!recipe.reqWorkbench || (this.craftingAtWorkbench && recipe.reqWorkbench === this.activeWorkbenchType))) && this.inventory.hasDiscoveredMaterials(recipe) &&
                (this.craftingCategory === '全部' || getCraftingCategory(recipe) === this.craftingCategory));
            const maxScroll = Math.max(0, Math.ceil(recipes.length / 2) - layout.recipeRows);
            this.craftingScroll = Math.max(0, Math.min(maxScroll, (this.craftingScroll || 0) + Math.sign(wheelDelta)));
        } else if (wheelDelta && this.lootingContainer) {
            const bagItems = this.inventory.hotbar.filter(slot => slot?.type === 'item').length + this.inventory.items.filter(Boolean).length;
            const maxRows = Math.max(1, Math.floor((Math.min(480, this.canvas.height - 40) - 128) / 48));
            const maximum = Math.max(0, Math.max(this.lootingContainer.items?.length || 0, bagItems) - maxRows);
            this.lootingScroll = Math.max(0, Math.min(maximum, this.lootingScroll + Math.sign(wheelDelta)));
        } else if (wheelDelta) {
            this.input.selectedHotbarIndex = (this.input.selectedHotbarIndex + Math.sign(wheelDelta) + this.inventory.hotbarSlots) % this.inventory.hotbarSlots;
        }

        // --- 以下為 'playing' 進行中狀態 ---
        if (this.lootingContainer) {
            if (this.input.isCancelTriggered() || this.input.isInteractTriggered()) {
                this.closeLootUI();
            } else if (this.input.isAttackTriggered()) {
                this.handleLootUIClick(this.input.mousePos.x, this.input.mousePos.y);
            }
            this.input.endFrame();
            return;
        }
        if (this.inventoryOpen) {
            if (this.craftFeedback) {
                this.craftFeedback.timer -= realDt;
                if (this.craftFeedback.timer <= 0) this.craftFeedback = null;
            }
            if (this.input.isCancelTriggered() || this.input.isInteractTriggered()) {
                this.inventoryOpen = false;
                this.inventoryDragSource = null;
                this.inventorySelectedSlot = null;
                this.craftingAtWorkbench = false;
                this.activeWorkbenchType = null;
            } else if (this.input.isAttackTriggered()) {
                const layout = HUD.getInventoryLayout(this.canvas.width, this.canvas.height);
                const { dx, dy, dw, dh, gridX, gridY, gap, slotSize } = layout;
                const mx = this.input.mouseDownPos.x, my = this.input.mouseDownPos.y;
                if (mx > dx + dw - 95 && my < dy + 42) {
                    this.inventoryOpen = false;
                    this.inventoryDragSource = null;
                    this.craftingAtWorkbench = false;
                    this.activeWorkbenchType = null;
                } else if (my >= layout.categoriesY && my <= layout.categoriesY + 28 && mx >= dx + 22) {
                    const categoryWidth = Math.min(96, (dw - 44 - 30) / CRAFTING_CATEGORIES.length), categoryGap = 5;
                    const categoryIndex = Math.floor((mx - dx - 22) / (categoryWidth + categoryGap));
                    if (categoryIndex >= 0 && categoryIndex < CRAFTING_CATEGORIES.length) {
                        this.craftingCategory = CRAFTING_CATEGORIES[categoryIndex];
                        this.craftingScroll = 0;
                    }
                } else if (this.activeWorkbenchType === 'weapon_workbench' && this.handleWeaponBenchClick(mx, my)) {
                    // Weapon selector and attachment controls are rendered alongside recipes.
                } else if (this.activeWorkbenchType === 'weapon_workbench' && my >= layout.recipesY && my < gridY - 6) {
                    const recipes = CRAFTING_RECIPES.filter(recipe => recipe.reqWorkbench === 'weapon_workbench' && !!recipe.outputItem?.isWeapon &&
                        this.inventory.hasDiscoveredMaterials(recipe) && (this.craftingCategory === '全部' || getCraftingCategory(recipe) === this.craftingCategory));
                    const weaponLayout = HUD.getWeaponBenchLayout(this.canvas.width, this.canvas.height);
                    const row = Math.floor((my - layout.recipesY) / 50), recipe = recipes[(this.craftingScroll || 0) * layout.recipeRows + row];
                    const card = { x: weaponLayout.recipe.x, y: layout.recipesY + row * 50, w: weaponLayout.recipe.w, h: 46 };
                    if (recipe && row >= 0 && row < layout.recipeRows && mx >= card.x && mx <= card.x + card.w && my >= card.y && my <= card.y + card.h) {
                        this.weaponBenchSelection = recipe.outputItem.weaponKey;
                        if (mx >= card.x + card.w - 82) {
                            const success = this.craft(recipe);
                            this.craftFeedback = { recipeId: recipe.id, success, timer: 0.32 };
                        }
                    }
                } else if (my >= layout.recipesY && my < gridY - 6) {
                    const row = Math.floor((my - layout.recipesY) / (layout.recipeCardH + layout.recipeGap));
                    const colW = this.activeWorkbenchType === 'weapon_workbench' ? (dw - 348) / 2 : layout.recipeColW;
                    const col = mx < dx + 18 + colW + 11 ? 0 : 1;
                    const cardX = dx + 18 + col * (colW + 22);
                    const insideCard = row >= 0 && row < layout.recipeRows && mx >= cardX && mx <= cardX + colW &&
                        my >= layout.recipesY + row * (layout.recipeCardH + layout.recipeGap) &&
                        my <= layout.recipesY + row * (layout.recipeCardH + layout.recipeGap) + layout.recipeCardH;
                    const recipes = CRAFTING_RECIPES.filter(recipe => (this.activeWorkbenchType === 'weapon_workbench'
                        ? recipe.reqWorkbench === 'weapon_workbench' && !!recipe.outputItem?.isWeapon
                        : (!recipe.reqWorkbench || (this.craftingAtWorkbench && recipe.reqWorkbench === this.activeWorkbenchType))) && this.inventory.hasDiscoveredMaterials(recipe) &&
                        (this.craftingCategory === '全部' || getCraftingCategory(recipe) === this.craftingCategory));
                    const recipe = recipes[(this.craftingScroll || 0) * 2 + row * 2 + col];
                    if (insideCard && recipe && mx >= cardX + colW - 84) {
                        const success = this.craft(recipe);
                        this.craftFeedback = { recipeId: recipe.id, success, timer: 0.32 };
                    }
                } else if (my >= gridY) {
                    const col = Math.floor((mx - gridX) / (slotSize + gap));
                    const row = Math.floor((my - gridY) / (slotSize + gap));
                    const withinCell = col >= 0 && col < 9 && row >= 0 && row < 4 &&
                        mx - (gridX + col * (slotSize + gap)) <= slotSize && my - (gridY + row * (slotSize + gap)) <= slotSize;
                    if (withinCell) {
                        const slotIndex = row * 9 + col;
                        if (row === 0) this.input.selectedHotbarIndex = col;
                        this.inventoryDragSource = this.inventory.getSlot(slotIndex) ? slotIndex : null;
                        this.inventorySelectedSlot = this.inventoryDragSource;
                    }
                }
            } else if (this.input.isRightClickTriggered()) {
                const layout = HUD.getInventoryLayout(this.canvas.width, this.canvas.height);
                const { x: mx, y: my } = this.input.mousePos;
                const col = Math.floor((mx - layout.gridX) / (layout.slotSize + layout.gap));
                const row = Math.floor((my - layout.gridY) / (layout.slotSize + layout.gap));
                const within = col >= 0 && col < 9 && row >= 0 && row < 4 &&
                    mx - (layout.gridX + col * (layout.slotSize + layout.gap)) <= layout.slotSize &&
                    my - (layout.gridY + row * (layout.slotSize + layout.gap)) <= layout.slotSize;
                if (within && this.inventory.getSlot(row * 9 + col)?.id === 'survival_guide') {
                    this.inventoryOpen = false;
                    this.guideOpen = true;
                    this.guideTab = 'guide';
                } else this.moveBagItemToSelectedHotbar(this.input.mousePos.x, this.input.mousePos.y);
            }
            if (this.inventoryDragSource !== null && this.input.mouseJustReleased) {
                const { gridX, gridY, gap, slotSize } = HUD.getInventoryLayout(this.canvas.width, this.canvas.height);
                const { x: mx, y: my } = this.input.mouseReleasePos;
                const col = Math.floor((mx - gridX) / (slotSize + gap));
                const row = Math.floor((my - gridY) / (slotSize + gap));
                const withinCell = col >= 0 && col < 9 && row >= 0 && row < 4 &&
                    mx - (gridX + col * (slotSize + gap)) <= slotSize && my - (gridY + row * (slotSize + gap)) <= slotSize;
                if (withinCell) {
                    const targetIndex = row * 9 + col;
                    this.inventory.moveSlot(this.inventoryDragSource, targetIndex);
                    if (row === 0) this.input.selectedHotbarIndex = col;
                }
                this.inventoryDragSource = null;
                this.inventorySelectedSlot = null;
            }
            this.input.endFrame();
            return;
        }
        this.gameTime += dt;
        if (this.gameTime - this.lastAutosaveAt >= 20) { this.saveWorld(); this.lastAutosaveAt = this.gameTime; }
        this.dayBannerTimer = Math.max(0, this.dayBannerTimer - dt);

        this.cityMap.update(dt, this.player);
        if (this.cityMap.sandstormJustStarted) this.notifications.add('🌪️ 沙塵暴來襲！視線受阻，移動變慢，請尋找遮蔽。', '#fbbf24', 4.5);
        if (this.cityMap.sandstormJustEnded) this.notifications.add('🌤️ 沙塵暴已減弱，視線逐漸恢復。', '#fbbf24', 3.0);
        this.updateDieselEngines(dt);
        this.updatePowerSystem(dt);

        // 0. 更新日夜時鐘系統與晝夜交替事件
        const timeResult = this.timeSystem.update(dt);
        if (timeResult.event === 'DAWN_REWARD') {
            this.dayBannerTimer = 4.5;
            this.unlockAchievement('first_dawn');
        }
        if (timeResult.message) {
            this.notifications.add(timeResult.message, timeResult.color || '#38bdf8', 4.5);
            if (timeResult.scoreBonus > 0) {
                this.score += timeResult.scoreBonus;
            }
        }

        // 1. 將滑鼠螢幕座標反算為 2.5D 世界座標，計算主角瞄準角度
        const aimElevation = this.cityMap.getPlayerFloorElevation(this.player);
        const mouseWorld = this.viewportToWorld(this.input.mousePos.x, this.input.mousePos.y, aimElevation);
        this.aimWorld = mouseWorld;
        this.player.aimAngle = Math.atan2(mouseWorld.wy - this.player.y, mouseWorld.wx - this.player.x);

        this.aimTarget = this.getAimedTarget();
        const heldSlot = this.inventory.hotbar[this.input.selectedHotbarIndex];
        if (this.input.isRightClickTriggered() && heldSlot?.type === 'item' && heldSlot.id === 'survival_guide') {
            this.guideOpen = true;
            this.guideTab = 'guide';
            this.input.endFrame();
            return;
        }
        if (this.pendingEngineLink && this.input.isRightClickTriggered() && this.aimTarget?.object?.type === 'wind_generator') {
            const generator = this.aimTarget.object;
            if (Math.hypot(generator.x - this.pendingEngineLink.x, generator.y - this.pendingEngineLink.y) > 1.5) {
                this.notifications.add('柴油發動機必須緊貼發電機（相鄰一格）才能傳動。', '#fbbf24', 3);
                this.input.endFrame();
                return;
            }
            if (generator.poweredByEngine && generator.poweredByEngine !== this.pendingEngineLink) {
                this.notifications.add('這座發電機已經接著另一具柴油發動機。', '#fbbf24', 2.5);
                this.pendingEngineLink = null;
                this.input.endFrame();
                return;
            }
            generator.poweredByEngine = this.pendingEngineLink;
            this.pendingEngineLink.connectedGenerator = generator;
            this.pendingEngineLink = null;
            this.notifications.add('⚙️ 柴油發動機已連接發電機；發電機接上電網後才會供電。', '#a3e635', 3);
            this.input.endFrame();
            return;
        }
        if (this.pendingPowerNode && !this.pendingPowerNode.isActive) this.pendingPowerNode = null;
        if (this.input.isRightClickTriggered() && heldSlot?.type === 'item' && heldSlot.id === 'power_wire') {
            const clicked = this.aimTarget?.object;
            const connectable = clicked && ['power_wire', 'wind_generator', 'battery'].includes(clicked.type);
            if (connectable) {
                if (!this.pendingPowerNode) {
                    this.pendingPowerNode = clicked;
                    this.notifications.add('已選取電線起點；前往另一台發電機或蓄電池，再按右鍵連接。', '#38bdf8', 3.2);
                } else if (clicked === this.pendingPowerNode) {
                    this.pendingPowerNode = null;
                    this.notifications.add('電線連接已取消。', '#94a3b8', 1.8);
                } else if (this.pendingPowerNode.connections?.includes(clicked)) {
                    this.notifications.add('這兩個設備已經連接。', '#fbbf24', 2);
                } else if (this.inventory.removeItem('power_wire', 1, this.input.selectedHotbarIndex)) {
                    this.pendingPowerNode.connections ||= [];
                    clicked.connections ||= [];
                    this.pendingPowerNode.connections.push(clicked);
                    clicked.connections.push(this.pendingPowerNode);
                    this.pendingPowerNode = null;
                    this.notifications.add('⚡ 電線已連接兩端設備。', '#a3e635', 2.5);
                } else this.notifications.add('快捷欄沒有可用的電線。', '#f87171', 2);
                this.input.endFrame();
                return;
            }
        }
        const isPlaceableHeld = heldSlot?.type === 'item' && ['seed', 'deployable'].includes(heldSlot.itemDef?.category);
        if (this.input.isRightClickTriggered() && ['vehicle', 'car_wreck'].includes(this.aimTarget?.object?.type) &&
            this.cityMap.isWithinPlacementRange(Math.round(this.aimTarget.object.x), Math.round(this.aimTarget.object.y), this.player.x, this.player.y)) {
            this.openVehicleUI(this.aimTarget.object);
            this.input.endFrame();
            return;
        }
        if (this.input.isRightClickTriggered() && this.aimTarget?.kind === 'bed' &&
            this.cityMap.isWithinPlacementRange(Math.round(this.aimTarget.object.x), Math.round(this.aimTarget.object.y), this.player.x, this.player.y)) {
            this.setBedRespawn(this.aimTarget.object);
            this.input.endFrame();
            return;
        }
        if (this.input.isRightClickTriggered() && !isPlaceableHeld && this.aimTarget?.object?.type === 'diesel_engine' &&
            this.cityMap.isWithinPlacementRange(Math.round(this.aimTarget.object.x), Math.round(this.aimTarget.object.y), this.player.x, this.player.y)) {
            this.openEngineUI(this.aimTarget.object);
            this.input.endFrame();
            return;
        }
        if (this.input.isRightClickTriggered() && this.aimTarget?.object?.type === 'wood_retort' &&
            this.cityMap.isWithinPlacementRange(Math.round(this.aimTarget.object.x), Math.round(this.aimTarget.object.y), this.player.x, this.player.y)) {
            this.openRetortUI(this.aimTarget.object);
            this.input.endFrame();
            return;
        }
        if (this.input.isRightClickTriggered() && !isPlaceableHeld && this.aimTarget?.kind === 'workbench') {
            const nearbyWorkbench = this.aimTarget.object;
            if (this.cityMap.isWithinPlacementRange(Math.round(nearbyWorkbench.x), Math.round(nearbyWorkbench.y), this.player.x, this.player.y)) {
                this.inventoryOpen = true;
                this.inventoryTab = 'crafting';
                this.craftingCategory = '全部';
                this.inventorySelectedSlot = null;
                this.craftingAtWorkbench = true;
                this.activeWorkbenchType = nearbyWorkbench.type;
                this.weaponBenchSelection ||= 'PISTOL';
                this.notifications.add(`🛠️ 開啟${nearbyWorkbench.type === 'weapon_workbench' ? '廢土武器製作台' : nearbyWorkbench.type === 'metal_workbench' ? '金屬加工台' : '木工工作台'}合成。`, '#38bdf8', 1.8);
            }
        }
        if (this.input.isRightClickTriggered() && !isPlaceableHeld && this.aimTarget?.kind === 'campfire' &&
            this.cityMap.isWithinPlacementRange(Math.round(this.aimTarget.object.x), Math.round(this.aimTarget.object.y), this.player.x, this.player.y)) {
            this.openCampfireUI(this.aimTarget.object);
            this.input.endFrame();
            return;
        }
        if (this.input.isRightClickTriggered() && this.aimTarget?.kind === 'container' &&
            this.aimTarget.object.type === 'storage_box' &&
            this.cityMap.isWithinPlacementRange(Math.round(this.aimTarget.object.x), Math.round(this.aimTarget.object.y), this.player.x, this.player.y)) {
            this.aimTarget.object.ensureLootGenerated();
            this.openLootUI(this.aimTarget.object);
        }

        // 2. 更新主角
        const interactionDt = Math.max(0, realDt);
        const playerMsg = this.player.update(
            dt, this.input, this.cityMap, this.inventory, this.bullets, this.barricades, this.particleSystem, this, interactionDt
        );
        this.resolveMeleeAttackAgainstAnimals(this.player.meleeSwingTriggered);
        // E may open the inventory (and searching may open loot). Stop this frame
        // immediately so the newly opened modal does not share a tick with world interactions.
        if (this.inventoryOpen || this.lootingContainer) {
            this.input.endFrame();
            return;
        }
        if (this.drivingVehicle) {
            this.drivingVehicle.x = this.player.x;
            this.drivingVehicle.y = this.player.y;
            this.drivingVehicle.isoDepth = IsoEngine.getDepth(this.player.x, this.player.y, -0.1);
        }
        this.updateVehicleSystems(dt);
        const starterApartment = this.cityMap.buildings.find(building => building.name === '市區倖存者公寓');
        if (starterApartment && !this.cityMap.getBuildingAt(this.player.x, this.player.y)) this.unlockAchievement('leave_apartment');
        this.cityMap.markExplored(this.player.x, this.player.y, 1, this.player.floorLevel || 0);
        if (playerMsg) this.notifications.add(playerMsg, playerMsg.includes('❌') || playerMsg.includes('⚠️') ? '#f59e0b' : '#38bdf8', 2.2);
        this.updateCampfires(dt);
        this.updateRetorts(dt);
        this.updateRabbitTraps(dt);

        // 3. 檢查主角死亡
        if (this.player.health <= 0) {
            if (this.survivalLives === 'multiple') {
                this.state = 'death';
                this.notifications.add('你倒下了。選擇返回重生床，或儲存世界後離開。', '#fbbf24', 4);
            } else {
                this.livesRemaining = 0;
                this.state = 'gameover';
                try { localStorage.removeItem(`wasteland-world-slot-${this.currentSaveSlot}`); } catch {}
                this.refreshSaveSlots();
                this.notifications.add('☠️ 你已被喪屍擊倒淪陷...', '#ef4444', 4.0);
            }
            this.input.endFrame();
            return;
        }

        // 4. 更新子彈推進
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const b = this.bullets[i];
            const isAlive = b.update(dt, this.cityMap);
            if (isAlive && b.shooter === 'player') {
                const animal = this.cityMap.scenery.find(prop => ['rabbit', 'deer', 'lizard', 'goat', 'bear', 'fox', 'boar'].includes(prop.type) &&
                    (prop.floorLevel || 0) === (b.floorLevel || 0) && (!(b.floorLevel > 0) || this.cityMap.getBuildingAt(prop.x, prop.y)?.id === b.buildingId) &&
                    Math.hypot(prop.x - b.x, prop.y - b.y) < (prop.type === 'bear' ? 0.8 : 0.55));
                if (animal) {
                    this.damageAnimal(animal, b.damage, b.angle, b.floorLevel, b.buildingId);
                    b.isActive = false;
                    this.bullets.splice(i, 1);
                    continue;
                }
            }
            if (!isAlive) {
                this.bullets.splice(i, 1);
            }
        }

        // 5. 更新喪屍集群、近戰與子彈碰撞（導入晝夜調控）
        const zmResult = this.zombieManager.update(
            dt, this.player, this.cityMap, this.bullets, this.barricades, this.particleSystem, this.timeSystem, this.sound
        );

        if (zmResult.killed > 0) {
            this.kills += zmResult.killed;
            this.score += zmResult.score;
        }

        if (zmResult.hordeAlert === 'WARNING') {
            this.notifications.add('⚠️ 警報！探測到大量密集屍群正往街道集結！', '#ef4444', 4.0);
        } else if (zmResult.hordeAlert === 'HORDE_TRIGGER') {
            this.notifications.add('🚨 屍潮爆發！成群喪屍正在突襲！', '#b91c1c', 5.0);
        }

        // 6. 更新粒子與通知
        this.particleSystem.update(dt);
        this.notifications.update(dt);

        // 7. 清理已損壞防禦拒馬
        for (let i = this.barricades.length - 1; i >= 0; i--) {
            if (!this.barricades[i].isActive) {
                this.particleSystem.addFloatingText(this.barricades[i].x, this.barricades[i].y, '拒馬被毀！', '#f87171');
                this.barricades.splice(i, 1);
            }
        }

        // 8. 攝影機平滑跟隨主角 (平滑 Lerp)
        const targetScreen = IsoEngine.worldToScreen(this.player.x, this.player.y, this.player.z, { x: 0, y: 0 });
        const targetCamX = targetScreen.x - this.canvas.width / 2;
        const targetCamY = targetScreen.y - this.canvas.height / 2;
        this.camera.x += (targetCamX - this.camera.x) * 0.12;
        this.camera.y += (targetCamY - this.camera.y) * 0.12;
        this.cityMap.markVisibleExplored(this.camera, this.canvas.width, this.canvas.height,
            this.player.floorLevel || 0, this.cityMap.getPlayerFloorElevation(this.player), this.player);

        this.input.endFrame();
    }

    /**
     * 畫面繪製渲染管線
     */
    render() {
        const { width: W, height: H } = this.canvas;
        this.ctx.clearRect(0, 0, W, H);
        const show3D = this.voxelRenderer.available;
        this.voxelRenderer.setVisible(show3D);
        const voxelCanvas = this.voxelRenderer.canvas;
        if (voxelCanvas) voxelCanvas.style.transform = show3D ? `scale(${this.viewZoom})` : '';
        this.ctx.save();
        if (this.viewZoom !== 1) {
            this.ctx.translate(W / 2, H / 2);
            this.ctx.scale(this.viewZoom, this.viewZoom);
            this.ctx.translate(-W / 2, -H / 2);
        }
        if (show3D) { this.voxelRenderer.render(this.cityMap, this.camera, this.player, W, H); this.voxelRenderer.renderGrid(this.ctx, this.cityMap, this.camera, this.player, W, H); }
        else {
            this.ctx.fillStyle = '#090d16';
            this.ctx.fillRect(0, 0, W, H);
            this.cityMap.renderGround(this.ctx, this.camera, this.player);
            this.cityMap.renderActiveFloorDeck(this.ctx, this.camera, this.player);
        }

        // 3. 繪製地面殘留血跡
        this.particleSystem.renderGround(this.ctx, this.camera);

        // 4. 收集所有具有高度的 2.5D 實體並按 isoDepth 深度排序 (Y-Sorting)
        const renderables = [];

        // (A) 建築物牆體
        const activeFloorBuilding = this.player.floorLevel > 0 ? this.cityMap.getBuildingAt(this.player.x, this.player.y) : null;
        if (this.player.floorLevel === 0) for (const w of this.cityMap.walls) {
            const wallScreen = IsoEngine.worldToScreen(w.x, w.y, 0, this.camera);
            if (!IsoEngine.isVisible(wallScreen.x, wallScreen.y, ISO_CONFIG.TILE_WIDTH, W, H)) continue;
            renderables.push({ isoDepth: w.isoDepth, render: () => this.cityMap.renderWall(this.ctx, this.camera, w.x, w.y, w.height) });
        }
        for (const w of this.cityMap.floorWalls) {
            if (w.floor !== (this.player.floorLevel || 0) || (activeFloorBuilding && w.buildingId !== activeFloorBuilding.id)) continue;
            const elev = this.cityMap.getPlayerFloorElevation(this.player);
            renderables.push({ isoDepth: IsoEngine.getDepth(w.x, w.y, elev + 0.2), render: () => this.cityMap.renderWall(this.ctx, this.camera, w.x, w.y, w.height, elev) });
        }
        if (activeFloorBuilding) {
            const b = activeFloorBuilding, elev = this.cityMap.getPlayerFloorElevation(this.player);
            const floorHeight = Math.max(18, (b.wallHeight || 72) / Math.max(1, b.floorCount - 1));
            const doorTiles = new Set((b.doors || []).flatMap(door => (door.tiles || [{ x: door.x, y: door.y }]).map(tile => `${tile.x},${tile.y}`)));
            for (let x = b.x1; x <= b.x2; x++) for (const y of [b.y1, b.y2]) if (!doorTiles.has(`${x},${y}`))
                renderables.push({ isoDepth: IsoEngine.getDepth(x, y, elev + 0.2), render: () => this.cityMap.renderWall(this.ctx, this.camera, x, y, floorHeight, elev) });
            for (let y = b.y1 + 1; y < b.y2; y++) for (const x of [b.x1, b.x2]) if (!doorTiles.has(`${x},${y}`))
                renderables.push({ isoDepth: IsoEngine.getDepth(x, y, elev + 0.2), render: () => this.cityMap.renderWall(this.ctx, this.camera, x, y, floorHeight, elev) });
        }

        for (const prop of this.cityMap.scenery) {
            const objectBuilding = this.cityMap.getBuildingAt(prop.x, prop.y);
            if (this.player.floorLevel > 0 && (!activeFloorBuilding || objectBuilding?.id !== activeFloorBuilding.id || (prop.floorLevel ?? 0) !== this.player.floorLevel)) continue;
            if (this.player.floorLevel === 0 && objectBuilding && (prop.floorLevel ?? 0) > 0) continue;
            const floorLevel = this.cityMap.getFloorLevelAt(prop.x, prop.y, this.player);
            const screen = IsoEngine.worldToScreen(prop.x, prop.y, floorLevel, this.camera);
            if (!IsoEngine.isVisible(screen.x, screen.y, 64, W, H)) continue;
            if (!this.cityMap.isVisibleToPlayer(prop.x, prop.y, this.player.x, this.player.y, this.player.floorLevel || 0)) continue;
            renderables.push({
                isoDepth: prop.isoDepth,
                render: () => this.cityMap.renderScenery(this.ctx, this.camera, prop, floorLevel, prop === this.drivingVehicle)
            });
        }

        // (B) 可搜刮容器
        for (const c of this.cityMap.containers) {
            const objectBuilding = this.cityMap.getBuildingAt(c.x, c.y);
            if (this.player.floorLevel > 0 && (!activeFloorBuilding || objectBuilding?.id !== activeFloorBuilding.id || (c.floorLevel ?? 0) !== this.player.floorLevel)) continue;
            if (this.player.floorLevel === 0 && objectBuilding && (c.floorLevel ?? 0) > 0) continue;
            const floorLevel = this.cityMap.getFloorLevelAt(c.x, c.y, this.player);
            const screen = IsoEngine.worldToScreen(c.x, c.y, floorLevel, this.camera);
            if (!IsoEngine.isVisible(screen.x, screen.y, 80, W, H)) continue;
            if (!this.cityMap.isVisibleToPlayer(c.x, c.y, this.player.x, this.player.y, this.player.floorLevel || 0)) continue;
            const isNear = this.cityMap.isWithinPlacementRange(Math.round(c.x), Math.round(c.y), this.player.x, this.player.y);
            renderables.push({
                isoDepth: c.isoDepth,
                render: () => c.render(this.ctx, this.camera, isNear, floorLevel)
            });
        }

        // (C) 防禦拒馬
        for (const b of this.barricades) {
            const objectBuilding = this.cityMap.getBuildingAt(b.x, b.y);
            if (this.player.floorLevel > 0 && (!activeFloorBuilding || objectBuilding?.id !== activeFloorBuilding.id || (b.floorLevel ?? 0) !== this.player.floorLevel)) continue;
            const bz = this.player.floorLevel > 0 ? this.cityMap.getPlayerFloorElevation(this.player) : 0;
            const screen = IsoEngine.worldToScreen(b.x, b.y, bz, this.camera);
            if (!IsoEngine.isVisible(screen.x, screen.y, 70, W, H)) continue;
            if (b.isActive && this.cityMap.isVisibleToPlayer(b.x, b.y, this.player.x, this.player.y, this.player.floorLevel || 0)) {
                renderables.push({
                    isoDepth: b.isoDepth,
                    render: () => b.render(this.ctx, this.camera, bz)
                });
            }
        }

        // (D) 主角
        if (!this.drivingVehicle) renderables.push({
            isoDepth: this.player.isoDepth,
            render: () => this.player.render(this.ctx, this.camera, this.inventory.hotbar[this.input.selectedHotbarIndex])
        });

        // (E) 喪屍群（傳入 isNight 渲染夜間眼部微光）
        const isNight = this.timeSystem.isNight();
        for (const z of this.zombieManager.zombies) {
            const zombieBuilding = this.cityMap.getBuildingAt(z.x, z.y);
            if (this.player.floorLevel > 0 && (!activeFloorBuilding || zombieBuilding?.id !== activeFloorBuilding.id || (z.floorLevel ?? 0) !== this.player.floorLevel)) continue;
            if (this.player.floorLevel === 0 && (z.floorLevel ?? 0) > 0) continue;
            const screen = IsoEngine.worldToScreen(z.x, z.y, z.z, this.camera);
            if (!IsoEngine.isVisible(screen.x, screen.y, 64, W, H)) continue;
            if (z.isActive && this.cityMap.isVisibleToPlayer(z.x, z.y, this.player.x, this.player.y, this.player.floorLevel || 0)) {
                renderables.push({
                    isoDepth: z.isoDepth,
                    render: () => z.render(this.ctx, this.camera, isNight)
                });
            }
        }

        // (F) 子彈
        for (const bullet of this.bullets) {
            if (bullet.isActive) {
                renderables.push({
                    isoDepth: bullet.isoDepth,
                    render: () => bullet.render(this.ctx, this.camera)
                });
            }
        }

        // 依照 2.5D 等角深度嚴格由遠及近排序繪製，確保完美的自然遮擋關係
        renderables.sort((a, b) => a.isoDepth - b.isoDepth);
        for (let i = 0; i < renderables.length; i++) {
            renderables[i].render();
        }

        // 屋頂最後繪製，確實遮住室內物件；玩家進屋後再淡出。
        if (this.player.floorLevel === 0) for (const bld of this.cityMap.buildings) this.cityMap.renderBuildingRoof(this.ctx, this.camera, bld);

        if (this.pendingPowerNode?.isActive) {
            const pos = IsoEngine.worldToScreen(this.pendingPowerNode.x, this.pendingPowerNode.y, 0, this.camera);
            const hw = ISO_CONFIG.TILE_WIDTH / 2, hh = ISO_CONFIG.TILE_HEIGHT / 2;
            this.ctx.save(); this.ctx.strokeStyle = '#38bdf8'; this.ctx.lineWidth = 3;
            this.ctx.beginPath(); this.ctx.moveTo(pos.x, pos.y - hh); this.ctx.lineTo(pos.x + hw, pos.y); this.ctx.lineTo(pos.x, pos.y + hh); this.ctx.lineTo(pos.x - hw, pos.y); this.ctx.closePath(); this.ctx.stroke();
            this.ctx.restore();
        }
        this.renderPlacementPreview();

        // 5. 繪製空中粒子與浮動文字
        this.particleSystem.renderAir(this.ctx, this.camera);

        // 5.5 繪製晝夜環境光影遮罩與黑夜手電筒切光層 (Ambient Darkness & Flashlight Cutout)
        this.renderLightingPass(W, H);

        if (this.cityMap.isInColdZone(this.player.x, this.player.y)) this.renderSnowfall(W, H);
        if (this.cityMap.isInSandstorm(this.player.x, this.player.y)) this.renderSandstorm(W, H);

        this.ctx.restore();

        // 6. 繪製浮動提示通知
        this.notifications.render(this.ctx, W, H);

        // 7. 繪製上方 HUD 狀態量表、快捷欄、日夜時鐘警報與覆蓋層
        HUD.render(this.ctx, this);
    }

    renderSnowfall(width, height) {
        const time = Date.now() / 1000;
        this.ctx.save();
        this.ctx.fillStyle = 'rgba(219, 234, 254, 0.68)';
        for (let i = 0; i < 75; i++) {
            const x = (i * 137 + time * (18 + (i % 7) * 3)) % width;
            const y = (i * 83 + time * (30 + (i % 5) * 4)) % height;
            this.ctx.globalAlpha = 0.35 + (i % 4) * 0.12;
            this.ctx.beginPath(); this.ctx.arc(x, y, i % 9 === 0 ? 2 : 1, 0, Math.PI * 2); this.ctx.fill();
        }
        this.ctx.restore();
    }

    renderSandstorm(width, height) {
        const playerScreen = IsoEngine.worldToScreen(this.player.x, this.player.y, 0, this.camera);
        const cx = playerScreen.x, cy = playerScreen.y;
        const gradient = this.ctx.createRadialGradient(cx, cy, 70, cx, cy, Math.max(width, height) * 0.8);
        gradient.addColorStop(0, 'rgba(217, 164, 91, 0.12)');
        gradient.addColorStop(0.4, 'rgba(217, 164, 91, 0.36)');
        gradient.addColorStop(1, 'rgba(180, 127, 58, 0.68)');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, width, height);
        const time = Date.now() / 1000;
        this.ctx.save();
        this.ctx.strokeStyle = 'rgba(255, 224, 171, 0.42)'; this.ctx.lineWidth = 1;
        for (let i = 0; i < 38; i++) {
            const x = (i * 97 + time * (80 + (i % 6) * 18)) % width;
            const y = (i * 59 + time * (25 + (i % 4) * 9)) % height;
            this.ctx.beginPath(); this.ctx.moveTo(x, y); this.ctx.lineTo(x + 12 + (i % 5) * 4, y - 2); this.ctx.stroke();
        }
        this.ctx.restore();
    }

    renderPlacementPreview() {
        const slot = this.inventory.hotbar[this.input.selectedHotbarIndex];
        const item = slot?.type === 'item' ? slot.itemDef : null;
        if (!item || !['seed', 'deployable'].includes(item.category) || !this.aimWorld) return;

        const x = Math.round(this.aimWorld.wx), y = Math.round(this.aimWorld.wy);
        if (x < 0 || x >= this.cityMap.cols || y < 0 || y >= this.cityMap.rows) return;
        const occupiedByContainer = this.cityMap.containers.some(c => Math.round(c.x) === x && Math.round(c.y) === y && (!c.isLooted || c.type === 'storage_box'));
        const occupiedByCrop = this.cityMap.growingCrops.some(c => Math.round(c.x) === x && Math.round(c.y) === y);
        const blockedByStructure = this.barricades.some(b => b.isActive && Math.round(b.x) === x && Math.round(b.y) === y);
        const tile = this.cityMap.grid[x][y];
        const inRange = this.cityMap.isWithinPlacementRange(x, y, this.player.x, this.player.y);
        const isValid = inRange && (item.category === 'seed'
            ? (tile === TILE_TYPES.WET_SOIL || tile === TILE_TYPES.FARMLAND_SOIL) && !occupiedByContainer && !occupiedByCrop
            : this.cityMap.isValidPlacementTile(x, y) && !blockedByStructure && !occupiedByContainer && !occupiedByCrop);

        const { x: sx, y: sy } = IsoEngine.worldToScreen(x, y, 0, this.camera);
        const halfW = ISO_CONFIG.TILE_WIDTH / 2, halfH = ISO_CONFIG.TILE_HEIGHT / 2;
        this.ctx.save();
        this.ctx.globalAlpha = 0.48;
        this.ctx.fillStyle = isValid ? '#22c55e' : '#ef4444';
        this.ctx.strokeStyle = isValid ? '#86efac' : '#fca5a5';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(sx, sy - halfH);
        this.ctx.lineTo(sx + halfW, sy);
        this.ctx.lineTo(sx, sy + halfH);
        this.ctx.lineTo(sx - halfW, sy);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
        this.ctx.restore();
    }

    /**
     * 繪製晝夜環境光影遮罩與黑夜手電筒動態破黑光錐
     * @param {number} W 
     * @param {number} H 
     */
    renderLightingPass(W, H) {
        const darkAlpha = this.timeSystem.getDarknessAlpha();
        const ambientTint = this.timeSystem.getAmbientTint();

        // 1. 若有黃昏暖橘或清晨薄藍，先套用柔和濾鏡
        if (ambientTint) {
            this.ctx.save();
            this.ctx.fillStyle = ambientTint;
            this.ctx.fillRect(0, 0, W, H);
            this.ctx.restore();
        }

        // 若無暗黑遮罩（純白天），直接返回
        if (darkAlpha <= 0.01) return;

        // 2. 建立/復用離屏光照緩衝畫布
        if (!this.lightingCanvas) {
            this.lightingCanvas = document.createElement('canvas');
            this.lightingCtx = this.lightingCanvas.getContext('2d');
        }
        if (this.lightingCanvas.width !== Math.ceil(W * 0.5) || this.lightingCanvas.height !== Math.ceil(H * 0.5)) {
            this.lightingCanvas.width = Math.ceil(W * 0.5);
            this.lightingCanvas.height = Math.ceil(H * 0.5);
        }

        const lctx = this.lightingCtx;
        lctx.setTransform(0.5, 0, 0, 0.5, 0, 0);
        lctx.clearRect(0, 0, W, H);

        // 填滿夜幕暗黑遮罩
        lctx.fillStyle = `rgba(3, 7, 18, ${darkAlpha})`;
        lctx.fillRect(0, 0, W, H);

        // 使用 destination-out 將光照區域從夜幕中挖穿透
        lctx.globalCompositeOperation = 'destination-out';

        const { x: psx, y: psy } = IsoEngine.worldToScreen(this.player.x, this.player.y, this.player.z, this.camera);
        const heldLight = this.inventory.hotbar[this.input.selectedHotbarIndex]?.itemDef?.toolType;
        // Without a light source, only a close 1-tile bubble remains visible at night.
        // Torches and lanterns now stand out sharply against the near-black surroundings.
        const handheldRadius = heldLight === 'torch' ? 6 : 1.15;

        // Night visibility is a 5x5-tile area; a torch extends it to six tiles.
        const rx = handheldRadius * ISO_CONFIG.TILE_WIDTH / 2;
        const ry = handheldRadius * ISO_CONFIG.TILE_HEIGHT / 2;
        lctx.save(); lctx.translate(psx, psy - 18); lctx.scale(rx / ry, 1);
        const radGrad = lctx.createRadialGradient(0, 0, ry * 0.15, 0, 0, ry);
        radGrad.addColorStop(0, 'rgba(0, 0, 0, 1.0)');
        radGrad.addColorStop(0.65, 'rgba(0, 0, 0, 0.7)');
        radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        lctx.fillStyle = radGrad;
        lctx.beginPath();
        lctx.arc(0, 0, ry, 0, Math.PI * 2);
        lctx.fill();
        lctx.restore();

        const vehicle = this.drivingVehicle;
        if (vehicle?.running && (vehicle.vehicleEquipment || []).includes('vehicle_headlights')) {
            const heading = Number.isFinite(vehicle.heading) ? vehicle.heading : this.player.aimAngle;
            const origin = IsoEngine.worldToScreen(vehicle.x, vehicle.y, this.player.z, this.camera);
            const reach = 18, halfCone = 0.48;
            const left = IsoEngine.worldToScreen(vehicle.x + Math.cos(heading - halfCone) * reach,
                vehicle.y + Math.sin(heading - halfCone) * reach, 0, this.camera);
            const right = IsoEngine.worldToScreen(vehicle.x + Math.cos(heading + halfCone) * reach,
                vehicle.y + Math.sin(heading + halfCone) * reach, 0, this.camera);
            const beam = lctx.createRadialGradient(origin.x, origin.y - 18, 8, origin.x, origin.y - 18, 620);
            beam.addColorStop(0, 'rgba(0,0,0,0.98)'); beam.addColorStop(0.55, 'rgba(0,0,0,0.82)');
            beam.addColorStop(1, 'rgba(0,0,0,0)');
            lctx.fillStyle = beam; lctx.beginPath(); lctx.moveTo(origin.x, origin.y - 18);
            lctx.lineTo(left.x, left.y); lctx.lineTo(right.x, right.y); lctx.closePath(); lctx.fill();
        }

        // (B) A directional beam is available only while holding a flashlight.
        if (heldLight === 'flashlight') {
        const beamAngle = this.player.aimAngle;
        const beamDist = 500;
        const coneAngle = 0.52;

        const leftWorldX = this.player.x + Math.cos(beamAngle - coneAngle) * 9.0;
        const leftWorldY = this.player.y + Math.sin(beamAngle - coneAngle) * 9.0;
        const rightWorldX = this.player.x + Math.cos(beamAngle + coneAngle) * 9.0;
        const rightWorldY = this.player.y + Math.sin(beamAngle + coneAngle) * 9.0;

        const leftScreen = IsoEngine.worldToScreen(leftWorldX, leftWorldY, 0, this.camera);
        const rightScreen = IsoEngine.worldToScreen(rightWorldX, rightWorldY, 0, this.camera);

        const coneGrad = lctx.createRadialGradient(psx, psy - 18, 20, psx, psy - 18, beamDist);
        coneGrad.addColorStop(0, 'rgba(0, 0, 0, 1.0)');
        coneGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.85)');
        coneGrad.addColorStop(0.85, 'rgba(0, 0, 0, 0.4)');
        coneGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        lctx.fillStyle = coneGrad;
        lctx.beginPath();
        lctx.moveTo(psx, psy - 18);
        lctx.lineTo(leftScreen.x, leftScreen.y);
        lctx.lineTo(rightScreen.x, rightScreen.y);
        lctx.closePath();
        lctx.fill();
        }

        // Placed camp lanterns illuminate a 12-tile radius.
        for (const lantern of this.barricades.filter(structure => structure.type === 'camp_lantern' && structure.isActive)) {
            const pos = IsoEngine.worldToScreen(lantern.x, lantern.y, 0, this.camera);
            const radiusY = 12 * ISO_CONFIG.TILE_HEIGHT / 2;
            lctx.save(); lctx.translate(pos.x, pos.y - 10); lctx.scale(2, 1);
            const glow = lctx.createRadialGradient(0, 0, 8, 0, 0, radiusY);
            glow.addColorStop(0, 'rgba(0,0,0,0.95)'); glow.addColorStop(0.72, 'rgba(0,0,0,0.7)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
            lctx.fillStyle = glow; lctx.beginPath(); lctx.arc(0, 0, radiusY, 0, Math.PI * 2); lctx.fill(); lctx.restore();
        }
        for (const fire of this.barricades.filter(structure => structure.type === 'campfire' && structure.isActive && structure.isLit)) {
            const pos = IsoEngine.worldToScreen(fire.x, fire.y, 0, this.camera);
            const radiusY = 6 * ISO_CONFIG.TILE_HEIGHT / 2;
            lctx.save(); lctx.translate(pos.x, pos.y - 8); lctx.scale(2, 1);
            const glow = lctx.createRadialGradient(0, 0, 5, 0, 0, radiusY);
            glow.addColorStop(0, 'rgba(0,0,0,0.98)'); glow.addColorStop(0.72, 'rgba(0,0,0,0.65)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
            lctx.fillStyle = glow; lctx.beginPath(); lctx.arc(0, 0, radiusY, 0, Math.PI * 2); lctx.fill(); lctx.restore();
        }

        // 3. 繪製回主遊戲畫布
        this.ctx.save();
        this.ctx.drawImage(this.lightingCanvas, 0, 0, W, H);
        this.ctx.restore();
    }
}



// --- File: js\main.js ---
/**
 * js/main.js
 * 應用程式進入點，初始化 Game 並啟動 GameLoop 循環
 */


function showStartupError(error) {
    console.error('遊戲啟動失敗：', error);

    const overlay = document.getElementById('loadingOverlay') || document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.style.cssText = [
        'position:fixed', 'inset:0', 'z-index:9999', 'display:flex',
        'flex-direction:column', 'align-items:center', 'justify-content:center',
        'gap:14px', 'padding:24px', 'background:#060911', 'color:#f8fafc',
        'font:16px sans-serif', 'text-align:center'
    ].join(';');

    const title = document.createElement('div');
    title.textContent = '遊戲啟動失敗';
    title.style.cssText = 'color:#f87171;font-size:24px;font-weight:700';

    const hint = document.createElement('div');
    hint.textContent = '請重新整理頁面；若問題持續，請提供下方錯誤訊息。';

    const detail = document.createElement('pre');
    detail.textContent = error?.stack || `${error?.name || 'Error'}: ${error?.message || String(error)}`;
    detail.style.cssText = 'max-width:min(900px,90vw);white-space:pre-wrap;overflow-wrap:anywhere;color:#cbd5e1';

    overlay.replaceChildren(title, hint, detail);
    if (!overlay.isConnected) document.body.appendChild(overlay);
}

function startGame() {
    let loop = null;

    try {
        const canvas = document.getElementById('gameCanvas');
        if (!canvas) throw new Error('無法找到 #gameCanvas 元素');

        const game = new Game(canvas);
        const handleRuntimeError = error => {
            loop?.stop();
            showStartupError(error);
        };
        loop = new GameLoop(
            (dt, realDt) => {
                try { game.update(dt, realDt); }
                catch (error) { handleRuntimeError(error); }
            },
            () => {
                try { game.render(); }
                catch (error) { handleRuntimeError(error); }
            }
        );

        loop.start();

        const loading = document.getElementById('loadingOverlay');
        if (loading) {
            loading.style.opacity = '0';
            setTimeout(() => loading.remove(), 450);
        }
    } catch (error) {
        loop?.stop();
        showStartupError(error);
    }
}

function beginLoading() {
    const fill = document.getElementById('loadingProgressFill');
    const label = document.getElementById('loadingPercent');
    let progress = 0;
    const timer = setInterval(() => {
        progress = Math.min(92, progress + 4 + Math.random() * 9);
        if (fill) fill.style.width = `${progress}%`;
        if (label) label.textContent = `${Math.floor(progress)}%`;
        if (progress >= 92) clearInterval(timer);
    }, 55);
    setTimeout(() => {
        startGame();
        if (fill) fill.style.width = '100%';
        if (label) label.textContent = '100%';
    }, 520);
}

if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', beginLoading, { once: true });
else beginLoading();


})();
