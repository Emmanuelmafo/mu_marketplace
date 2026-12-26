/* MU Marketplace shared interactions: remove arrows and keep dashboard banners commerce-focused. */
(function(){
  var arrowPattern=/[→➜➝➞⟶➤➡←↗↘↙↖]/g;
  function clean(){
    document.querySelectorAll('button,a.btn,a.button,a[class*="button"],input[type="submit"],[role="button"]').forEach(function(el){
      if(el.tagName==="INPUT")return;
      var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],node;
      while((node=walker.nextNode()))nodes.push(node);
      nodes.forEach(function(textNode){textNode.nodeValue=textNode.nodeValue.replace(arrowPattern,"").replace(/\s{2,}/g," ");});
      if(!el.getAttribute("aria-label"))el.setAttribute("aria-label",el.textContent.trim());
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",clean,{once:true});else clean();
  new MutationObserver(clean).observe(document.documentElement,{childList:true,subtree:true,characterData:true});

  function startDashboardSlideshow(){
    var path=location.pathname.toLowerCase();
    var selector=path.includes("admin")?".admin-welcome,.admin-dashboard-welcome,.dashboard-banner,.welcome":path.includes("seller")?".welcome,.dashboard-welcome,.dashboard-banner":".welcome,.dashboard-welcome,.dashboard-banner";
    var banner=document.querySelector(selector);
    if(!banner||banner.closest(".hero"))return;
    var seller=[
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1500&q=85",
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1500&q=85",
      "https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?auto=format&fit=crop&w=1500&q=85",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1500&q=85"
    ];
    var buyer=[
      "https://images.unsplash.com/photo-155674 all?auto=format&fit=crop&w=1500&q=85".replace("155674 all","1556742049-0cfed4f6a45d"),
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1500&q=85",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1500&q=85",
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1500&q=85"
    ];
    var admin=[
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1500&q=85",
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1500&q=85",
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1500&q=85",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1500&q=85"
    ];
    var photos=path.includes("admin")?admin:path.includes("seller")?seller:buyer;
    var index=0;
    function show(i){
      var image=new Image();
      image.onload=function(){banner.style.backgroundImage='linear-gradient(90deg,rgba(7,27,20,.86),rgba(7,27,20,.48)),url("'+photos[i]+'")';};
      image.src=photos[i];
    }
    show(0);
    if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      window.setInterval(function(){index=(index+1)%photos.length;show(index);},6500);
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",startDashboardSlideshow,{once:true});else startDashboardSlideshow();
})();
