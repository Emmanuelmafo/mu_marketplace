/* Remove decorative arrow glyphs from every actionable control, including older templates. */
(function(){
  var arrowPattern=/[→➜➝➞⟶➤➡←↗↘↙↖]/g;
  function clean(){
    document.querySelectorAll('button,a.btn,a.button,a[class*="button"],input[type="submit"],[role="button"]').forEach(function(el){
      if(el.tagName==="INPUT")return;
      var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],node;
      while((node=walker.nextNode()))nodes.push(node);
      nodes.forEach(function(textNode){textNode.nodeValue=textNode.nodeValue.replace(arrowPattern,"").replace(/\s{2,}/g," ");});
      el.setAttribute("aria-label",el.getAttribute("aria-label")||el.textContent.trim());
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",clean,{once:true});else clean();
  new MutationObserver(function(){clean();}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
