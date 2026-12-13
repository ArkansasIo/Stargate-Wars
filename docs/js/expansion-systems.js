/* Stargate Wars — expansion components. No dependencies; static-host compatible. */
(function () {
  "use strict";
  const KEY = "stargate-wars-expansion-v1";
  const defaults = {
    planets: [{name:"Terra Prime",type:"Homeworld",population:1200000,level:2,loyalty:100,owned:true}],
    factions: [
      {name:"Tau'ri",role:"Player civilization",relation:"Player",standing:100},
      {name:"Asgard",role:"Advanced allies",relation:"Neutral",standing:25},
      {name:"Tok'ra",role:"Underground resistance",relation:"Neutral",standing:10},
      {name:"Jaffa Free Nations",role:"Independent coalition",relation:"Neutral",standing:0},
      {name:"Goa'uld System Lords",role:"Expansionist empire",relation:"Hostile",standing:-60},
      {name:"Wraith",role:"Predatory collective",relation:"Hostile",standing:-80},
      {name:"Ori",role:"Ascended zealots",relation:"Unknown",standing:-20}
    ],
    missions: [
      {id:"m1",name:"Secure the perimeter",desc:"Establish a stable defense perimeter around the homeworld.",type:"Defense",reward:120,done:false},
      {id:"m2",name:"Survey the frontier",desc:"Secure your first additional star system.",type:"Exploration",reward:180,done:false},
      {id:"m3",name:"Build the fleet",desc:"Commission three or more starships.",type:"Military",reward:160,done:false},
      {id:"m4",name:"Ancient knowledge",desc:"Complete one research project.",type:"Research",reward:140,done:false}
    ],
    ships:[
      {name:"Puddle Jumper",role:"Recon / transport",class:"Light craft",cost:90,power:24,count:0},
      {name:"Al'kesh",role:"Bomber / support",class:"Strike craft",cost:170,power:55,count:0},
      {name:"Ha'tak",role:"Capital warship",class:"Capital",cost:420,power:160,count:0},
      {name:"BC-304 Daedalus",role:"Earth battlecruiser",class:"Battlecruiser",cost:520,power:210,count:0},
      {name:"Asgard Science Vessel",role:"Advanced support",class:"Specialist",cost:600,power:240,count:0}
    ],
    inventory:[
      {name:"Naquadah reactor core",rarity:"Rare",category:"Technology",qty:1},
      {name:"Ancient data crystal",rarity:"Epic",category:"Artifact",qty:1}
    ],
    events:[]
  };
  let data = load();
  function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&Array.isArray(x.planets))return Object.assign({},defaults,x);}catch(e){}return JSON.parse(JSON.stringify(defaults));}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){toast("Unable to save expansion data in this browser.");}}
  function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function toast(msg){let el=document.getElementById("toast");if(el){el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2500);}}
  function section(id,title,subtitle,content){
    const s=document.createElement("section");s.className="section";s.id="page-"+id;
    s.innerHTML='<div class="pagehead"><div><div class="eyebrow">Galactic operations division</div><h1>'+title+'</h1><p>'+subtitle+'</p></div></div>'+content;
    document.querySelector("main").insertBefore(s,document.querySelector("main footer"));return s;
  }
  function addNav(id,label,icon){
    const nav=document.querySelector(".nav");const b=document.createElement("button");b.dataset.page=id;b.innerHTML='<span class="nav-icon">'+icon+'</span>'+label;
    b.addEventListener("click",()=>{document.querySelectorAll(".section").forEach(s=>s.classList.toggle("active",s.id==="page-"+id));document.querySelectorAll(".nav button").forEach(n=>n.classList.toggle("active",n===b));window.scrollTo({top:0,behavior:"smooth"});});nav.appendChild(b);
  }
  function cards(items){return '<div class="expansion-grid">'+items.map(x=>'<article class="expansion-card">'+x+'</article>').join("")+'</div>';}
  function renderPlanets(){
    const host=document.getElementById("planetCards");
    host.innerHTML=cards(data.planets.map((p,i)=>'<span class="tag">'+esc(p.type)+'</span><h3>'+esc(p.name)+'</h3><p>Population: '+p.population.toLocaleString()+' · Colony level '+p.level+'</p><div class="expansion-meta"><span>Loyalty '+p.loyalty+'%</span><span>'+ (p.owned?"Controlled":"Contested")+'</span></div><div class="expansion-meter"><i style="width:'+p.loyalty+'%"></i></div><div class="expansion-actions"><button class="btn" data-planet-upgrade="'+i+'">Develop colony</button><button class="btn gold" data-planet-pop="'+i+'">Population report</button></div>'));
  }
  function renderFactions(){
    document.getElementById("factionRows").innerHTML='<div class="expansion-list">'+data.factions.map((f,i)=>'<div class="expansion-row"><div><strong>'+esc(f.name)+'</strong><small>'+esc(f.role)+' · Standing '+f.standing+'</small></div><div><span class="expansion-badge">'+esc(f.relation)+'</span> <button class="btn" data-contact="'+i+'">Open channel</button></div></div>').join("")+'</div>';
  }
  function renderMissions(){
    document.getElementById("missionCards").innerHTML=cards(data.missions.map(m=>'<span class="tag">'+esc(m.type)+'</span><h3>'+esc(m.name)+'</h3><p>'+esc(m.desc)+'</p><div class="expansion-meta"><span>Reward: '+m.reward+' command credits</span><span>'+(m.done?"Completed":"Available")+'</span></div><button class="btn '+(m.done?"":"primary")+'" data-mission="'+m.id+'" '+(m.done?"disabled":"")+'>'+(m.done?"Mission complete":"Claim completion")+'</button>'));
  }
  function renderShips(){
    document.getElementById("shipCards").innerHTML=cards(data.ships.map((s,i)=>'<span class="tag">'+esc(s.class)+'</span><h3>'+esc(s.name)+'</h3><p>'+esc(s.role)+'</p><div class="expansion-meta"><span>Combat rating '+s.power+'</span><span>Owned: '+s.count+'</span></div><button class="btn primary" data-build="'+i+'">Commission · '+s.cost+' alloys</button>'));
    document.getElementById("shipRegistry").innerHTML='<div class="expansion-list">'+data.ships.map(s=>'<div class="expansion-row"><div><strong>'+esc(s.name)+'</strong><small>'+esc(s.class)+'</small></div><span class="expansion-badge">'+s.count+' commissioned</span></div>').join("")+'</div>';
  }
  function renderInventory(){
    document.getElementById("inventoryRows").innerHTML=data.inventory.length?'<div class="expansion-list">'+data.inventory.map(x=>'<div class="expansion-row"><div><strong>'+esc(x.name)+'</strong><small>'+esc(x.category)+' · Quantity '+x.qty+'</small></div><span class="expansion-badge">'+esc(x.rarity)+'</span></div>').join("")+'</div>':'<div class="expansion-empty">No recovered artifacts. Explore the galaxy to discover technology.</div>';
  }
  function renderEvents(){
    document.getElementById("eventRows").innerHTML=data.events.length?'<div class="expansion-list">'+data.events.slice().reverse().map(e=>'<div class="expansion-row"><div><strong>'+esc(e.title)+'</strong><small>'+esc(e.detail)+'</small></div><span class="expansion-badge">'+esc(e.kind)+'</span></div>').join("")+'</div>':'<div class="expansion-empty">No active events. Your intelligence network is monitoring the sector.</div>';
  }
  function addEvent(title,detail,kind){data.events.push({title,detail,kind});data.events=data.events.slice(-30);save();renderEvents();}
  function bind(){
    document.getElementById("planetCards").addEventListener("click",e=>{
      const up=e.target.closest("[data-planet-upgrade]"),pop=e.target.closest("[data-planet-pop]");
      if(up){const p=data.planets[+up.dataset.planetUpgrade];p.level++;p.population+=25000*p.level;p.loyalty=Math.min(100,p.loyalty+2);addEvent("Colony development",p.name+" advanced to level "+p.level+".","Colony");renderPlanets();toast(p.name+" developed.");}
      if(pop){const p=data.planets[+pop.dataset.planetPop];toast(p.name+": "+p.population.toLocaleString()+" residents; loyalty "+p.loyalty+"%.");}
    });
    document.getElementById("colonizeBtn").addEventListener("click",()=>{
      const name=prompt("Name the new colony:");if(!name||!name.trim())return;
      if(data.planets.some(p=>p.name.toLowerCase()===name.trim().toLowerCase())){toast("A colony with that name already exists.");return;}
      data.planets.push({name:name.trim(),type:"Frontier colony",population:25000,level:1,loyalty:65,owned:true});
      addEvent("New colony established",name.trim()+" has joined the empire.","Colony");renderPlanets();toast("Colony registered.");
    });
    document.getElementById("factionRows").addEventListener("click",e=>{const b=e.target.closest("[data-contact]");if(!b)return;const f=data.factions[+b.dataset.contact];toast("Diplomatic channel requested: "+f.name+". Multiplayer diplomacy requires a server.");addEvent("Diplomatic contact", "Channel request sent to "+f.name+".","Diplomacy");});
    document.getElementById("missionCards").addEventListener("click",e=>{const b=e.target.closest("[data-mission]");if(!b)return;const m=data.missions.find(x=>x.id===b.dataset.mission);if(!m||m.done)return;m.done=true;addEvent("Mission completed",m.name+" — reward "+m.reward+" credits.","Mission");renderMissions();toast("Mission marked complete. Reward recorded in mission log.");});
    document.getElementById("shipCards").addEventListener("click",e=>{const b=e.target.closest("[data-build]");if(!b)return;const s=data.ships[+b.dataset.build];if(!confirm("Commission "+s.name+"? Cost: "+s.cost+" alloys. This Pages edition tracks ship orders in its local registry."))return;s.count++;addEvent("Ship commissioned",s.name+" added to the local fleet registry.","Fleet");renderShips();toast(s.name+" commissioned.");});
    document.getElementById("inventoryAdd").addEventListener("click",()=>{const name=prompt("Artifact or technology name:");if(!name||!name.trim())return;data.inventory.push({name:name.trim(),rarity:"Uncommon",category:"Recovered item",qty:1});save();renderInventory();addEvent("Artifact catalogued",name.trim()+" added to recovered inventory.","Discovery");});
    document.getElementById("eventRefresh").addEventListener("click",()=>{addEvent("Sector scan completed","Long-range sensors refreshed. No critical alerts detected.","Intelligence");toast("Sector scan complete.");});
  }
  function init(){
    const nav=document.querySelector(".nav");
    const label=document.createElement("div");label.className="expansion-label expansion-nav";label.textContent="Empire expansion";nav.appendChild(label);
    addNav("planets","Planets","◉");addNav("factions","Factions","♢");addNav("missions","Missions","⚑");addNav("shipyard","Shipyard","⌁");addNav("inventory","Artifacts","◇");addNav("events","Events","◷");
    section("planets","Planetary colonies","Manage population, loyalty and colony development.",'<div class="actions" style="margin-bottom:14px"><button class="btn primary" id="colonizeBtn">Register colony</button></div><div id="planetCards"></div>');
    section("factions","Galactic factions","Review major powers and open diplomatic channels.",'<div id="factionRows"></div><div class="notice">Faction relations in this edition are local simulation data. Real player diplomacy requires a shared backend.</div>');
    section("missions","Mission control","Track strategic objectives and record completed operations.",'<div id="missionCards"></div>');
    section("shipyard","Shipyard","Review ship classes and commission vessels to your local fleet registry.",'<div id="shipCards"></div><div class="panel" style="margin-top:15px"><div class="panel-head"><h2>Fleet construction registry</h2></div><div class="panel-body" id="shipRegistry"></div></div>');
    section("inventory","Recovered artifacts","Catalogue ancient technology, research materials and recovered equipment.",'<div class="actions" style="margin-bottom:14px"><button class="btn primary" id="inventoryAdd">Catalogue item</button></div><div id="inventoryRows"></div>');
    section("events","Galactic events","Review discoveries, missions, colony milestones and intelligence reports.",'<div class="actions" style="margin-bottom:14px"><button class="btn" id="eventRefresh">Run sector scan</button></div><div id="eventRows"></div>');
    bind();renderPlanets();renderFactions();renderMissions();renderShips();renderInventory();renderEvents();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();