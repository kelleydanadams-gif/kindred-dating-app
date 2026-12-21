const people=[{name:"Maya",age:29,place:"12 miles away",about:"Weekend hiker, amateur baker, and believer that the best dates involve laughing until your cheeks hurt.",tags:["Outdoors","Coffee","Live music"],letter:"M"},{name:"Jordan",age:32,place:"8 miles away",about:"Design-minded homebody who loves trying new restaurants and planning spontaneous little adventures.",tags:["Design","Foodie","Travel"],letter:"J"},{name:"Alex",age:27,place:"5 miles away",about:"Bookshop browser, dog person, and enthusiastic beginner at pretty much every hobby.",tags:["Books","Dogs","Art"],letter:"A"}];const connectionStatus=document.querySelector("#connection-status");
async function checkKindredConnection(){
  if(!connectionStatus)return;
  const config=window.KINDRED_SUPABASE;
  if(!config?.url||!config?.publishableKey){
    connectionStatus.textContent="Kindred database connection is not configured yet.";
    return;
  }
  try{
    const response=await fetch(config.url+"/rest/v1/todos?select=id,title&limit=1",{
      headers:{apikey:config.publishableKey,Authorization:"Bearer "+config.publishableKey}
    });
    if(!response.ok)throw new Error("Service returned "+response.status);
    await response.json();
    connectionStatus.textContent="Kindred database connected ✓";
    connectionStatus.classList.add("connected");
  }catch(error){
    connectionStatus.textContent="Database connection needs configuration. "+error.message;
  }
}
checkKindredConnection();
const profiles=document.querySelector("#profiles");profiles.innerHTML=people.map(p=>'<article class="person"><div class="portrait">'+p.letter+'</div><div class="person-info"><h3>'+p.name+', '+p.age+'</h3><small>'+p.place+'</small><p>'+p.about+'</p><div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join("")+'</div><div class="person-actions"><button class="like" onclick="this.textContent=this.textContent===\'♡ Like\'?\'♥ Liked\':\'♡ Like\'">♡ Like</button><button onclick="alert(\'Messaging will be available when secure accounts and chat are connected.\')">Say hello ↗</button></div></div></article>').join("");document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.view==="discover")document.querySelector("#content").scrollIntoView({behavior:"smooth"});else alert(b.dataset.view[0].toUpperCase()+b.dataset.view.slice(1)+" is planned for the next build stage.");}));document.querySelector("#profileBtn").onclick=()=>document.querySelector("#signup").showModal();document.querySelector("#join").onclick=e=>{const v=document.querySelector("#dob").value;if(!v){e.preventDefault();return}const age=(Date.now()-new Date(v).getTime())/31557600000;if(age<18){e.preventDefault();alert("Kindred is for adults 18 and older.");}};if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));