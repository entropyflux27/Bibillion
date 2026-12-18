/* BI-BILLION game engine — vanilla JS, no dependencies */
"use strict";
const $ = id => document.getElementById(id);
const ROUND_SECONDS = 15, ROUND_SIZE = 7;
// After deploying your Cloudflare Worker, paste its URL below.
// Example: https://bibillion-ai.YOUR-SUBDOMAIN.workers.dev
const AI_ENDPOINT = "https://bibillion-ai.entropy-flux27.workers.dev/";
let mode = "daily", set = [], round = [], index = 0, score = 0;
let timer = null, startedAt = 0, remaining = ROUND_SECONDS, locked = false, muted = false, audio = null;
let dailyKey = dateKey();

function dateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function prettyDate(key){return new Date(key+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});}
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function shuffled(items,random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function makeSet(){if(mode==="daily"){const seed=Number(dailyKey.replaceAll("-",""));return shuffled(questions,rng(seed)).slice(0,ROUND_SIZE);}return shuffled(questions).slice(0,ROUND_SIZE);}
function normalize(raw){
 return raw.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
 .replace(/[’‘`]/g,"'").replace(/&/g," and ").replace(/[^\p{L}\p{N}\s']/gu," ")
 .replace(/\b(book of|the)\b/g," ").replace(/['"]/g,"").replace(/\s+/g," ").trim();
}
function levenshtein(a,b){
 if(a===b)return 0;if(!a)return b.length;if(!b)return a.length;
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const cur=[i];for(let j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur;}return prev[b.length];
}
function typoLimit(candidate){
 const n=candidate.replace(/\s/g,"").length;
 if(n>=7)return 2;
 if(n>=4)return 1;
 return 0;
}
function matchAnswer(question,raw){
 const input=normalize(raw);if(!input)return null;
 const entries=question.answers.map(item=>({item,names:[item.answer,...(item.aliases||[])]}));
 for(const entry of entries)for(const name of entry.names)if(input===normalize(name))return {...entry.item,matchedBy:"exact"};
 // Fuzzy matching is conservative and only accepts a unique best canonical/alias candidate.
 let best=null,bestDistance=Infinity,tied=false;
 for(const entry of entries)for(const name of entry.names){
  const candidate=normalize(name), limit=typoLimit(candidate);
  if(!limit)continue;
  const distance=levenshtein(input,candidate);
  if(distance<=limit){
   if(distance<bestDistance){best={...entry.item,matchedBy:"fuzzy"};bestDistance=distance;tied=false;}
   else if(distance===bestDistance && best && best.answer!==entry.item.answer)tied=true;
  }
 }
 return best&&!tied?best:null;
}
function tier(n){if(n>=90)return"BI-BILLION!";if(n>=70)return"RARE";if(n>=35)return"UNCOMMON";return n>0?"COMMON":"NO SCORE";}
function message(n){if(n>=90)return"A remarkable deep cut. You found one of the rarest answers.";if(n>=70)return"An uncommon answer. Excellent biblical recall.";if(n>=35)return"Not the first answer most people think of. Nicely done.";if(n>0)return"A familiar answer, but it counts.";return"No score this round.";}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
function sound(kind){if(muted)return;try{audio ||= new(window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume();const osc=audio.createOscillator(),gain=audio.createGain();osc.connect(gain);gain.connect(audio.destination);const now=audio.currentTime;osc.type="sine";osc.frequency.setValueAtTime(kind==="good"?660:kind==="rare"?880:260,now);osc.frequency.exponentialRampToValueAtTime(kind==="bad"?180:kind==="rare"?1320:990,now+.16);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.08,now+.015);gain.gain.exponentialRampToValueAtTime(.0001,now+.22);osc.start(now);osc.stop(now+.23);}catch(e){/* Audio is an optional enhancement. */}}
function start(){
 dailyKey=dateKey();set=makeSet();round=[];index=0;score=0;
 $("live-score").textContent="000";$("mode-label").textContent=mode==="daily"?"DAILY CHALLENGE":"UNLIMITED PRACTICE";
 show("game-screen");loadQuestion();
}
function loadQuestion(){
 clearInterval(timer);locked=false;remaining=ROUND_SECONDS;startedAt=performance.now();
 const q=set[index];$("question-number").textContent=String(index+1).padStart(2,"0");
 $("question-progress-fill").style.width=((index+1)/ROUND_SIZE*100)+"%";
 $("question-category").textContent=q.category;$("question-prompt").textContent=q.prompt;
 $("question-content").style.display="block";$("answer-form").style.display="block";$("round-result").classList.remove("visible","high");
 $("answer-input").value="";$("character-count").textContent="0 / 80";setMessage("Press Enter to submit.","");
 $("timer-fill").classList.remove("urgent");renderTimer();$("answer-input").disabled=false;$("submit-button").disabled=false;
 $("answer-input").focus({preventScroll:true});
 timer=setInterval(()=>{remaining=Math.max(0,ROUND_SECONDS-(performance.now()-startedAt)/1000);renderTimer();if(remaining<=0)finish(null,"TIME UP");},50);
}
function renderTimer(){$("timer-text").textContent=remaining.toFixed(1);$("timer-fill").style.width=(remaining/ROUND_SECONDS*100)+"%";$("timer-fill").classList.toggle("urgent",remaining<=5);}
function setMessage(text,kind){$("input-message").textContent=text;$("input-message").className=kind||"";}
function invalid(message="Not recognized—try again!"){
 const wrap=$("input-wrap");wrap.classList.remove("invalid");void wrap.offsetWidth;wrap.classList.add("invalid");
 setMessage(message,"error");$("answer-input").focus();$("answer-input").select();
 setTimeout(()=>wrap.classList.remove("invalid"),420);sound("bad");
}
async function verifyWithAI(question, raw){
 if(!AI_ENDPOINT || AI_ENDPOINT.includes("PASTE_CLOUDFLARE")){
  throw new Error("AI is not connected yet.");
 }
 const payload={
  category:question.category,
  prompt:question.prompt,
  answer:raw,
  options:question.answers.map(a=>({answer:a.answer,aliases:a.aliases||[],score:a.score}))
 };
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),8500);
 try{
  const response=await fetch(AI_ENDPOINT,{
   method:"POST",headers:{"Content-Type":"application/json"},
   body:JSON.stringify(payload),signal:controller.signal
  });
  if(!response.ok)throw new Error("AI service returned "+response.status);
  const data=await response.json();
  if(!data.accepted)return null;
  return {
   answer:data.answer||raw,
   score:Number.isFinite(data.score)?data.score:35,
   matchedBy:"ai"
  };
 } finally {clearTimeout(timeout);}
}
async function submitGuess(){
 if(locked)return;
 const raw=$("answer-input").value.trim();
 const local=matchAnswer(set[index],raw);
 if(local){finish(local,local.matchedBy==="fuzzy"?"ANSWER ACCEPTED · SPELLING CORRECTED":"ANSWER ACCEPTED");return;}
 if(!raw){invalid("Enter an answer first.");return;}
 $("submit-button").disabled=true;
 $("answer-input").disabled=true;
 setMessage("Checking with Bible AI…","");
 try{
  const ai=await verifyWithAI(set[index],raw);
  if(locked)return; // Timer may have ended while AI was checking.
  if(ai){
   finish(ai,"AI VERIFIED");
  }else{
   $("submit-button").disabled=false;$("answer-input").disabled=false;
   invalid("AI couldn't verify that answer. Try another.");
  }
 }catch(error){
  if(locked)return;
  $("submit-button").disabled=false;$("answer-input").disabled=false;
  invalid("AI unavailable — try another answer or check your connection.");
 }
}
function finish(match,status){
 if(locked)return;locked=true;clearInterval(timer);
 const q=set[index],points=match?match.score:0;score+=points;
 round.push({question:q,guess:$("answer-input").value.trim(),match,status,points});
 $("live-score").textContent=String(score).padStart(3,"0");
 $("question-content").style.display="none";$("answer-form").style.display="none";
 $("round-result").classList.add("visible");$("round-result").classList.toggle("high",points>=90);
 $("result-status").textContent=status;$("round-score").textContent=String(points).padStart(2,"0");
 $("result-tier").textContent=tier(points);$("result-message").textContent=message(points);
 $("correct-answer").textContent=match?`Accepted: ${esc(match.answer)}${match.matchedBy==="fuzzy"?" · spelling corrected":match.matchedBy==="ai"?" · AI verified":""}`:"No accepted answer this round.";
 const rarest=[...q.answers].sort((a,b)=>b.score-a.score)[0];
 $("best-possible").innerHTML=`Best possible answer<strong>${esc(rarest.answer)} · ${rarest.score} points</strong>`;
 $("next-button").innerHTML=index===ROUND_SIZE-1?"View final breakdown <span>→</span>":"Next prompt <span>→</span>";
 sound(points>=90?"rare":match?"good":"bad");
}
function finalRank(n){if(n>=630)return"BI-BILLION!";if(n>=490)return"RARE";if(n>=245)return"UNCOMMON";return"COMMON";}
function renderResults(){
 show("results-screen");$("share-date").textContent=mode==="daily"?prettyDate(dailyKey):"PRACTICE MODE";
 $("final-score").textContent=String(score).padStart(3,"0");$("final-tier").textContent=finalRank(score);
 $("share-grid").innerHTML=round.map((r,i)=>`<div><b>${String(r.points).padStart(2,"0")}</b><span>ROUND ${i+1}</span></div>`).join("");
 $("answer-review").innerHTML=round.map((r,i)=>{
  const rarest=[...r.question.answers].sort((a,b)=>b.score-a.score)[0];
  const accepted=r.match?`${esc(r.match.answer)} — ${r.points} pts (${tier(r.points)})${r.match.matchedBy==="ai"?" · AI verified":""}`:"No accepted answer — 0 pts";
  return `<div class="review-row"><div><div class="review-prompt">${i+1}. ${esc(r.question.prompt)}</div><div class="review-answer">Your answer: ${accepted}<br>Rarest possible: ${esc(rarest.answer)} — ${rarest.score} pts</div></div><div class="review-score">${String(r.points).padStart(2,"0")}<small>RARITY</small></div></div>`;
 }).join("");
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelectorAll(".mode-option").forEach(btn=>btn.addEventListener("click",()=>{mode=btn.dataset.mode;document.querySelectorAll(".mode-option").forEach(b=>b.classList.toggle("selected",b===btn));}));
$("start-button").addEventListener("click",start);
$("answer-input").addEventListener("input",()=>{$("character-count").textContent=$("answer-input").value.length+" / 80";if($("input-message").classList.contains("error"))setMessage("Press Enter to submit.","");});
$("answer-form").addEventListener("submit",e=>{e.preventDefault();submitGuess();});
$("next-button").addEventListener("click",()=>{if(!locked)return;if(++index>=ROUND_SIZE)renderResults();else loadQuestion();});
$("mute-button").addEventListener("click",()=>{muted=!muted;$("mute-button").textContent=muted?"Sound: Off":"Sound: On";$("mute-button").setAttribute("aria-pressed",String(muted));if(!muted)sound("good");});
$("copy-button").addEventListener("click",async()=>{
 const blocks=round.map(r=>r.points>=90?"🟨":r.points>=70?"🟩":r.points>=35?"🟫":r.points>0?"⬜":"⬛").join("");
 const share=`📖 BI-BILLION — ${mode==="daily"?"DAILY CHALLENGE":"PRACTICE"}\n${prettyDate(dailyKey)}\n🏆 ${score}/700 · ${finalRank(score)}\n${blocks}\nCan you beat my biblical obscurity?`;
 try{if(navigator.clipboard&&isSecureContext)await navigator.clipboard.writeText(share);else{const t=document.createElement("textarea");t.value=share;document.body.append(t);t.select();if(!document.execCommand("copy"))throw Error();t.remove();}$("copy-feedback").textContent="Results copied."; }
 catch{$("copy-feedback").textContent="Clipboard unavailable here. Try HTTPS or localhost.";}
});
$("again-button").addEventListener("click",start);$("home-button").addEventListener("click",()=>show("home-screen"));
$("today-date").textContent=prettyDate(dailyKey);
