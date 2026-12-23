const resources = [
 {id:"godot",name:"Godot Engine",category:"games",icon:"G",tag:"GAME ENGINE",description:"A free and open-source engine for making 2D and 3D games.",license:"MIT (editor) · Check components",url:"https://github.com/godotengine/godot"},
 {id:"luanti",name:"Luanti",category:"games",icon:"▦",tag:"SANDBOX GAME",description:"An open-source voxel game platform with community-made worlds and mods.",license:"LGPL-2.1",url:"https://github.com/luanti-org/luanti"},
 {id:"supertuxkart",name:"SuperTuxKart",category:"games",icon:"🏁",tag:"RACING GAME",description:"A free, open-source kart racing game for desktop platforms.",license:"GPL-3.0",url:"https://github.com/supertuxkart/stk-code"},
 {id:"0ad",name:"0 A.D.",category:"games",icon:"⚔",tag:"STRATEGY GAME",description:"A free, open-source historical real-time strategy game.",license:"GPL-2.0+",url:"https://github.com/0ad/0ad"},
 {id:"blender",name:"Blender",category:"tools",icon:"◉",tag:"3D CREATION",description:"Create 3D models, animations, visual effects and more.",license:"GPL-3.0+",url:"https://github.com/blender/blender"},
 {id:"krita",name:"Krita",category:"tools",icon:"✎",tag:"DIGITAL ART",description:"Professional open-source painting software for illustrations and concept art.",license:"GPL-3.0",url:"https://github.com/KDE/krita"},
 {id:"gimp",name:"GIMP",category:"tools",icon:"▧",tag:"IMAGE EDITING",description:"A powerful open-source image editor for photos and graphics.",license:"GPL-3.0+",url:"https://github.com/GNOME/gimp"},
 {id:"vscode",name:"VSCodium",category:"tools",icon:"⌘",tag:"CODE EDITOR",description:"Community-built binaries of VS Code without Microsoft branding and telemetry.",license:"MIT · Build distribution varies",url:"https://github.com/VSCodium/vscodium"},
 {id:"penpot",name:"Penpot",category:"tools",icon:"◇",tag:"UI DESIGN",description:"Open-source design and prototyping platform for product teams.",license:"MPL-2.0",url:"https://github.com/penpot/penpot"},
 {id:"audacity",name:"Audacity",category:"tools",icon:"≋",tag:"AUDIO EDITOR",description:"Record and edit audio with this open-source desktop application.",license:"GPL-3.0",url:"https://github.com/audacity/audacity"},
 {id:"openhands",name:"OpenHands",category:"agents",icon:"✳",tag:"AI CODING AGENT",description:"An open platform for AI-driven software development. Local setup and model/provider costs may apply.",license:"MIT · Check repo",url:"https://github.com/OpenHands/OpenHands"},
 {id:"aider",name:"Aider",category:"agents",icon:"⌘",tag:"AI PAIR PROGRAMMER",description:"AI pair programming in your terminal; connect a supported model provider.",license:"Apache-2.0",url:"https://github.com/Aider-AI/aider"},
 {id:"continue",name:"Continue",category:"agents",icon:"◈",tag:"AI CODE ASSISTANT",description:"Open-source AI code assistant for IDE workflows; model access may have separate costs.",license:"Apache-2.0",url:"https://github.com/continuedev/continue"},
 {id:"sweagent",name:"SWE-agent",category:"agents",icon:"⌁",tag:"SOFTWARE AGENT",description:"Research-oriented agent that works on software engineering tasks in repositories.",license:"MIT",url:"https://github.com/SWE-agent/SWE-agent"},
 {id:"opencode",name:"OpenCode",category:"agents",icon:"⌘",tag:"AI CODING",description:"Open-source AI coding agent for terminal and editor workflows; provider usage may cost extra.",license:"MIT",url:"https://github.com/anomalyco/opencode"}
];
const grid=document.querySelector("#resourceGrid"), search=document.querySelector("#searchInput"), label=document.querySelector("#resultsLabel"), empty=document.querySelector("#emptyState");
let activeFilter="all", query="", saved=new Set(JSON.parse(localStorage.getItem("hosteltech-saved")||"[]"));
const titleFor={games:"GAMES",tools:"DEVELOPER TOOLS",agents:"AI AGENTS"};
function render(){
 const shown=resources.filter(r=>{
  const matchesFilter=activeFilter==="all"||r.category===activeFilter||(activeFilter==="saved"&&saved.has(r.id));
  const haystack=(r.name+" "+r.description+" "+r.tag+" "+r.category).toLowerCase();
  return matchesFilter&&haystack.includes(query.toLowerCase());
 });
 grid.innerHTML=shown.map(r=>`<article class="resource-card">
  <div class="card-top"><div class="resource-icon ${r.category}">${r.icon}</div><button class="save-btn ${saved.has(r.id)?"saved":""}" data-save="${r.id}" aria-label="${saved.has(r.id)?"Remove saved":"Save"} ${r.name}" title="Save resource">${saved.has(r.id)?"♥":"♡"}</button></div>
  <div class="category-tag">${titleFor[r.category]} · ${r.tag}</div><h3>${r.name}</h3><p>${r.description}</p>
  <div class="card-bottom"><span class="license">${r.license}</span><a class="visit-link" href="${r.url}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
 </article>`).join("");
 label.textContent=`Showing ${shown.length} of ${resources.length} resources`;
 empty.classList.toggle("hidden",shown.length!==0);grid.classList.toggle("hidden",shown.length===0);
 document.querySelector("#resourceCount").textContent=resources.length+"+";
}
document.querySelector("#filterRow").addEventListener("click",e=>{
 const btn=e.target.closest("[data-filter]");if(!btn)return;
 activeFilter=btn.dataset.filter;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));render();
});
search.addEventListener("input",e=>{query=e.target.value.trim();render()});
grid.addEventListener("click",e=>{
 const btn=e.target.closest("[data-save]");if(!btn)return;
 const id=btn.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);
 localStorage.setItem("hosteltech-saved",JSON.stringify([...saved]));render();showToast(saved.has(id)?"Saved to your list":"Removed from saved");
});
document.querySelector("#clearFilters").addEventListener("click",()=>{activeFilter="all";query="";search.value="";document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));render()});
document.querySelector("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("hosteltech-theme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("hosteltech-theme")==="light")document.body.classList.add("light");
document.querySelector("#year").textContent=new Date().getFullYear();
document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();search.focus()}if(e.key==="Escape"){search.value="";query="";search.blur();render()}});
document.querySelector("#agentExplore").addEventListener("click",()=>{activeFilter="agents";document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter==="agents"));render()});
let toastTimer;function showToast(message){const t=document.querySelector("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),1800)}
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
