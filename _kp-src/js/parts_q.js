const q=s=>encodeURIComponent(s+" Koh Phangan");
const km=r=>String(r.km).replace(".",",");
const acts=(n,zi)=>`<div class="acts">${zi!==undefined?`<button class="pri" data-z="${zi}">Route</button>`:""}<a class="pri2" href="https://maps.apple.com/?q=${q(n)}&sll=9.74,100.02">Apple Karten</a><a href="https://www.google.com/maps/search/?api=1&query=${q(n)}">Bewertungen</a></div>`;
