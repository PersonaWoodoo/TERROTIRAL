import React, { useMemo, useState } from 'react';
import { Boxes, Swords, WandSparkles, Backpack, Coins, Gift, Plus, Minus, Trophy, Sparkles, ShieldCheck, Menu, X } from 'lucide-react';

const catalog = [
  {id:'pixel',name:'Pixel Fang',emoji:'🗡️',tier:1,value:30,color:'#4b91e8'},
  {id:'neon',name:'Neon Pulse',emoji:'⚡',tier:2,value:75,color:'#9b69f5'},
  {id:'frost',name:'Frostbite',emoji:'❄️',tier:3,value:140,color:'#53c9db'},
  {id:'solar',name:'Solar Crown',emoji:'☀️',tier:4,value:240,color:'#e6a84d'},
  {id:'cosmic',name:'Cosmic Relic',emoji:'🌌',tier:5,value:400,color:'#e56eaa'},
  {id:'phantom',name:'Phantom Core',emoji:'👾',tier:6,value:650,color:'#70d69d'}
];
const cases = [
  {id:'daily',name:'Daily Drop',desc:'Небольшой подарок для старта',price:0,emoji:'🎁',reward:'pixel',tag:'FREE'},
  {id:'neonbox',name:'Neon Box',desc:'Яркие предметы первой серии',price:80,emoji:'🌃',reward:'neon',tag:'POPULAR'},
  {id:'icebox',name:'Ice Box',desc:'Холодная коллекция',price:140,emoji:'🧊',reward:'frost',tag:'CHILL'},
  {id:'royalbox',name:'Royal Box',desc:'Предметы высокого уровня',price:220,emoji:'👑',reward:'solar',tag:'RARE'}
];
const initialInventory = [];
function App(){
 const [tab,setTab]=useState('cases'),[balance,setBalance]=useState(500),[inventory,setInventory]=useState(initialInventory),[opened,setOpened]=useState([]),[daily,setDaily]=useState(false),[notice,setNotice]=useState(''),[battleItem,setBattleItem]=useState(''),[upgradeItem,setUpgradeItem]=useState(''),[mobile,setMobile]=useState(false);
 const counts=useMemo(()=>inventory.reduce((a,id)=>(a[id]=(a[id]||0)+1,a),{}),[inventory]);
 const owned=Object.keys(counts);
 const getItem=id=>catalog.find(x=>x.id===id);
 const addItem=id=>setInventory(v=>[...v,id]);
 const go=id=>{setTab(id);setMobile(false);setNotice('');};
 function openCase(c){
   if(c.price>balance){setNotice('Не хватает очков. Забери бесплатный бонус дня.');return;}
   if(c.id==='daily'&&opened.includes('daily')){setNotice('Ежедневный набор уже получен.');return;}
   setBalance(v=>v-c.price);addItem(c.reward);setOpened(v=>[...v,c.id]);setNotice(`Получен предмет: ${getItem(c.reward).name} ${getItem(c.reward).emoji}`);
 }
 function dailyBonus(){if(daily){setNotice('Бонус дня уже забран.');return;}setDaily(true);setBalance(v=>v+100);setNotice('Бонус дня: +100 виртуальных очков!');}
 function battle(){if(!battleItem){setNotice('Сначала выбери предмет из коллекции.');return;}setBalance(v=>v+25);setNotice(`Тренировка завершена! ${getItem(battleItem).name} принёс +25 очков прогресса.`);}
 function upgrade(){
   const item=getItem(upgradeItem);if(!item)return;
   if((counts[upgradeItem]||0)<3){setNotice('Для улучшения нужны 3 одинаковых предмета.');return;}
   const next=catalog.find(x=>x.tier===item.tier+1);if(!next){setNotice('Это максимальный уровень коллекции.');return;}
   let removed=0;setInventory(v=>v.filter(id=>{if(id===upgradeItem&&removed<3){removed++;return false;}return true;}));addItem(next.id);setNotice(`Готово! Получен ${next.name} ${next.emoji}`);
 }
 const nav=[['cases','Кейсы',Boxes],['battle','Батлы',Swords],['upgrade','Апгрейд',WandSparkles],['inventory','Инвентарь',Backpack]];
 return <div className="app">
  <header className="topbar"><button className="brand" onClick={()=>go('cases')}><span className="brand-mark">T</span><span>TON <b>CASE</b></span></button>
   <nav className="desktop-nav">{nav.map(([id,label,Icon])=><button key={id} className={tab===id?'nav active':'nav'} onClick={()=>go(id)}><Icon size={17}/>{label}</button>)}</nav>
   <div className="top-actions"><div className="wallet"><Coins size={16}/><b>{balance.toLocaleString('ru-RU')}</b><small>PTS</small></div><button className="bonus" onClick={dailyBonus}><Gift size={16}/>Бонус</button><button className="mobile-toggle" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button></div>
  </header>
  {mobile&&<div className="mobile-menu">{nav.map(([id,label,Icon])=><button key={id} onClick={()=>go(id)}><Icon size={18}/>{label}</button>)}</div>}
  <main className="shell">
   <section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> DIGITAL COLLECTIBLES SIMULATOR</div><h1>Открой свой<br/><span>следующий уровень.</span></h1><p>Собирай цифровые предметы, участвуй в тренировочных батлах и улучшай коллекцию.</p><button className="primary" onClick={()=>go('cases')}>Смотреть кейсы <Boxes size={17}/></button></div><div className="hero-orb"><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/><div className="orb-core">💎</div><span className="float f1">✦</span><span className="float f2">✧</span><span className="float f3">◆</span></div><div className="hero-foot"><span><ShieldCheck size={15}/> Только виртуальные очки</span><span>01 / COLLECTION SEASON</span></div></section>
   {notice&&<div className="toast"><Sparkles size={17}/>{notice}<button onClick={()=>setNotice('')} aria-label="Закрыть"><X size={16}/></button></div>}
   {tab==='cases'&&<section className="content"><div className="section-title"><div><div className="eyebrow">CHOOSE YOUR DROP</div><h2>Доступные кейсы</h2><p>Каждый кейс выдаёт фиксированную награду — без случайных денежных ставок.</p></div><span className="counter">{cases.length} КЕЙСА</span></div><div className="case-grid">{cases.map(c=><article className="case-card" key={c.id}><div className="case-top"><span className="tag">{c.tag}</span><span className="case-symbol">{c.emoji}</span></div><h3>{c.name}</h3><p>{c.desc}</p><div className="case-bottom"><b>{c.price===0?'Бесплатно':`${c.price} PTS`}</b><button className="open-btn" disabled={c.id==='daily'&&opened.includes('daily')} onClick={()=>openCase(c)}>{c.id==='daily'&&opened.includes('daily')?'Получен':'Открыть'} <Plus size={15}/></button></div></article>)}</div></section>}
   {tab==='battle'&&<section className="content"><div className="section-title"><div><div className="eyebrow">PRACTICE ARENA</div><h2>Тренировочный батл</h2><p>Играй с виртуальными соперниками и получай очки за участие.</p></div><span className="counter">PRACTICE MODE</span></div><div className="arena card"><div className="arena-head"><div className="arena-icon"><Swords size={28}/></div><div><h3>Один раунд · Три соперника</h3><p>Без ставок и потери предметов</p></div></div><div className="fighters"><div className="fighter you"><span>🧑‍🚀</span><b>Ты</b><small>ТВОЙ СЛОТ</small></div><div className="vs">VS</div>{['🤖','👾','🦊'].map((e,i)=><div className="fighter" key={e}><span>{e}</span><b>{['Bot Nova','Bot Echo','Bot Fox'][i]}</b><small>ТРЕНИРОВОЧНЫЙ БОТ</small></div>)}</div><label className="field-label">Выбери предмет для раунда</label><select value={battleItem} onChange={e=>setBattleItem(e.target.value)}><option value="">Выбрать предмет…</option>{owned.map(id=><option key={id} value={id}>{getItem(id).name} · ×{counts[id]}</option>)}</select><button className="primary wide" disabled={!battleItem} onClick={battle}>Начать тренировку <Swords size={17}/></button></div></section>}
   {tab==='upgrade'&&<section className="content"><div className="section-title"><div><div className="eyebrow">COLLECTION WORKSHOP</div><h2>Мастерская апгрейда</h2><p>Объедини три одинаковых предмета и получи следующий уровень гарантированно.</p></div><span className="counter">3 → 1</span></div><div className="upgrade-layout"><div className="card upgrade-card"><div className="upgrade-visual"><div className="upgrade-slot">{upgradeItem?getItem(upgradeItem).emoji:'?'}</div><div className="upgrade-arrow">→</div><div className="upgrade-slot target">{upgradeItem&&getItem(upgradeItem).tier<6?getItem(catalog.find(x=>x.tier===getItem(upgradeItem).tier+1)?.id)?.emoji:'✦'}</div></div><label className="field-label">Предмет для улучшения</label><select value={upgradeItem} onChange={e=>setUpgradeItem(e.target.value)}><option value="">Выбрать предмет…</option>{owned.map(id=><option key={id} value={id}>{getItem(id).name} · ×{counts[id]}</option>)}</select><div className="recipe"><span>Нужно предметов</span><b>{upgradeItem?`${Math.min(counts[upgradeItem]||0,3)} / 3`:'0 / 3'}</b></div><button className="primary wide" disabled={!upgradeItem||(counts[upgradeItem]||0)<3||getItem(upgradeItem).tier===6} onClick={upgrade}>Улучшить предмет <WandSparkles size={17}/></button></div><div className="card rules"><h3>Как это работает</h3>{[['01','Выбери предмет','Выбери предмет, которого у тебя минимум три.'],['02','Собери рецепт','Три одинаковых предмета объединяются в один.'],['03','Получи новый уровень','Результат всегда известен заранее — никаких случайных шансов.']].map(([n,t,d])=><div className="rule" key={n}><b>{n}</b><div><strong>{t}</strong><p>{d}</p></div></div>)}</div></div></section>}
   {tab==='inventory'&&<section className="content"><div className="section-title"><div><div className="eyebrow">YOUR DIGITAL COLLECTION</div><h2>Мой инвентарь</h2><p>Все собранные предметы в одном месте.</p></div><span className="counter">{inventory.length} ПРЕДМ.</span></div>{inventory.length===0?<div className="empty card"><div>🧳</div><h3>Коллекция пока пуста</h3><p>Открой первый кейс, чтобы получить предмет.</p><button className="primary" onClick={()=>go('cases')}>Перейти к кейсам</button></div>:<div className="inventory-grid">{catalog.filter(x=>counts[x.id]).map(item=><article className="item-card" key={item.id} style={{'--item-color':item.color}}><div className="item-art">{item.emoji}</div><div className="item-info"><span>LEVEL {item.tier}</span><h3>{item.name}</h3><p>{item.value} PTS · В коллекции: {counts[item.id]}</p></div></article>)}</div>}</section>}
   <footer><span>TON CASE <b>SIMULATOR</b></span><span>Демо-проект · Виртуальные предметы и очки не имеют денежной стоимости.</span></footer>
  </main>
 </div>;
}
export default App;
