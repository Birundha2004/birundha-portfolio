const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav nav");
menu?.addEventListener("click", () => {
  const open = nav.style.display === "flex";
  nav.style.display = open ? "" : "flex";
  if (!open) {
    nav.style.position = "absolute";
    nav.style.top = "78px";
    nav.style.left = "0";
    nav.style.right = "0";
    nav.style.padding = "20px 6vw";
    nav.style.background = "#f7f7f4";
    nav.style.flexDirection = "column";
    nav.style.alignItems = "flex-start";
  }
});
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", () => {
  if (window.innerWidth <= 850) nav.style.display = "";
}));

// Project filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const filter = btn.dataset.filter;
  projects.forEach(project => {
    project.classList.toggle("hidden", filter !== "all" && !project.dataset.category.includes(filter));
  });
}));

// Project case-study modal
const modal = document.getElementById("caseModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalRole = document.getElementById("modalRole");
const modalTools = document.getElementById("modalTools");
const modalResult = document.getElementById("modalResult");
const cases = {
  agent: {
    title:"Enterprise AI Agent Platform",
    text:"An enterprise AI assistant designed to connect lead handling, CRM data, messaging and product knowledge into one automation workflow.",
    role:"AI Agent & Automation Developer",
    tools:"Hermes Agent · Zoho CRM · WhatsApp API · RAG · Docker · Linux",
    result:"Built lead analysis and qualification workflows, AI-generated sales responses, WhatsApp integration and an LLM-powered knowledge base."
  },
  geo: {
    title:"GeoAttendance Mobile Application",
    text:"A mobile attendance workflow connected to Odoo ERP, designed around secure location-based check-in and check-out.",
    role:"Application & Integration Developer",
    tools:"Android · Odoo · REST APIs · GPS Geofencing",
    result:"Implemented employee attendance, leave and employee-record API integration, geofencing logic and attendance summaries."
  },
  news: {
    title:"AI-Powered News Content Automation",
    text:"An automated content pipeline that transforms RSS items into publish-ready articles and sends them through a human approval step.",
    role:"Automation Developer",
    tools:"n8n · RSS · LLM · Telegram",
    result:"Automated content ingestion, LLM-based drafting and Telegram approval, reducing repetitive content preparation."
  },
  vision: {
    title:"Sign Language Recognition Web Application",
    text:"A real-time computer vision application that recognizes sign language and converts recognized output into accessible speech.",
    role:"AI/ML Developer",
    tools:"Python · TensorFlow · OpenCV · Flask · REST API",
    result:"Built the recognition workflow, Flask integration, REST APIs and text-to-speech output for accessibility."
  }
};
function openCase(key){
  const item = cases[key]; if(!item) return;
  modalTitle.textContent=item.title; modalText.textContent=item.text;
  modalRole.textContent=item.role; modalTools.textContent=item.tools; modalResult.textContent=item.result;
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
}
function closeCase(){
  modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); document.body.style.overflow="";
}
document.querySelectorAll(".case-btn").forEach(btn => btn.addEventListener("click",()=>openCase(btn.dataset.project)));
document.querySelector(".modal-close")?.addEventListener("click",closeCase);
document.querySelector(".modal-backdrop")?.addEventListener("click",closeCase);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCase();});

// Copy email
document.querySelector(".copy-email")?.addEventListener("click", async e=>{
  const email="birundhabhuvana1312@gmail.com";
  try{
    await navigator.clipboard.writeText(email);
    e.target.textContent="Email copied ✓";
    setTimeout(()=>e.target.textContent="Copy email",1800);
  }catch{ window.location.href="mailto:"+email; }
});
