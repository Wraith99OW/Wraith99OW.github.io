"use strict";
document.querySelectorAll("[data-print]").forEach(b=>b.addEventListener("click",()=>window.print()));
const projects=[...document.querySelectorAll("[data-categories]")],filters=[...document.querySelectorAll("[data-filter]")],search=document.querySelector("#project-search");
let active="All";
function applyFilter(){const q=(search?.value||"").trim().toLowerCase();let count=0;projects.forEach(p=>{const match=(active==="All"||p.dataset.categories.split(",").includes(active))&&p.textContent.toLowerCase().includes(q);p.hidden=!match;if(match)count++});const label=document.querySelector("#filter-count");if(label)label.textContent=count+" featured project"+(count===1?"":"s");}
filters.forEach(b=>b.addEventListener("click",()=>{active=b.dataset.filter;filters.forEach(f=>f.setAttribute("aria-pressed",String(f===b)));applyFilter()}));
search?.addEventListener("input",applyFilter);
const checks=[...document.querySelectorAll("[data-milestone]")],key="edas-portfolio-milestones-v1";
function updateProgress(){let n=checks.filter(c=>c.checked).length;const bar=document.querySelector("#milestone-bar"),count=document.querySelector("#milestone-count");if(bar)bar.style.width=(n/checks.length*100)+"%";if(count)count.textContent=n+" of "+checks.length+" milestones completed";}
if(checks.length){let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[]}catch{}checks.forEach(c=>{c.checked=saved.includes(c.dataset.milestone);c.addEventListener("change",()=>{try{localStorage.setItem(key,JSON.stringify(checks.filter(x=>x.checked).map(x=>x.dataset.milestone)))}catch{}updateProgress()})});document.querySelector("#reset-milestones")?.addEventListener("click",()=>{checks.forEach(c=>c.checked=false);try{localStorage.removeItem(key)}catch{}updateProgress()});updateProgress();}
