/* a way back to the game menu from each start screen */
(()=>{const add=()=>{const anchor=document.querySelector("#nm,#name,#gate,#mk"),card=document.getElementById("card");if(!anchor||!card||card.querySelector(".home"))return;
 const a=document.createElement("a");a.className="home";a.href="/games";a.textContent="← Game lain";a.style.cssText="display:block;margin-top:12px;font:700 13px system-ui,sans-serif;color:inherit;opacity:.75;text-align:center";card.appendChild(a)};
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add()})();
