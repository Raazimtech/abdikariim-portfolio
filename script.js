const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector("#site-nav");

if(menuButton&&nav){
  const closeMenu=()=>{
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.textContent="MENU";
  };
  menuButton.addEventListener("click",()=>{
    const open=menuButton.getAttribute("aria-expanded")!=="true";
    nav.classList.toggle("is-open",open);
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.textContent=open?"CLOSE":"MENU";
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
  document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});
  window.addEventListener("resize",()=>{if(window.innerWidth>640)closeMenu();});
}

const filterButtons=[...document.querySelectorAll(".filter-button")];
const projects=[...document.querySelectorAll(".project[data-category]")];
const emptyMessage=document.querySelector(".filter-empty");

filterButtons.forEach(button=>{
  button.addEventListener("click",()=>{
    const filter=button.dataset.filter;
    filterButtons.forEach(item=>{
      const active=item===button;
      item.classList.toggle("is-active",active);
      item.setAttribute("aria-pressed",String(active));
    });
    let visible=0;
    projects.forEach(project=>{
      const show=filter==="all"||project.dataset.category===filter;
      project.hidden=!show;
      if(show)visible++;
    });
    if(emptyMessage)emptyMessage.hidden=visible!==0;
  });
});

const copyButton=document.querySelector(".copy-email");
const feedback=document.querySelector(".copy-feedback");
if(copyButton&&feedback){
  copyButton.addEventListener("click",async()=>{
    const address=copyButton.dataset.copy;
    try{
      await navigator.clipboard.writeText(address);
      feedback.textContent="Email address copied.";
      copyButton.textContent="COPIED";
    }catch{
      feedback.textContent="Select the email address above to copy it.";
    }
  });
}