const app = document.getElementById("app");
const ASSET = "assets/rpg/";
const STORAGE_KEY = "jugglers-trial-settings-v1";

const BASE_ENEMIES = [
  { id: "slime", name: "スライム", image: "スライム.png", hp: 24, atk: 8, level: 1, weakness: "勇者", low: 1, high: 2, coin: 20, drop: 1, chances: [0.8, 0.2, 0], skills: [{ id: "power", name: "強撃", text: "今回の攻撃力＋50%" }, { id: "heal", name: "自己回復", text: "自身のHPを5回復" }] },
  { id: "ghost", name: "ゴースト", image: "ゴースト.png", hp: 30, atk: 12, level: 2, weakness: "魔法使い", low: 1, high: 3, coin: 30, drop: 1, chances: [0.5, 0.4, 0.1], skills: [{ id: "weaken", name: "衰弱", text: "次の味方の攻撃ダメージ－30%" }, { id: "seal", name: "封印", text: "次のターンはスキル使用不可" }] },
  { id: "gargoyle", name: "ガーゴイル", image: "ガーゴイル.png", hp: 40, atk: 12, level: 3, weakness: "弓使い", low: 2, high: 4, coin: 30, drop: 1, chances: [0.4, 0.5, 0.1], skills: [{ id: "harden", name: "難化", text: "今回の防御技の難易度＋1" }, { id: "guard", name: "硬化", text: "次の味方から受けるダメージ－50%" }] },
  { id: "cerberus", name: "ケルベロス", image: "ケルベロス.png", hp: 48, atk: 16, level: 4, weakness: "賢者", low: 3, high: 5, coin: 45, drop: 1, chances: [0.2, 0.5, 0.3], skills: [{ id: "fury", name: "猛撃", text: "今回の攻撃力＋100%" }, { id: "silence", name: "妨害", text: "次のターンは支援不可" }] },
  { id: "chimera", name: "キマイラ", image: "キマイラ.png", hp: 60, atk: 16, level: 5, weakness: "魔法使い", low: 4, high: 6, coin: 40, drop: 1, chances: [0.1, 0.5, 0.4], skills: [{ id: "tool", name: "道具指定", text: "今回の防御に使える道具を1種類に限定" }, { id: "noWeakness", name: "弱点消失", text: "次の2ターンは弱点補正を無効化" }] },
  { id: "dragon", name: "ドラゴン", image: "ドラゴン.png", hp: 80, atk: 20, level: 6, weakness: "勇者", low: 5, high: 7, coin: 60, drop: 0, chances: [0, 0, 0], skills: [{ id: "charge", name: "蓄積強化", text: "戦闘終了まで攻撃力＋25%（重複可）" }, { id: "regenerate", name: "再生", text: "自身のHPを15回復" }] },
  { id: "mimic", name: "ミミック", image: "ミミック.png", hp: 45, atk: 12, level: null, weakness: "弓使い", low: 2, high: 6, coin: 40, drop: 1, chances: [0.2, 0.5, 0.3], skills: [{ id: "ambush", name: "奇襲", text: "今回の攻撃力＋75%" }, { id: "steal", name: "強奪", text: "所持コインを10減少させる" }] }
];

const WEAPONS = [
  ["W01","弱","鉄の剣","なし","攻撃成功時、ダメージ＋2。"],["W02","弱","鋼の斧","なし","攻撃ダメージ1.2倍。"],["W03","弱","見習いの杖","なし","通常攻撃の基礎ダメージが3以下の場合、成功時にダメージ＋3。"],["W04","弱","守護の短剣","なし","自身の防御失敗時、被ダメージ－2。"],["W05","弱","連撃の剣","なし","自身の通常攻撃が2回連続で成功すると、2回目のダメージ＋3。"],["W06","弱","勇気の剣","勇者","攻撃成功時、ダメージ＋3。"],["W07","弱","狩人の弓","弓使い","通常攻撃・攻撃スキルの会心率＋2ポイント。"],["W08","弱","魔力の杖","魔法使い","スキルの攻撃力加算量1.3倍。"],["W09","弱","賢者の杖","賢者","スキルによるHP回復量＋5。"],["W10","弱","援護の短弓","なし","支援成功時、支援対象の次の攻撃ダメージ＋2。"],
  ["W11","中","銀の剣","なし","攻撃成功時、ダメージ＋4。"],["W12","中","巨人の斧","なし","攻撃ダメージ1.5倍。"],["W13","中","導きの杖","なし","通常攻撃の基礎ダメージが4以下の場合、成功時にダメージ＋6。"],["W14","中","守護者の剣","なし","自身の防御失敗時、被ダメージ－5。"],["W15","中","反撃の短剣","なし","自身が防御に成功すると、自身の次の成功した通常攻撃のダメージ＋5。"],["W16","中","開拓者の剣","なし","各戦闘における自身の最初の成功した通常攻撃のダメージ＋7。"],["W17","中","勇者の聖剣","勇者","スキルによる攻撃ダメージ1.5倍。"],["W18","中","疾風の弓","弓使い","通常攻撃・攻撃スキルの会心率＋4ポイント。"],["W19","中","共鳴の魔杖","魔法使い","支援成功時、支援対象の次の攻撃ダメージ＋5。"],["W20","中","再生の杖","賢者","自身の通常攻撃成功時、パーティーのHPを3回復する。"],
  ["W21","強","黄金の聖剣","なし","攻撃成功時、ダメージ＋6。"],["W22","強","竜殺しの大剣","なし","攻撃ダメージ1.8倍。"],["W23","強","奇跡の杖","なし","通常攻撃成功時、基礎ダメージが6未満であれば6として扱い、さらにダメージ＋5。"],["W24","強","不屈の剣","なし","各戦闘で1回、自身の攻撃または防御の失敗時に再挑戦できる。"],["W25","強","覇者の剣","なし","敵の弱点職業と自身の職業が一致している場合、攻撃ダメージを2倍ではなく3倍にする。"],["W26","強","覚醒の魔剣","なし","チーム共有スキルの回復に必要な連続攻撃成功回数を3回から2回にする。"],["W27","強","英雄の聖剣","勇者","スキルによる攻撃ダメージ2倍。"],["W28","強","星穿ちの弓","弓使い","通常攻撃・攻撃スキルの会心率＋6ポイント。"],["W29","強","大魔導の杖","魔法使い","スキルの攻撃力加算量2倍。"],["W30","強","生命の神杖","賢者","スキルによるHP回復量1.5倍。自身の通常攻撃成功時、HPを5回復する。"]
].map(([id,tier,name,job,effect])=>({id,tier,name,job,effect,type:"weapon"}));

const CHARMS = [
  ["C01","弱","力の石","通常攻撃成功時、ダメージ＋1。"],["C02","弱","守りの石","防御失敗時、被ダメージ－1。"],["C03","弱","生命の欠片","最大HP＋5。獲得時に現在HPも5増加する。"],["C04","弱","癒やしの葉","回復マスでのHP回復量＋3。"],["C05","弱","幸運の銅貨","戦闘勝利時の獲得コイン＋2。"],["C06","弱","冒険者の証","戦闘勝利時、HPを2回復する。"],["C07","弱","絆の紐","支援成功時、支援対象の次の攻撃ダメージ＋1。"],["C08","弱","初心者の勲章","攻撃の基礎ダメージが3以下の場合、成功時にダメージ＋1。"],["C09","弱","商人の印","ショップの商品価格を5％割引する。"],["C10","弱","会心の石","通常攻撃・攻撃スキルの会心率＋1ポイント。"],
  ["C11","中","会心の結晶","通常攻撃・攻撃スキルの会心率＋2ポイント。"],["C12","中","守護の結晶","防御失敗時、被ダメージ－2。"],["C13","中","生命の結晶","最大HP＋10。獲得時に現在HPも10増加する。"],["C14","中","再生の指輪","回復マスでのHP回復量＋7。"],["C15","中","黄金の銅貨","戦闘勝利時の獲得コイン＋5。"],["C16","中","勝利の勲章","戦闘勝利時、HPを5回復する。"],["C17","中","団結の指輪","支援成功時、支援対象の次の攻撃ダメージ＋3。"],["C18","中","挑戦者の証","攻撃の基礎ダメージが4以下の場合、成功時にダメージ＋3。"],["C19","中","探求者の羅針盤","試練に成功するたびに、追加で10コイン獲得する。"],["C20","中","先陣の旗","各戦闘で最初に成功した通常攻撃のダメージ＋5。"],
  ["C21","強","剛力の宝玉","通常攻撃成功時、ダメージ＋3。"],["C22","強","鉄壁の宝玉","防御失敗時、被ダメージ－4。"],["C23","強","生命の宝玉","最大HP＋20。獲得時に現在HPも20増加する。"],["C24","強","不死鳥の羽","HPが0になった際、HPを20回復する。ゲーム中1回限り。"],["C25","強","黄金の王冠","戦闘勝利時の獲得コイン1.5倍。"],["C26","強","勝者の月桂冠","戦闘勝利時、HPを10回復する。"],["C27","強","会心の宝玉","通常攻撃・攻撃スキルの会心率＋4ポイント。"],["C28","強","逆境の宝玉","パーティーのHPが最大値の30％以下の場合、通常攻撃ダメージ1.3倍。"],["C29","強","精霊の契約書","各戦闘で最初の防御失敗によるダメージを無効化する。"],["C30","強","商人の王印","ショップの商品価格を25％割引する。"]
].map(([id,tier,name,effect])=>({id,tier,name,effect,type:"charm"}));

const TECHNIQUES = window.JUGGLING_TECHNIQUES;
const JOBS = ["勇者","弓使い","魔法使い","賢者"];
const AREAS = [
  { name:"草原", image:"草原.png", nodes:["start","chest","event","battle","trial","mimic","heal","chest","event","shop","event","boss"] },
  { name:"洞窟", image:"洞窟.png", nodes:["start","chest","event","battle","trial","shop","heal","chest","event","shop","chest","boss"] },
  { name:"禍々しい渓谷", image:"渓谷.png", nodes:["start","chest","event","battle","trial","mimic","heal","chest","event","shop","event","boss"] }
];
const NODE_NAMES = { start:"スタート", chest:"宝箱", event:"イベント", battle:"通常戦闘", trial:"試練", mimic:"怪しい宝箱", heal:"回復", shop:"ショップ", boss:"ボス戦" };
const NODE_ICONS = { battle:[0,0], boss:[1,0], chest:[2,0], mimic:[3,0], event:[0,1], heal:[1,1], shop:[2,1], trial:[3,1] };
const EDGES = [[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,6],[4,6],[4,7],[5,7],[6,8],[6,9],[7,9],[7,10],[8,11],[9,11],[10,11]];

const DEFAULT_CONFIG = {
  partyMaxHp:100, weaknessMultiplier:2, supportMin:1.5, supportMax:2, actionLimit:2, gearEffectMultiplier:1,
  mageBuffTurns:2, sageHealMultiplier:1,
  trialReward:25, chestCoinMin:8, chestCoinMax:18, battleCoinMultiplier:1,
  shopPriceMultiplier:1, healAmount:20, eventCoinChance:0.35, eventHealChance:0.3, eventRiskChance:0.2,
  enemy: Object.fromEntries(BASE_ENEMIES.map(e=>[e.id,{hp:e.hp,atk:e.atk}]))
};
let config = loadConfig();
let screen = "title";
let game = null;
let debugOpen = false;
let correctionOpen = false;
let correctionScore = 0;

function loadConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { ...structuredClone(DEFAULT_CONFIG), ...saved, enemy: { ...structuredClone(DEFAULT_CONFIG.enemy), ...(saved.enemy || {}) } };
  } catch (error) {
    console.error("設定を読み込めませんでした。", error);
    return structuredClone(DEFAULT_CONFIG);
  }
}
function saveConfig() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
}
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
function formatTime(ms) { const seconds=Math.max(0,Math.floor(ms/1000)); return `${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`; }
function esc(value) { return String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
let audioContext=null;
function playSound(type) {
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return;
  if(!audioContext)audioContext=new AudioContextClass();
  if(audioContext.state==="suspended")audioContext.resume();
  const now=audioContext.currentTime;
  const notes=type==="slash"||type==="hit"?[[780,150,0.12,"sawtooth"],[310,90,0.17,"triangle"]]
    :type==="block"?[[1100,520,0.18,"square"],[680,360,0.22,"triangle"]]
      :type==="victory"?[[523,784,0.36,"triangle"],[659,988,0.45,"sine"]]
        :[[660,620,0.08,"sine"]];
  notes.forEach(([start,end,duration,wave],index)=>{
    const oscillator=audioContext.createOscillator(),gain=audioContext.createGain(),offset=type==="victory"?index*.12:0;
    oscillator.type=wave;
    oscillator.frequency.setValueAtTime(start,now+offset);
    oscillator.frequency.exponentialRampToValueAtTime(end,now+offset+duration);
    gain.gain.setValueAtTime(0.0001,now+offset);
    gain.gain.exponentialRampToValueAtTime(type==="select"?.05:.12,now+offset+.01);
    gain.gain.exponentialRampToValueAtTime(0.0001,now+offset+duration);
    oscillator.connect(gain);gain.connect(audioContext.destination);
    oscillator.start(now+offset);oscillator.stop(now+offset+duration+.01);
  });
}
function skillChargeRequired() { return game.party.some(p=>p.weapon==="W26")?2:3; }
function showBattleMessage(b,message,onComplete,delay=3000) {
  if(b.messageTimer)clearTimeout(b.messageTimer);
  b.phase="message";b.message=message;render();
  b.messageTimer=setTimeout(()=>{
    if(game?.battle!==b)return;
    b.messageTimer=null;onComplete();
  },delay);
}
function actionHint(b) {
  return `${b.enemy.name}は${b.challenge?.tool||"攻撃"}を準備している…`;
}
function enemyFor(id) { const base=BASE_ENEMIES.find(e=>e.id===id); return {...clone(base), ...config.enemy[id], currentHp:config.enemy[id].hp}; }
function nodeKey(area,id) { return `a${area}-N${String(id).padStart(2,"0")}`; }

function newGame() {
  const party=JOBS.map((role,index)=>({id:index,name:`PLAYER${index+1}`,role,actions:0,attackCount:0,attackSuccess:0,defenseCount:0,defenseSuccess:0,supportCount:0,skillCount:0,scoreSum:0,damage:0,supportDamage:0,supportFlat:0,waitTotal:0,lastActionAt:performance.now(),weapon:null,bonusAttack:0,openedSkill:false,retryUsed:false,firstWeaponAttack:false}));
  game={startedAt:Date.now(),hp:config.partyMaxHp,maxHp:config.partyMaxHp,coins:20,area:0,currentNode:0,visited:[],cleared:[],inventory:[],charms:[],equipment:Object.fromEntries(party.map(p=>[p.id,null])),party,teamAttackStreak:0,skillReady:false,logs:[],battles:[],nodesPassed:[],coinsEarned:0,coinsSpent:0,earnedItems:[],battleCount:0,battleTime:0,travelTime:0,areaFights:[false,false,false],chestCount:0,lastJudgment:null,trial:null,shop:null,event:null,completion:null,gameOver:false};
  screen="map"; enterNode(0); render();
}

app.addEventListener("click", event => {
  const button=event.target.closest("[data-action]");
  if (!button) return;
  if(!button.disabled)playSound("select");
  const action=button.dataset.action;
  if(action==="new-game") newGame();
  else if(action==="title") {screen="title";render();}
  else if(action==="map") {screen="map";render();}
  else if(action==="equipment") {screen="equipment";render();}
  else if(action==="settings") {screen="settings";render();}
  else if(action==="results") {screen=game?.completion?"results":"map";render();}
  else if(action==="debug") {debugOpen=!debugOpen;render();}
  else if(action==="close-debug") {debugOpen=false;render();}
  else if(action==="debug-reset") {if(confirm("プレイデータをリセットしますか？")){newGame();debugOpen=false;}}
  else if(action==="debug-apply") applyDebug();
  else if(action==="enter-node") enterNode(Number(button.dataset.node));
  else if(action==="continue-event") finishNodeEvent();
  else if(action==="open-shop") {screen="shop";render();}
  else if(action==="buy-item") buyItem(Number(button.dataset.index));
  else if(action==="leave-shop") leaveShop();
  else if(action==="start-battle") startBattle(button.dataset.enemy,button.dataset.boss==="true");
  else if(action==="select-player"&&game.battle?.phase==="player"&&game.party[Number(button.dataset.player)].actions<config.actionLimit) {game.battle.actor=Number(button.dataset.player);game.battle.action=null;render();}
  else if(action==="select-player"&&game.battle?.phase==="defense"&&game.battle.defenderCandidates.includes(Number(button.dataset.player))) {game.battle.defender=Number(button.dataset.player);render();}
  else if(action==="select-action") chooseAction(button.dataset.kind,game.battle.actor);
  else if(action==="select-score") {game.battle.judgmentScore=Number(button.dataset.score);render();}
  else if(action==="submit-judgment") submitJudgment();
  else if(action==="submit-defense") submitDefense(button.dataset.defenseSuccess==="true");
  else if(action==="cancel-action") {game.battle.action=null;game.battle.phase="player";render();}
  else if(action==="equip") equipItem(button.dataset.id,Number(button.dataset.player));
  else if(action==="unequip") {const player=game.party[Number(button.dataset.player)];game.equipment[player.id]=null;player.weapon=null;render();}
  else if(action==="toggle-charm") toggleCharm(button.dataset.id);
  else if(action==="finish-trial") finishTrial(button.dataset.trialSuccess==="true");
  else if(action==="download-json") downloadResults("json");
  else if(action==="download-csv") downloadResults("csv");
  else if(action==="open-correction") {correctionOpen=!correctionOpen;correctionScore=game.lastJudgment?.score??0;render();}
  else if(action==="select-correction-score") {correctionScore=Number(button.dataset.score);render();}
  else if(action==="apply-correction") applyCorrection();
  else if(action==="save-settings") saveSettingsFromForm();
  else if(action==="download-log") downloadResults("json");
  else if(action==="choose-trade") {game.eventChoice="trade";render();}
});

app.addEventListener("change", event => {
  if(event.target.matches("[data-target-player]") && game?.battle) game.battle.target=Number(event.target.value);
  if(event.target.matches("[data-defender]") && game?.battle) game.battle.defender=Number(event.target.value);
});

function render() {
  if(!game && screen!=="title" && screen!=="settings") screen="title";
  if(screen==="title") renderTitle();
  else if(screen==="map") renderMap();
  else if(screen==="battle") renderBattle();
  else if(screen==="equipment") renderEquipment();
  else if(screen==="shop") renderShop();
  else if(screen==="event") renderEvent();
  else if(screen==="trial") renderTrial();
  else if(screen==="results") renderResults();
  else if(screen==="settings") renderSettings();
  if(debugOpen && game && !document.querySelector(".modal-backdrop")) renderDebug();
}

function renderTitle() {
  app.innerHTML=`<main class="title-screen"><div class="title-top"><div class="brand-mark">✦</div><span>JUGGLER'S TRIAL · PLAYTEST BUILD</span></div><section class="title-hero"><div class="title-copy"><p class="eyebrow">A JUGGLING RPG</p><h1>道化師の<br><em>試練</em></h1><p class="lead">技を磨き、仲間と進み、魔物の攻撃を見切れ。<br>ジャグリングの腕が、冒険の力になる。</p><div class="title-actions"><button class="primary-button" data-action="new-game">冒険を始める <span>→</span></button><button class="subtle-button" data-action="settings">テスト設定</button></div><div class="title-foot"><span>3 AREAS</span><i></i><span>4 HEROES</span><i></i><span>36 NODES</span></div></div><div class="title-art"><img src="${ASSET}ドラゴン.png" alt="ドラゴン"><div class="art-caption"><span>THE LAST TRIAL</span><b>LEVEL 06 · DRAGON</b></div></div></section><div class="title-rule"><span>ADVENTURE BEGINS AT THE MAP</span><span>v1.0 · SYSTEM TEST</span></div></main>`;
}

function topBar(title,subtitle="冒険の記録") {
  return `<header class="app-header"><button class="mini-brand" data-action="title" aria-label="タイトルへ"><span>✦</span></button><div class="head-title"><small>${esc(subtitle)}</small><b>${esc(title)}</b></div>${game?`<div class="head-status"><span>AREA ${game.area+1}/3</span><b>♥ ${game.hp}/${game.maxHp}</b><b>◈ ${game.coins}</b></div>`:""}<nav class="head-nav">${game?`<button data-action="map">MAP</button><button data-action="equipment">装備</button><button data-action="results">記録</button><button data-action="debug">TEST</button>`:`<button data-action="title">HOME</button>`}</nav></header>`;
}
function renderMap() {
  const area=AREAS[game.area],coords=[[6,50],[23,30],[23,70],[41,10],[41,50],[41,90],[59,30],[59,70],[77,10],[77,50],[77,90],[94,50]];
  const available=new Set(EDGES.filter(e=>e[0]===game.currentNode).map(e=>e[1]));
  const lines=EDGES.map(([from,to])=>{const a=coords[from],b=coords[to];return `<line x1="${a[0]}%" y1="${a[1]}%" x2="${b[0]}%" y2="${b[1]}%" />`;}).join("");
  const nodes=area.nodes.map((type,index)=>{const [x,y]=coords[index],key=nodeKey(game.area,index),visited=game.visited.includes(key),current=game.currentNode===index,reachable=available.has(index),start=type==="start";
    const icon=start?`<img src="${ASSET}スタート.png" alt="">`:`<span class="sprite-icon" style="--sprite-x:${NODE_ICONS[type][0]};--sprite-y:${NODE_ICONS[type][1]}"></span>`;
    return `<button class="map-node ${visited?"visited":""} ${current?"current":""} ${reachable?"reachable":""} ${start?"start-node":""}" style="left:${x}%;top:${y}%" data-action="enter-node" data-node="${index}" ${reachable?"":"disabled"} aria-label="N${String(index).padStart(2,"0")} ${NODE_NAMES[type]}">${icon}<small>N${String(index).padStart(2,"0")}</small><b>${NODE_NAMES[type]}</b></button>`;
  }).join("");
  app.innerHTML=`<main class="app-shell">${topBar("冒険マップ",area.name)}<section class="map-summary"><div><p class="eyebrow">AREA ${String(game.area+1).padStart(2,"0")} / 03</p><h1>${area.name}<span> — ${["風渡る草原","忘れられた洞窟","禍々しい渓谷"][game.area]}</span></h1><p>進めるのは現在地から線でつながったマスだけ。分岐を選んでボスを目指そう。</p></div><div class="map-progress"><b>${game.nodesPassed.length}</b><span>通過マス</span><i></i><b>${game.battleCount}</b><span>戦闘</span></div></section><section class="map-frame" style="--map-bg:url('${ASSET+area.image}')"><div class="map-vignette"></div><svg class="map-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">${EDGES.map(([from,to])=>{const a=coords[from],b=coords[to];return `<line x1="${a[0]*10}" y1="${a[1]*5}" x2="${b[0]*10}" y2="${b[1]*5}" class="${game.visited.includes(nodeKey(game.area,from))&&game.visited.includes(nodeKey(game.area,to))?"passed":""}"/>`;}).join("")}</svg>${nodes}<div class="map-key"><span><i class="key-current"></i>現在地</span><span><i class="key-open"></i>進行可能</span><span><i class="key-closed"></i>未到達</span></div></section><section class="map-bottom"><div class="party-strip">${game.party.map((p,i)=>`<div class="party-mini"><span class="job-symbol">${["♜","➶","✧","◉"][i]}</span><div><b>${p.role}</b><small>${game.equipment[p.id]?itemById(game.equipment[p.id]).name:"装備なし"}</small></div><strong>${game.hp}/${game.maxHp}</strong></div>`).join("")}</div><div class="map-actions"><button class="outline-button" data-action="equipment">装備品管理</button><button class="outline-button" data-action="settings">パラメータ設定</button></div></section></main>`;
}

function enterNode(index) {
  if(!game) return;
  if(index!==0&&!EDGES.some(([from,to])=>from===game.currentNode&&to===index)) return;
  game.currentNode=index;
  const key=nodeKey(game.area,index);
  if(!game.visited.includes(key)){game.visited.push(key);game.nodesPassed.push({area:game.area+1,node:`N${String(index).padStart(2,"0")}`,type:NODE_NAMES[AREAS[game.area].nodes[index]],at:Date.now()});}
  const type=AREAS[game.area].nodes[index];
  if(type==="start"){screen="map";render();return;}
  if(type==="battle"){startBattle(BASE_ENEMIES[game.area*2].id,false);return;}
  if(type==="boss"){startBattle(BASE_ENEMIES[game.area*2+1].id,true);return;}
  if(type==="mimic"){
    if(Math.random()<0.5){const reward=randomEquipment(true);giveItem(reward);game.event={title:"怪しい宝箱",text:"宝箱の中から装備品を見つけた！",reward};screen="event";}
    else {game.event={title:"ミミック！",text:"宝箱が牙をむいた！",battle:"mimic"};screen="event";}
    render();return;
  }
  if(type==="chest"){openChest();return;}
  if(type==="heal"){const amount=config.healAmount+charmValue("C04",3)+charmValue("C14",7);const before=game.hp;game.hp=Math.min(game.maxHp,game.hp+amount);game.event={title:"癒やしの泉",text:`パーティーのHPが ${game.hp-before} 回復した。`,reward:`HP +${game.hp-before}`};screen="event";render();return;}
  if(type==="shop"){openShop();return;}
  if(type==="event"){triggerRandomEvent();return;}
  if(type==="trial"){startTrial();return;}
}
function openChest() {
  const roll=Math.random();
  if(roll<0.45){const amount=Math.floor(config.chestCoinMin+Math.random()*(config.chestCoinMax-config.chestCoinMin+1));addCoins(amount);game.event={title:"宝箱",text:`コインを ${amount} 枚手に入れた。`,reward:`◈ +${amount}`};}
  else {const item=randomEquipment(false);giveItem(item);game.event={title:"宝箱",text:"装備品を手に入れた。",reward:item};}
  screen="event";render();
}
function triggerRandomEvent() {
  const roll=Math.random(), coin=clamp(config.eventCoinChance,0,1), heal=clamp(config.eventHealChance,0,1);
  if(roll<coin){const amount=12;addCoins(amount);game.event={title:"旅の商人",text:`道に迷った商人を助けた。お礼にコインを ${amount} 枚受け取った。`,reward:`◈ +${amount}`};}
  else if(roll<coin+heal){const before=game.hp;game.hp=Math.min(game.maxHp,game.hp+15);game.event={title:"森の休息",text:`木陰で休み、HPが ${game.hp-before} 回復した。`,reward:`HP +${game.hp-before}`};}
  else if(roll<coin+heal+config.eventRiskChance){const amount=Math.min(game.coins,8);addCoins(-amount);game.event={title:"落とし物",text:`足元の罠に気づいたが、${amount} コインを落としてしまった。`,reward:`◈ −${amount}`};}
  else {game.event={title:"旅人との交換",text:"旅人が手持ちのコインと薬草を交換したいようだ。"};}
  screen="event";render();
}
function finishNodeEvent() {
  if(game.event?.battle){const enemy=game.event.battle;game.event=null;startBattle(enemy,false);return;}
  if(game.event?.title==="旅人との交換"&&game.eventChoice==="trade"&&game.coins>=10){addCoins(-10);game.hp=Math.min(game.maxHp,game.hp+12);game.event={title:"交換成立",text:"10コインを薬草に交換し、HPが12回復した。"};game.eventChoice="done";render();return;}
  game.event=null;screen="map";render();
}

function openShop() {
  const pool=WEAPONS.concat(CHARMS);
  const offers=[];
  while(offers.length<3){const item=pool[Math.floor(Math.random()*pool.length)];if(!offers.some(o=>o.id===item.id))offers.push({...item,price:shopPrice(item)});}
  game.shop={offers,bought:false,purchase:null};screen="shop";render();
}
function shopPrice(item){const base={弱:18,中:34,強:55}[item.tier];const discount=game.charms.reduce((n,id)=>n+(id==="C09"?.05:id==="C30"?.25:0),0);return Math.max(1,Math.floor(base*config.shopPriceMultiplier*(1-discount)));}
function buyItem(index) {
  if(!game.shop||game.shop.bought)return;
  const item=game.shop.offers[index];
  if(!item||game.coins<item.price)return;
  addCoins(-item.price);game.coinsSpent+=item.price;giveItem(item);game.shop.bought=true;game.shop.purchase=item;render();
}
function leaveShop(){game.shop=null;screen="map";render();}

function startTrial() {
  const toolNames=Object.keys(TECHNIQUES),tool=toolNames[Math.floor(Math.random()*toolNames.length)];
  const level=clamp(game.area+1,1,7),choices=TECHNIQUES[tool][level-1],challenge=choices[Math.floor(Math.random()*choices.length)];
  game.trial={tool,level,technique:challenge.name,condition:challenge.condition,startedAt:Date.now()};screen="trial";render();
}
function finishTrial(passed) {
  if(passed){addCoins(config.trialReward);if(game.charms.includes("C19"))addCoins(10);}
  game.event={title:passed?"試練達成":"試練失敗",text:passed?`課題をクリア！ ${config.trialReward+(game.charms.includes("C19")?10:0)} コインを獲得した。`:"今回の試練は達成できなかった。",reward:passed?`◈ +${config.trialReward}`:""};
  screen="event";render();
}

function prepareDefenseChallenge(b) {
  const tools=Object.keys(TECHNIQUES),tool=b.forcedTool||tools[Math.floor(Math.random()*tools.length)];
  const maxLevel=Math.min(7,b.enemy.high+b.defenseBonus);
  const level=Math.floor(b.enemy.low+Math.random()*(maxLevel-b.enemy.low+1));
  const list=TECHNIQUES[tool][clamp(level,1,7)-1],technique=list[Math.floor(Math.random()*list.length)];
  b.challenge={tool,level,technique:technique.name,condition:technique.condition};
  b.forcedTool=null;
}
function enterPlayerPhase(b) {
  if(game.party.every(p=>p.actions>=config.actionLimit))game.party.forEach(p=>p.actions=0);
  b.actor=game.party.findIndex(p=>p.actions<config.actionLimit);
  if(b.actor<0){game.party.forEach(p=>p.actions=0);b.actor=0;}
  b.phase="player";b.action=null;b.message=actionHint(b);render();
}
function startBattle(enemyId,isBoss) {
  const enemy=enemyFor(enemyId);
  game.battleCount++;
  const b={enemy,isBoss,startedAt:Date.now(),phase:"message",turn:1,actor:0,action:null,target:1,defender:1,defenderCandidates:[],challenge:null,message:`${enemy.name}が現れた！`,enemyShake:false,logs:[`${enemy.name}が現れた！`],stats:{turns:0,damage:0,taken:0,attacks:0,attackSuccess:0,defenses:0,defenseSuccess:0,supports:0,skills:0,skillRecoveries:0,enemySkills:0},enemyAttackBonus:0,enemyAttackFixed:0,partyAttackDebuff:0,weaknessDisabled:0,defenseBonus:0,damageReduction:0,noSupport:false,silenced:false,forcedTool:null,usedCharmGuard:false,firstSuccessfulAttack:false,turnActor:null,enemySkillName:null,enemySkillCountdown:2,pendingSkill:enemy.skills[Math.floor(Math.random()*enemy.skills.length)],preActionTime:performance.now(),judgmentScore:8};
  game.battle=b;
  game.party.forEach(p=>{p.openedSkill=false;p.firstWeaponAttack=false;p.retryUsed=false;p.counterReady=false;});
  prepareDefenseChallenge(b);
  screen="battle";render();
  showBattleMessage(b,b.message,()=>enterPlayerPhase(b));
}
function chooseAction(kind,playerIndex) {
  const b=game.battle,p=game.party[playerIndex];
  if(!b||b.phase!=="player"||p.actions>=config.actionLimit)return;
  if(kind==="skill"&&(!game.skillReady||b.silenced))return;
  if(kind==="support"&&b.noSupport)return;
  b.actor=playerIndex;b.action=kind;b.phase="judge";b.target=game.party.findIndex(x=>x.id!==playerIndex&&x.actions<config.actionLimit);
  if(b.target<0)b.target=playerIndex;
  b.judgmentScore=8;
  b.message=`${p.name}の${kind==="attack"?"攻撃":kind==="support"?"支援":"スキル"}！`;
  render();
}
function submitJudgment() {
  const b=game.battle;if(!b||b.phase!=="judge")return;
  const score=clamp(Number(b.judgmentScore)||0,0,10);
  const player=game.party[b.actor];
  if(score===0&&player.weapon==="W24"&&!player.retryUsed&&confirm("不屈の剣を使い、攻撃をもう一度やり直しますか？")){
    player.retryUsed=true;render();return;
  }
  const target=Number(document.getElementById("support-target")?.value??b.target);
  b.target=target;
  const snapshot=clone(game);snapshot.lastJudgment=null;
  game.lastJudgment={snapshot,actor:b.actor,action:b.action,score,createdAt:Date.now()};
  resolveJudgedAction(score);
}
function resolveJudgedAction(score) {
  const b=game.battle,p=game.party[b.actor],action=b.action;
  const wait=Math.max(0,performance.now()-p.lastActionAt);p.waitTotal+=wait;p.lastActionAt=performance.now();
  b.turnActor=b.actor;p.actions++;b.action=null;
  b.logs.unshift(`${p.role}の${action==="attack"?"攻撃":action==="support"?"支援":"スキル"}！`);
  if(action==="attack"){
    p.attackCount++;b.stats.attacks++;p.scoreSum+=score;
    if(score>0){
      p.attackSuccess++;b.stats.attackSuccess++;
      if(!game.skillReady)game.teamAttackStreak=Math.min(skillChargeRequired(),game.teamAttackStreak+1);
      const damage=calculateAttack(p,score,"normal"),enemyHpBefore=b.enemy.currentHp;b.partyAttackDebuff=0;b.enemyShake=true;
      const appliedDamage=dealDamage(damage,p);p.damage+=appliedDamage;b.stats.damage+=appliedDamage;
      if(game.charms.includes("C20")&&!b.firstSuccessfulAttack){const bonusDamage=dealDamage(5,p);p.damage+=bonusDamage;b.stats.damage+=bonusDamage;}
      const totalDamage=enemyHpBefore-b.enemy.currentHp;
      b.firstSuccessfulAttack=true;p.firstWeaponAttack=true;
      if(p.weapon==="W20")healParty(3);if(p.weapon==="W30")healParty(5);
      if(!game.skillReady&&game.teamAttackStreak>=skillChargeRequired()){game.skillReady=true;b.stats.skillRecoveries++;b.logs.unshift("チームのスキルが使用可能になった！");}
      b.logs.unshift(`${damage}ダメージ与えた！${damage===0?"（ダメージを与えられなかった）":""}`);
      b.message=`${p.role}の攻撃が成功！${p.name}に${totalDamage}ダメージ`;
    }else{
      const chargePreserved=game.skillReady;
      if(!chargePreserved)game.teamAttackStreak=0;
      b.logs.unshift("ダメージを与えられなかった！");b.message=`${p.role}の攻撃は失敗した。`;
    }
  }else if(action==="support"){
    p.supportCount++;b.stats.supports++;
    if(score>0){
      const ratio=config.supportMin+(config.supportMax-config.supportMin)*(score-1)/9;
      const receiver=game.party[b.target];
      receiver.bonusAttack=ratio-1;receiver.supportFlat=0;
      const weapon=p.weapon&&itemById(p.weapon);
      if(weapon?.id==="W10")receiver.supportFlat+=2;
      if(weapon?.id==="W19")receiver.supportFlat+=5;
      const charmBonus=game.charms.includes("C17")?3:game.charms.includes("C07")?1:0;
      receiver.supportFlat+=charmBonus;
      b.logs.unshift(`${receiver.role}の次の通常攻撃を強化！（×${ratio.toFixed(2)}）`);
      b.message=`${p.role}の支援が成功！${receiver.name}の次の攻撃が強化された。`;
    }else {b.logs.unshift("支援は届かなかった。");b.message=`${p.role}の支援は失敗した。`;}
  }else{
    p.skillCount++;b.stats.skills++;game.skillReady=false;game.teamAttackStreak=0;
    if(p.role==="勇者"||p.role==="弓使い"){
      if(score>0){const before=b.enemy.currentHp,damage=calculatePlayerSkillDamage(p,score);b.partyAttackDebuff=0;b.enemyShake=true;dealDamage(damage,p);const totalDamage=before-b.enemy.currentHp;p.damage+=totalDamage;b.stats.damage+=totalDamage;b.logs.unshift(`${totalDamage}ダメージ与えた！`);b.message=`${p.role}のスキルが成功！${p.name}に${totalDamage}ダメージ`;}
      else {b.logs.unshift("力は届かなかった。");b.message=`${p.role}のスキルは失敗した。`;}
    }else if(p.role==="魔法使い"){
      const weaponBoost=p.weapon==="W08"?.3:p.weapon==="W29"?1:0;
      const buff=score>0?score/3*(1+weaponBoost*config.gearEffectMultiplier):0;
      if(score>0)b.magicBuff={value:buff,turns:config.mageBuffTurns};
      b.logs.unshift(score>0?`${config.mageBuffTurns}ターンの間、味方全体の攻撃力が＋${buff.toFixed(1)}される！`:"魔法の力は届かなかった。");
      b.message=score>0?`${p.role}のスキルが成功！味方全体の攻撃力が上がった。`:`${p.role}のスキルは失敗した。`;
    }else{
      const heal=score>0?Math.floor(score*(p.weapon==="W30"?1.5:config.sageHealMultiplier))+(p.weapon==="W09"?5:0):0;
      healParty(heal);b.logs.unshift(`体力が${heal}回復した！`);
      b.message=score>0?`${p.role}のスキルが成功！味方のHPが${heal}回復した。`:`${p.role}のスキルは失敗した。`;
    }
  }
  if(b.silenced)b.silenced=false;
  if(b.noSupport)b.noSupport=false;
  if(b.enemy.currentHp<=0){winBattle();return;}
  if(game.hp<=0){endGame(false);return;}
  showBattleMessage(b,b.message,()=>openDefense());
}

function attackBonuses(player,mode) {
  const weapon=player.weapon||"",charms=game.charms;
  let multiplier=0,fixed=0,crit=charms.reduce((n,id)=>n+({C10:1,C11:2,C27:4}[id]||0),0),support=0;
  const normal=mode==="normal",attackSkill=mode==="archer"||mode==="hero";
  if(["W02","W12","W22"].includes(weapon))multiplier+=({W02:.2,W12:.5,W22:.8}[weapon]);
  if(weapon==="W07")crit+=2;if(weapon==="W18")crit+=4;if(weapon==="W28")crit+=6;
  if(normal){if(["W01","W06","W11","W21"].includes(weapon))fixed+=({W01:2,W06:3,W11:4,W21:6}[weapon]);if(weapon==="W05"&&game.teamAttackStreak>=2)fixed+=3;if(weapon==="W03"&&player._lastScore<=3)fixed+=3;if(weapon==="W13"&&player._lastScore<=4)fixed+=6;if(weapon==="W23"&&player._lastScore<6)fixed+=5;if(weapon==="W16"&&!player.firstWeaponAttack)fixed+=7;if(weapon==="W15"&&player.counterReady){fixed+=5;player.counterReady=false;} }
  if(!normal&&attackSkill){if(weapon==="W17")multiplier+=.5;if(weapon==="W27")multiplier+=1;}
  if(weapon==="W08"&&player.role==="魔法使い")fixed*=1.3;if(weapon==="W29"&&player.role==="魔法使い")fixed*=2;
  if(normal){if(charms.includes("C01"))fixed+=1;if(charms.includes("C21"))fixed+=3;if(charms.includes("C08")&&player._lastScore<=3)fixed+=1;if(charms.includes("C18")&&player._lastScore<=4)fixed+=3;if(charms.includes("C28")&&game.hp<=game.maxHp*.3)multiplier+=.3;}
  if(mode==="archer")crit+=10;
  const magicBuffFixed=game.battle.magicBuff?.turns>0?game.battle.magicBuff.value:0;
  const weak=game.battle.enemy.weakness===player.role&&!game.battle.weaknessDisabled;
  let weakness=weak?config.weaknessMultiplier:1;
  if(weak&&weapon==="W25")weakness=3;
  if(game.battle.enemy.weakness===player.role&&game.battle.enemy.id==="gargoyle"){} 
  support=normal?player.bonusAttack:0;
  return{multiplier:multiplier*config.gearEffectMultiplier,fixed:fixed*config.gearEffectMultiplier+magicBuffFixed,crit,weakness,support};
}
function calculateAttack(player,score,mode) {
  if(score<=0)return 0;
  player._lastScore=score;
  const b=game.battle,bonuses=attackBonuses(player,mode),debuff=b.partyAttackDebuff||0;
  const effectiveScore=mode==="normal"&&player.weapon==="W23"&&score<6?6:score;
  let critMultiplier=Math.random()<bonuses.crit/100?2:1;
  if(player.bonusAttack){player.bonusAttack=0;}
  const supportFixed=(player.supportFlat||0)*config.gearEffectMultiplier;
  const result=Math.floor(effectiveScore*(1+bonuses.multiplier+debuff+bonuses.support)*bonuses.weakness*critMultiplier+bonuses.fixed+supportFixed);
  player.supportDamage+=supportFixed;player.supportFlat=0;
  return result;
}
function calculatePlayerSkillDamage(player,score) {
  if(score<=0)return 0;
  const b=game.battle,mode=player.role==="弓使い"?"archer":"hero",bonuses=attackBonuses(player,mode);
  const modifier=bonuses.multiplier+(b.partyAttackDebuff||0);
  if(player.role==="勇者")return Math.floor(score*3*(1+modifier)*bonuses.weakness+bonuses.fixed);
  let criticalHits=0;
  for(let attack=0;attack<score;attack++)if(Math.random()<bonuses.crit/100)criticalHits++;
  return Math.floor(2*(score+4*criticalHits)*(1+modifier)*bonuses.weakness+bonuses.fixed);
}
function dealDamage(amount,player) {
  const b=game.battle,guard=b.enemy.id==="gargoyle"&&b.enemyHardened?0.5:0;
  const final=Math.max(0,Math.floor(amount*(1-guard)));
  const before=b.enemy.currentHp;
  b.enemy.currentHp=Math.max(0,b.enemy.currentHp-final);
  if(b.enemyHardened)b.enemyHardened=false;
  const applied=Math.min(before,final);
  if(player){b.logs.unshift(`${applied} ダメージ`);if(applied>0)playSound("slash");}
  return applied;
}
function healParty(amount){game.hp=Math.min(game.maxHp,game.hp+Math.max(0,amount));}
function openDefense() {
  const b=game.battle,eligible=game.party.filter(p=>p.id!==b.turnActor&&p.actions<config.actionLimit);
  const pool=eligible.length?eligible:game.party.filter(p=>p.actions<config.actionLimit);
  if(!pool.length){game.party.forEach(p=>p.actions=0);pool.push(...game.party);}
  b.defenderCandidates=pool.map(p=>p.id);
  b.defender=b.defenderCandidates[0];
  b.phase="defense";b.stats.turns++;
  b.message=`${game.party[b.turnActor].name}の攻撃！`;
  render();
}
function submitDefense(success) {
  const b=game.battle;if(!b||b.phase!=="defense")return;
  const defender=game.party[b.defender];
  if(!success&&defender.weapon==="W24"&&!defender.retryUsed&&confirm("不屈の剣を使い、防御をもう一度やり直しますか？")){
    defender.retryUsed=true;render();return;
  }
  defender.actions++;defender.defenseCount++;b.stats.defenses++;
  let defenseResultMessage;
  if(success){defender.defenseSuccess++;b.stats.defenseSuccess++;b.logs.unshift("攻撃を防いだ！");defenseResultMessage=`${defender.role}が攻撃を防いだ！`;playSound("block");if(defender.weapon==="W15")defender.counterReady=true;}
  else{
    let B=b.enemyAttackBonus,G=b.enemyAttackFixed,M=b.damageReduction,F=0;
    if(defender.weapon==="W04")F+=2;if(defender.weapon==="W14")F+=5;
    if(game.charms.includes("C02"))F+=1;if(game.charms.includes("C12"))F+=2;if(game.charms.includes("C22"))F+=4;
    F*=config.gearEffectMultiplier;
    let damage=Math.max(0,Math.floor((b.enemy.atk*Math.max(0,1+B)+G)*Math.max(0,1-M)-F));
    if(game.charms.includes("C29")&&!b.usedCharmGuard){b.usedCharmGuard=true;damage=0;}
    const before=game.hp;game.hp=Math.max(0,game.hp-damage);b.stats.taken+=before-game.hp;
    if(before>game.hp)playSound("hit");
    b.logs.unshift(`${before-game.hp} のダメージ！`);defenseResultMessage=`${defender.name}は${before-game.hp}ダメージを受けた…`;
  }
  b.enemyAttackBonus=0;b.enemyAttackFixed=0;b.damageReduction=0;b.defenseBonus=0;
  if(b.magicBuff?.turns>0){b.magicBuff.turns--;if(!b.magicBuff.turns)b.magicBuff=null;}
  if(b.weaknessDisabled>0)b.weaknessDisabled--;
  if(game.hp<=0){
    if(game.charms.includes("C24")&&!game.phoenixUsed){game.hp=Math.min(game.maxHp,20);game.phoenixUsed=true;b.logs.unshift("不死鳥の羽が発動！HPが20回復した。");}
    else {endGame(false);return;}
  }
  if(game.party.every(p=>p.actions>=config.actionLimit))game.party.forEach(p=>p.actions=0);
  b.turn++;
  b.actor=game.party.findIndex(p=>p.actions<config.actionLimit);
  if(b.actor<0){game.party.forEach(p=>p.actions=0);b.actor=0;}
  b.preActionTime=performance.now();
  if(b.enemy.currentHp<=0){winBattle();return;}
  b.enemySkillCountdown--;
  if(b.enemySkillCountdown===0) {
    const skill=b.pendingSkill||b.enemy.skills[Math.floor(Math.random()*b.enemy.skills.length)],nextActor=game.party[b.actor];
    b.enemySkillName=skill.id;applyEnemySkill(skill);
    if(skill.id==="steal")addCoins(-10);
    b.enemySkillName=null;
    const skillMessage=`${nextActor.name}のスキル「${skill.name}」！${skill.text}`;
    showBattleMessage(b,defenseResultMessage,()=>showBattleMessage(b,skillMessage,()=>{
      b.enemySkillCountdown=2;b.pendingSkill=b.enemy.skills[Math.floor(Math.random()*b.enemy.skills.length)];
      prepareDefenseChallenge(b);enterPlayerPhase(b);
    }));
    return;
  }
  prepareDefenseChallenge(b);
  showBattleMessage(b,defenseResultMessage,()=>enterPlayerPhase(b));
}
function applyEnemySkill(skill) {
  const b=game.battle;if(!skill)return;
  b.stats.enemySkills++;b.logs.unshift(`${b.enemy.name}のスキル「${skill.name}」→${skill.text}`);
  if(skill.id==="power"||skill.id==="fury"||skill.id==="ambush")b.enemyAttackBonus=skill.id==="power"?.5:skill.id==="fury"?1:.75;
  if(skill.id==="weaken")b.partyAttackDebuff=-.3;
  if(skill.id==="heal"||skill.id==="regenerate")b.enemy.currentHp=Math.min(config.enemy[b.enemy.id].hp,b.enemy.currentHp+(skill.id==="heal"?5:15));
  if(skill.id==="seal")b.silenced=true;
  if(skill.id==="harden")b.defenseBonus=1;
  if(skill.id==="guard")b.enemyHardened=true;
  if(skill.id==="silence")b.noSupport=true;
  if(skill.id==="noWeakness")b.weaknessDisabled=2;
  if(skill.id==="charge")b.enemyAttackBonus+=.25;
  if(skill.id==="tool")b.forcedTool=Object.keys(TECHNIQUES)[Math.floor(Math.random()*Object.keys(TECHNIQUES).length)];
}
function winBattle() {
  const b=game.battle,enemy=b.enemy,elapsed=Date.now()-b.startedAt;
  if(b.messageTimer)clearTimeout(b.messageTimer);
  playSound("victory");
  game.battleTime+=elapsed;
  const coin=Math.floor((enemy.coin+game.charms.reduce((n,id)=>n+(id==="C05"?2:id==="C15"?5:0),0))*config.battleCoinMultiplier*(game.charms.includes("C25")?1.5:1));
  addCoins(coin);
  if(game.charms.includes("C06"))healParty(2);if(game.charms.includes("C16"))healParty(5);if(game.charms.includes("C26"))healParty(10);
  let reward=null;
  if(enemy.drop>0&&Math.random()<0.5){reward=randomEquipmentByTierRoll(enemy.chances);giveItem(reward);}
  const record={enemy:enemy.name,level:enemy.level,turns:b.stats.turns,duration:elapsed,damage:b.stats.damage,taken:b.stats.taken,attackSuccessRate:b.stats.attacks?b.stats.attackSuccess/b.stats.attacks:0,defenseSuccessRate:b.stats.defenses?b.stats.defenseSuccess/b.stats.defenses:0,supports:b.stats.supports,skills:b.stats.skills,skillRecoveries:b.stats.skillRecoveries,enemySkills:b.stats.enemySkills,coin};
  game.battles.push(record);game.areaFights[game.area]=true;game.combatReward={coin,reward,isBoss:b.isBoss};
  if(b.isBoss){game.cleared.push(game.area);if(game.area===2){game.battle=null;endGame(true);return;}game.area++;game.currentNode=0;game.visited.push(nodeKey(game.area,0));game.nodesPassed.push({area:game.area+1,node:"N00",type:"スタート",at:Date.now()});}
  game.battle=null;screen="event";game.event={title:`${enemy.name}に勝利！`,text:`戦闘に勝利した。${coin}コインを獲得。`,reward:`◈ +${coin}`,itemReward:reward,battleResult:true};render();
}
function endGame(won) {
  if(game.battle){game.battleTime+=Date.now()-game.battle.startedAt;game.battles.push({enemy:game.battle.enemy.name,level:game.battle.enemy.level,turns:game.battle.stats.turns,duration:Date.now()-game.battle.startedAt,damage:game.battle.stats.damage,taken:game.battle.stats.taken,attackSuccessRate:game.battle.stats.attacks?game.battle.stats.attackSuccess/game.battle.stats.attacks:0,defenseSuccessRate:game.battle.stats.defenses?game.battle.stats.defenseSuccess/game.battle.stats.defenses:0,supports:game.battle.stats.supports,skills:game.battle.stats.skills,skillRecoveries:game.battle.stats.skillRecoveries,enemySkills:game.battle.stats.enemySkills,coin:0});game.battle=null;}
  game.completion={won,endedAt:Date.now(),playTime:Date.now()-game.startedAt,hp:game.hp};
  const history=JSON.parse(localStorage.getItem("jugglers-trial-history-v1")||"[]");history.push(resultData());localStorage.setItem("jugglers-trial-history-v1",JSON.stringify(history.slice(-20)));
  screen="results";render();
}

function randomEquipment(high) {
  const items=WEAPONS.concat(CHARMS).filter(item=>high?item.tier!=="弱":item.tier==="弱"||item.tier==="中");
  return clone(items[Math.floor(Math.random()*items.length)]);
}
function randomEquipmentByTierRoll(chances) {
  const tierRoll=Math.random(),tier=tierRoll<chances[0]?"弱":tierRoll<chances[0]+chances[1]?"中":"強";
  const items=WEAPONS.concat(CHARMS).filter(i=>i.tier===tier);return clone(items[Math.floor(Math.random()*items.length)]);
}
function giveItem(item) {
  if(!item)return;
  game.earnedItems.push(item.name);
  if(item.type==="charm"||item.id?.startsWith("C")){game.charms.push(item.id);game.inventory.push(item.id);if(["C03","C13","C23"].includes(item.id)){const add=({C03:5,C13:10,C23:20}[item.id]);game.maxHp+=add;game.hp=Math.min(game.maxHp,game.hp+add);}}
  else game.inventory.push(item.id);
}
function itemById(id){return WEAPONS.concat(CHARMS).find(i=>i.id===id)||null;}
function charmValue(id,value){return game.charms.includes(id)?value:0;}
function addCoins(amount){game.coins=Math.max(0,game.coins+amount);if(amount>0)game.coinsEarned+=amount;}
function equipItem(id,playerId) {
  const item=itemById(id);if(!item||item.type!=="weapon"||!game.inventory.includes(id))return;
  const player=game.party[playerId];if(item.job!=="なし"&&item.job!==player.role)return;
  game.equipment[playerId]=id;player.weapon=id;render();
}
function toggleCharm(id) {
  if(game.charms.includes(id)){game.charms=game.charms.filter(x=>x!==id);game.inventory=game.inventory.filter(x=>x!==id);}
  else if(game.inventory.includes(id))game.charms.push(id);
  render();
}

function scoreButtons(score,action) {
  return `<div class="score-selector" role="group" aria-label="評価点 0〜10">${Array.from({length:11},(_,value)=>`<button type="button" class="score-button ${value===score?"selected":""}" data-action="${action}" data-score="${value}" aria-pressed="${value===score}">${value}</button>`).join("")}</div>`;
}
function renderBattle() {
  const b=game.battle,e=b.enemy,actor=game.party[b.actor],chargedDiamonds=game.skillReady?3:Math.min(3,game.teamAttackStreak);
  const enemyShake=b.enemyShake;b.enemyShake=false;
  const actionRows=game.party.map((p,i)=>{
    const selectable=(b.phase==="player"&&p.actions<config.actionLimit)||(b.phase==="defense"&&b.defenderCandidates.includes(i));
    return `<button class="battle-player-card ${i===b.actor?"selected":""} ${i===b.defender&&b.phase==="defense"?"defending":""} ${p.actions>=config.actionLimit?"spent":""}" data-action="select-player" data-player="${i}" aria-label="${esc(p.role)} ${esc(p.name)}" ${selectable?"":"disabled"}><span class="battle-player-role">${esc(p.role)}</span><span class="action-pips" aria-label="行動回数">${Array.from({length:config.actionLimit},(_,actionIndex)=>`<i class="${actionIndex>=p.actions?"ready":"used"}"></i>`).join("")}</span><span class="battle-player-name">${esc(p.name)}</span><span class="battle-player-icons"><span class="battle-state-icon attack-icon" title="攻撃">⚔</span><span class="battle-state-icon defense-icon" title="防御">⬟</span>${game.skillReady&&!b.silenced?`<span class="battle-state-icon skill-icon" title="スキル使用可能">✦</span>`:""}</span></button>`;
  }).join("");
  const skillStatus=b.enemySkillCountdown===0?"不穏な気配がする…":`残り${b.enemySkillCountdown}`;
  const battleMessage=b.message||`${e.name}が現れた！`;
  const actionPicker=b.phase==="player"?`<div class="battle-command-grid"><button class="action-choice" data-action="select-action" data-kind="attack"><b>攻撃</b></button><button class="action-choice" data-action="select-action" data-kind="support" ${b.noSupport?"disabled":""}><b>支援</b></button><button class="action-choice skill-choice" data-action="select-action" data-kind="skill" ${!game.skillReady||b.silenced?"disabled":""}><b>スキル</b><span class="skill-charge-diamonds" aria-label="攻撃連続成功 ${game.teamAttackStreak}/${skillChargeRequired()}"><i class="${chargedDiamonds>0?"charged":"empty"}"></i><i class="${chargedDiamonds>1?"charged":"empty"}"></i><i class="${chargedDiamonds>2?"charged":"empty"}"></i></span><small class="skill-charge-label">${game.skillReady?"使用可能":`${game.teamAttackStreak}/${skillChargeRequired()} 成功`}</small></button></div>`:"";
  const judgePanel=b.phase==="judge"?`<div class="judge-panel"><div class="judge-head"><div><span class="eyebrow">JUDGE INPUT</span><h3>${actor.role}の${b.action==="attack"?"攻撃":b.action==="support"?"支援":"スキル"}結果</h3></div><button class="text-button" data-action="cancel-action">戻る</button></div>${b.action==="support"?`<label class="field-label">支援対象<select id="support-target">${game.party.map((p,i)=>`<option value="${i}" ${i===b.target?"selected":""} ${i===b.actor?"disabled":""}>${p.role} · ${p.name}</option>`).join("")}</select></label>`:""}<span class="score-current">評価点 <b>${b.judgmentScore}</b></span>${scoreButtons(b.judgmentScore,"select-score")}<button class="primary-button compact" data-action="submit-judgment">結果を確定 <span>→</span></button></div>`:"";
  const defensePanel=b.phase==="defense"?`<div class="judge-panel defense-panel"><div class="judge-head"><div><span class="eyebrow">DEFENSE · TURN ${b.turn}</span><h3>敵の攻撃を防御</h3></div><span class="danger-tag">ATK ${e.atk}</span></div><div class="challenge-card"><span class="challenge-tool">${esc(b.challenge.tool)}</span><b>${esc(b.challenge.technique)}</b><small>${esc(b.challenge.condition)}</small></div><p class="defender-prompt">防御担当：<b>${esc(game.party[b.defender].role)} · ${esc(game.party[b.defender].name)}</b></p><div class="defense-result-buttons"><button class="primary-button compact" data-action="submit-defense" data-defense-success="true">○ 防御成功</button><button class="outline-button" data-action="submit-defense" data-defense-success="false">× 防御失敗</button></div></div>`:"";
  app.innerHTML=`<main class="app-shell battle-shell">${topBar("戦闘",`AREA ${game.area+1} · ${b.isBoss?"BOSS BATTLE":"ENCOUNTER"}`)}<section class="battle-stage" style="--battle-bg:url('${ASSET+AREAS[game.area].image}')"><div class="battle-stage-inner"><section class="battle-intent-panel"><span class="battle-round-label">ROUND ${String(b.turn).padStart(2,"0")} · ${b.isBoss?"BOSS BATTLE":"ENCOUNTER"}</span><h1>${esc(battleMessage)}</h1></section><section class="battle-field"><div class="battle-enemy-layout"><div class="battle-enemy-display"><div class="enemy-hp battle-enemy-hp"><div><span>敵 HP</span><b>${e.currentHp} / ${config.enemy[e.id].hp}</b></div><i><em style="width:${clamp(e.currentHp/config.enemy[e.id].hp*100,0,100)}%"></em></i></div><img class="enemy-portrait ${enemyShake?"enemy-shake":""}" src="${ASSET+e.image}" alt="${esc(e.name)}"></div><div class="enemy-copy battle-enemy-status">${b.isBoss?`<div class="enemy-rank">BOSS</div>`:""}<h2>${esc(e.name)}</h2><div class="enemy-facts"><span>ATK: <b>${e.atk}</b></span><span>弱点: <b>${esc(e.weakness)}</b></span><span>スキル: <b>${skillStatus}</b></span></div></div></div><div class="party-hp battle-party-hp"><span>味方 HP</span><b>${game.hp} <small>/ ${game.maxHp}</small></b><i><em style="width:${clamp(game.hp/game.maxHp*100,0,100)}%"></em></i></div></section><section class="battle-party-grid" aria-label="味方パーティー">${actionRows}</section><p class="action-limit-note battle-action-limit">各キャラクター ${config.actionLimit} 回行動後、全員の行動回数をリセット</p>${actionPicker}${judgePanel}${defensePanel}<div class="battle-tools"><button class="outline-button" data-action="open-correction" ${game.lastJudgment?"":"disabled"}>直前の審査結果を訂正</button></div></div></section>${correctionOpen?correctionPanel():""}${debugOpen?debugPanel():""}</main>`;
  app.querySelector(".battle-shell").dataset.area=String(game.area);
}

function correctionPanel(){return `<div class="modal-backdrop"><section class="modal-card"><button class="modal-x" data-action="open-correction">×</button><p class="eyebrow">CORRECT INPUT</p><h2>審査結果を訂正</h2><p>直前の判定前に戻して、評価点を反映し直します。</p><span class="score-current">評価点 <b>${correctionScore}</b></span>${scoreButtons(correctionScore,"select-correction-score")}<button class="primary-button compact" data-action="apply-correction">訂正を適用</button></section></div>`;}
function applyCorrection(){
  const last=game.lastJudgment;if(!last)return;
  const score=clamp(Number(correctionScore)||0,0,10),snapshot=clone(last.snapshot);
  Object.keys(game).forEach(key=>delete game[key]);Object.assign(game,snapshot);
  game.battle.actor=last.actor;game.battle.action=last.action;game.battle.phase="judge";game.lastJudgment=null;correctionOpen=false;
  game.lastJudgment={snapshot:clone(game),actor:last.actor,action:last.action,score,createdAt:Date.now()};
  resolveJudgedAction(score);
}

function renderEquipment() {
  const weapons=game.inventory.map(itemById).filter(i=>i?.type==="weapon"),charms=game.inventory.map(itemById).filter(i=>i?.type==="charm");
  app.innerHTML=`<main class="app-shell">${topBar("装備品管理","INVENTORY · PARTY LOADOUT")}<section class="page-intro"><p class="eyebrow">GEAR MANAGEMENT</p><h1>装備を整える</h1><p>武器はキャラクターごとに1つ、お守りは所持しているだけでパーティー全体に効果があります。</p></section><section class="equipment-layout"><div class="equipment-party">${game.party.map((p,i)=>{const equipped=game.equipment[p.id]?itemById(game.equipment[p.id]):null;const eligible=weapons.filter(w=>w.job==="なし"||w.job===p.role);return `<article class="gear-card"><div class="gear-person"><span class="job-symbol">${["♜","➶","✧","◉"][i]}</span><div><small>PLAYER ${i+1}</small><h2>${p.role}</h2></div></div><div class="equipped-slot"><span>装備中の武器</span>${equipped?`<b>${equipped.name}</b><small>${equipped.effect}</small><button class="text-button" data-action="unequip" data-player="${p.id}">外す</button>`:`<b class="muted">未装備</b>`}</div><div class="gear-list">${eligible.length?eligible.map(w=>`<div class="gear-row"><div><b>${w.name}</b><small>${w.effect}</small></div><button class="small-button" data-action="equip" data-id="${w.id}" data-player="${p.id}">${equipped?.id===w.id?"装備中":"装備"}</button></div>`).join(""):`<p class="empty-note">装備できる武器がありません</p>`}</div></article>`;}).join("")}</div><aside class="charm-panel"><div class="section-label"><span>AMULETS</span><small>所持 ${charms.length} 個</small></div>${charms.length?charms.map(c=>`<div class="charm-row"><span>✧</span><div><b>${c.name}</b><small>${c.effect}</small></div><strong class="small-button active">所持中 · 常時発動</strong></div>`).join(""):`<div class="empty-box">お守りはまだ持っていません。<br>宝箱や戦闘報酬で入手できます。</div>`}<div class="inventory-count"><span>コイン</span><b>◈ ${game.coins}</b></div></aside></section><button class="outline-button" data-action="map">マップへ戻る</button></main>`;
}

function renderShop() {
  const shop=game.shop;if(!shop){screen="map";render();return;}
  app.innerHTML=`<main class="app-shell">${topBar("旅のショップ","MERCHANT · 3 ITEMS")}<section class="page-intro"><p class="eyebrow">CHOOSE ONE ITEM</p><h1>旅支度を整えよう</h1><p>3つの商品から最大1つ購入できます。購入せずに退出することもできます。</p></section><div class="shop-wallet">所持コイン <b>◈ ${game.coins}</b></div>${shop.purchase?`<section class="shop-purchase-notice"><b>「${esc(shop.purchase.name)}」を入手しました</b><span>${esc(shop.purchase.effect)}</span></section>`:""}<section class="shop-grid">${shop.offers.map((item,i)=>`<article class="shop-item"><div class="item-symbol">${item.type==="weapon"?"⚔":"✧"}</div><span class="tier tier-${item.tier}">${item.tier}級 · ${item.type==="weapon"?"武器":"お守り"}</span><h2>${item.name}</h2><p>${item.effect}</p><div class="shop-item-foot"><b>◈ ${item.price}</b><button class="small-button" data-action="buy-item" data-index="${i}" ${shop.bought||game.coins<item.price?"disabled":""}>${shop.bought?"購入済":game.coins<item.price?"コイン不足":"購入する"}</button></div></article>`).join("")}</section><div class="page-actions"><button class="outline-button" data-action="leave-shop">何も買わずに退出</button><button class="outline-button" data-action="equipment">装備品管理</button></div></main>`;
}

function renderEvent() {
  const event=game.event||{title:"イベント",text:"イベントを終えて先へ進もう。"};
  const itemReward=event.itemReward||(typeof event.reward==="object"?event.reward:null);
  app.innerHTML=`<main class="app-shell">${topBar(event.battleResult?"戦闘結果":"イベント",`AREA ${game.area+1} · NODE N${String(game.currentNode).padStart(2,"0")}`)}<section class="event-stage"><div class="event-card"><div class="event-icon">${event.battleResult?"⚔":itemReward?.type==="weapon"?"⚔":"✦"}</div><p class="eyebrow">${event.battleResult?"VICTORY":"FIELD EVENT"}</p><h1>${esc(event.title)}</h1><p>${esc(event.text)}</p>${itemReward?`<div class="event-item-reward"><b>${esc(itemReward.name)}</b><span>${esc(itemReward.effect)}</span></div>`:event.reward?`<div class="event-reward">${esc(event.reward)}</div>`:""}${event.title==="旅人との交換"&&game.eventChoice!=="trade"?`<div class="event-options"><button class="outline-button" data-action="choose-trade" ${game.coins<10?"disabled":""}>10コインで薬草と交換</button><button class="text-button" data-action="continue-event">交換せず進む</button></div>`:""}${event.title==="旅人との交換"&&game.eventChoice==="trade"?`<div class="event-reward">交換するとHPが12回復します</div><button class="primary-button" data-action="continue-event">交換する <span>→</span></button>`:event.title==="旅人との交換"?"":`<button class="primary-button" data-action="continue-event">${event.battleResult&&game.combatReward?.isBoss&&game.area<3?"次のエリアへ":"マップへ戻る"} <span>→</span></button>`}</div><div class="event-art"><img src="${ASSET}${event.battleResult?game.combatReward?.reward?.image||"草原.png":AREAS[game.area].image}" alt=""></div></section></main>`;
}

function renderTrial() {
  const t=game.trial;
  app.innerHTML=`<main class="app-shell">${topBar("現実世界の試練","JUGGLING CHALLENGE")}<section class="trial-screen"><div class="trial-card"><div class="trial-level">AREA ${game.area+1} · LEVEL ${t.level}</div><p class="eyebrow">YOUR CHALLENGE</p><h1>${esc(t.technique)}</h1><div class="trial-meta"><span>使用道具</span><b>${esc(t.tool)}</b><span>達成条件</span><b>${esc(t.condition)}</b></div><p>現実世界で指定された技に挑戦してください。審査員は結果を○か×で入力します。</p><div class="trial-result-buttons"><button class="primary-button" data-action="finish-trial" data-trial-success="true">○ 成功</button><button class="outline-button" data-action="finish-trial" data-trial-success="false">× 失敗</button></div><small>達成報酬：${config.trialReward} コイン${game.charms.includes("C19")?" + 羅針盤ボーナス":""}</small></div><div class="trial-decoration">✧</div></section></main>`;
}

function resultData() {
  const elapsed=game.completion?.playTime||Date.now()-game.startedAt,allBattle=game.battleTime;
  return {version:1,cleared:!!game.completion?.won,playTimeMs:elapsed,battleTimeMs:allBattle,nonBattleTimeMs:Math.max(0,elapsed-allBattle),nodes:game.nodesPassed,battleCount:game.battles.length,battles:game.battles,players:game.party.map(p=>({name:p.name,role:p.role,attacks:p.attackCount,defenses:p.defenseCount,supports:p.supportCount,skills:p.skillCount,averageScore:p.attackCount?p.scoreSum/p.attackCount:0,attackSuccessRate:p.attackCount?p.attackSuccess/p.attackCount:0,defenseSuccessRate:p.defenseCount?p.defenseSuccess/p.defenseCount:0,damage:p.damage,supportBonusDamage:p.supportDamage,weapon:p.weapon?itemById(p.weapon).name:"なし",averageWaitMs:p.attackCount+p.defenseCount+p.supportCount+p.skillCount?p.waitTotal/(p.attackCount+p.defenseCount+p.supportCount+p.skillCount):0})),items:game.earnedItems,coinsEarned:game.coinsEarned,coinsSpent:game.coinsSpent,clearedAt:game.completion?.endedAt||null,remainingHp:game.hp,maxHp:game.maxHp};}
function renderResults() {
  const data=resultData(),players=data.players;
  app.innerHTML=`<main class="app-shell">${topBar(game.completion?.won?"ゲームクリア":"ゲームオーバー","PLAY RESULT · VERIFICATION DATA")}<section class="result-hero ${game.completion?.won?"cleared":""}"><div><p class="eyebrow">${game.completion?.won?"QUEST COMPLETE":"QUEST ENDED"}</p><h1>${game.completion?.won?"試練を乗り越えた。":"冒険はここで終わった。"}</h1><p>${game.completion?.won?"ドラゴンを倒し、ジャグラーたちは伝説となった。":"記録を確認し、設定を調整して再挑戦しよう。"}</p></div><div class="result-stamp">${game.completion?.won?"CLEAR":"END"}</div></section><section class="result-stats"><div><small>総プレイ時間</small><b>${formatTime(data.playTimeMs)}</b></div><div><small>戦闘時間</small><b>${formatTime(data.battleTimeMs)}</b></div><div><small>戦闘回数</small><b>${data.battleCount}</b></div><div><small>終了時HP</small><b>${data.remainingHp} / ${data.maxHp}</b></div><div><small>獲得コイン</small><b>◈ ${data.coinsEarned}</b></div><div><small>消費コイン</small><b>◈ ${data.coinsSpent}</b></div></section><section class="results-section"><div class="section-label"><span>PLAYER DATA</span><small>プレイヤー別検証値</small></div><div class="table-wrap"><table><thead><tr><th>役職</th><th>攻撃</th><th>防御</th><th>支援</th><th>スキル</th><th>平均評価</th><th>攻撃成功率</th><th>防御成功率</th><th>与ダメージ</th><th>武器</th><th>行動待ち</th></tr></thead><tbody>${players.map(p=>`<tr><td>${p.role}</td><td>${p.attacks}</td><td>${p.defenses}</td><td>${p.supports}</td><td>${p.skills}</td><td>${p.averageScore.toFixed(1)}</td><td>${(p.attackSuccessRate*100).toFixed(0)}%</td><td>${(p.defenseSuccessRate*100).toFixed(0)}%</td><td>${p.damage}</td><td>${esc(p.weapon)}</td><td>${(p.averageWaitMs/1000).toFixed(1)}s</td></tr>`).join("")}</tbody></table></div></section><section class="results-section"><div class="section-label"><span>BATTLE LOG</span><small>戦闘ごとの結果</small></div><div class="table-wrap"><table><thead><tr><th>敵</th><th>Lv</th><th>時間</th><th>ターン</th><th>与ダメージ</th><th>被ダメージ</th><th>攻撃成功率</th><th>防御成功率</th><th>支援</th><th>スキル</th><th>敵スキル</th></tr></thead><tbody>${game.battles.map(b=>`<tr><td>${b.enemy}</td><td>${b.level||"—"}</td><td>${formatTime(b.duration)}</td><td>${b.turns}</td><td>${b.damage}</td><td>${b.taken}</td><td>${(b.attackSuccessRate*100).toFixed(0)}%</td><td>${(b.defenseSuccessRate*100).toFixed(0)}%</td><td>${b.supports}</td><td>${b.skills} / 回復 ${b.skillRecoveries}</td><td>${b.enemySkills}</td></tr>`).join("")||`<tr><td colspan="11">戦闘記録はありません。</td></tr>`}</tbody></table></div></section><section class="results-bottom"><div><h3>通過マス</h3><p>${game.nodesPassed.map(n=>`エリア${n.area} ${n.node} ${n.type}`).join("　・　")||"—"}</p></div><div><h3>獲得装備</h3><p>${game.earnedItems.map(esc).join("　・　")||"—"}</p></div></section><div class="page-actions"><button class="primary-button compact" data-action="download-json">JSONを書き出す</button><button class="outline-button" data-action="download-csv">CSVを書き出す</button><button class="outline-button" data-action="new-game">もう一度遊ぶ</button></div></main>`;
}
function downloadResults(format) {
  const data=resultData();let content,type,name;
  if(format==="csv"){const rows=[["役職","攻撃回数","防御回数","支援回数","スキル使用回数","平均評価点","攻撃成功率","防御成功率","与ダメージ","装備武器","平均待ち時間(ms)"],...data.players.map(p=>[p.role,p.attacks,p.defenses,p.supports,p.skills,p.averageScore.toFixed(2),p.attackSuccessRate,p.defenseSuccessRate,p.damage,p.weapon,Math.round(p.averageWaitMs)])];content="\uFEFF"+rows.map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\r\n");type="text/csv;charset=utf-8";name="jugglers-trial-result.csv";}
  else{content=JSON.stringify(data,null,2);type="application/json";name="jugglers-trial-result.json";}
  const url=URL.createObjectURL(new Blob([content],{type})),link=document.createElement("a");link.href=url;link.download=name;link.click();URL.revokeObjectURL(url);
}

function renderSettings() {
  const setting=(key,label,step="1")=>`<label>${label}<input type="number" data-setting="${key}" step="${step}" value="${config[key]}"></label>`;
  app.innerHTML=`<main class="app-shell">${topBar("テスト用設定","BALANCE · PLAYTEST PARAMETERS")}<section class="page-intro"><p class="eyebrow">CONFIGURATION</p><h1>ゲームバランスを調整する</h1><p>変更はブラウザーに保存され、新しい冒険から適用されます。敵ごとのHP・ATKも個別に編集できます。</p></section><section class="settings-grid"><article class="settings-card"><div class="section-label"><span>CORE PARAMETERS</span><small>戦闘 / 報酬 / 試練</small></div><div class="settings-fields">${setting("partyMaxHp","パーティー初期HP")}${setting("weaknessMultiplier","弱点倍率","0.1")}${setting("supportMin","支援倍率（評価1）","0.05")}${setting("supportMax","支援倍率（評価10）","0.05")}${setting("actionLimit","各プレイヤー行動上限")}${setting("mageBuffTurns","魔法使いバフ持続ターン")}${setting("sageHealMultiplier","賢者スキル回復倍率","0.1")}${setting("gearEffectMultiplier","武器・お守り効果倍率","0.1")}${setting("trialReward","試練報酬コイン")}${setting("healAmount","回復マス回復量")}${setting("chestCoinMin","宝箱コイン下限")}${setting("chestCoinMax","宝箱コイン上限")}${setting("battleCoinMultiplier","戦闘報酬コイン倍率","0.1")}${setting("shopPriceMultiplier","ショップ価格倍率","0.1")}${setting("eventCoinChance","イベント：コイン確率","0.05")}${setting("eventHealChance","イベント：回復確率","0.05")}${setting("eventRiskChance","イベント：リスク確率","0.05")}</div></article><article class="settings-card"><div class="section-label"><span>ENEMY PARAMETERS</span><small>Excel設定値を初期値として使用</small></div><div class="enemy-setting-list">${BASE_ENEMIES.map(e=>`<div class="enemy-setting"><b>${e.name}</b><label>HP<input type="number" data-enemy-hp="${e.id}" value="${config.enemy[e.id].hp}"></label><label>ATK<input type="number" data-enemy-atk="${e.id}" value="${config.enemy[e.id].atk}"></label></div>`).join("")}</div><div class="settings-hint">武器・お守り効果倍率、弱点倍率、支援効果、職業スキル、行動上限、試練報酬も調整できます。</div></article></section><div class="page-actions"><button class="primary-button compact" data-action="save-settings">設定を保存</button><button class="outline-button" data-action="map">冒険へ戻る</button></div></main>`;
}
function saveSettingsFromForm() {
  document.querySelectorAll("[data-setting]").forEach(input=>{const key=input.dataset.setting,value=Number(input.value);if(Number.isFinite(value))config[key]=value;});
  document.querySelectorAll("[data-enemy-hp]").forEach(input=>{const id=input.dataset.enemyHp,value=Number(input.value);if(value>0)config.enemy[id].hp=value;});
  document.querySelectorAll("[data-enemy-atk]").forEach(input=>{const id=input.dataset.enemyAtk,value=Number(input.value);if(value>=0)config.enemy[id].atk=value;});
  config.partyMaxHp=Math.max(1,config.partyMaxHp);config.actionLimit=Math.max(1,Math.floor(config.actionLimit));config.supportMax=Math.max(config.supportMin,config.supportMax);config.eventCoinChance=clamp(config.eventCoinChance,0,1);config.eventHealChance=clamp(config.eventHealChance,0,1);config.eventRiskChance=clamp(config.eventRiskChance,0,1);
  saveConfig();alert("設定を保存しました。新しい冒険から適用されます。");render();
}

function renderDebug() {
  const panel=document.createElement("div");panel.innerHTML=debugPanel();app.appendChild(panel.firstElementChild);
}
function debugPanel() {
  return `<div class="modal-backdrop"><section class="modal-card debug-modal"><button class="modal-x" data-action="close-debug">×</button><p class="eyebrow">TEST ONLY</p><h2>デバッグ設定</h2><p>通常プレイの画面とは分離されたテスト専用機能です。</p><div class="debug-fields"><label>HP<input id="debug-hp" type="number" value="${game.hp}"></label><label>コイン<input id="debug-coins" type="number" value="${game.coins}"></label><label>エリア<select id="debug-area">${AREAS.map((a,i)=>`<option value="${i}" ${game.area===i?"selected":""}>${i+1} · ${a.name}</option>`).join("")}</select></label><label>開始マス<select id="debug-node">${AREAS[game.area].nodes.map((type,i)=>`<option value="${i}" ${game.currentNode===i?"selected":""}>N${String(i).padStart(2,"0")} · ${NODE_NAMES[type]}</option>`).join("")}</select></label><label>戦闘敵<select id="debug-enemy">${BASE_ENEMIES.map(e=>`<option value="${e.id}">${e.name}</option>`).join("")}</select></label><label>装備獲得<select id="debug-item">${WEAPONS.concat(CHARMS).map(i=>`<option value="${i.id}">${i.name}</option>`).join("")}</select></label></div><div class="debug-actions"><button class="small-button" data-action="debug-apply">値を適用</button><button class="small-button" data-action="debug-fight">選択した敵と戦闘</button><button class="small-button" data-action="debug-item">装備を獲得</button><button class="small-button" data-action="debug-skill">全スキル回復</button><button class="small-button danger" data-action="debug-reset">ゲームをリセット</button></div></section></div>`;
}
function applyDebug() {
  const hp=Number(document.getElementById("debug-hp").value),coins=Number(document.getElementById("debug-coins").value),area=Number(document.getElementById("debug-area").value),node=Number(document.getElementById("debug-node").value);
  game.hp=clamp(hp,0,game.maxHp);game.coins=Math.max(0,coins);game.area=clamp(area,0,2);game.currentNode=clamp(node,0,11);game.visited.push(nodeKey(game.area,game.currentNode));debugOpen=false;render();
}
app.addEventListener("click",event=>{
  const button=event.target.closest("[data-action]");
  if(!button||!game)return;
  if(button.dataset.action==="debug-fight"){const id=document.getElementById("debug-enemy").value;debugOpen=false;startBattle(id,false);}
  if(button.dataset.action==="debug-item"){giveItem(itemById(document.getElementById("debug-item").value));debugOpen=false;render();}
  if(button.dataset.action==="debug-skill"){game.skillReady=true;game.teamAttackStreak=3;debugOpen=false;render();}
});

render();

