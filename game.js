/* BIBILLION GAME ENGINE — vanilla JavaScript */
"use strict";
const $ = id => document.getElementById(id);
const screens = ["home-screen", "game-screen", "results-screen"].map($);
const DAILY_LENGTH = 7, ROUND_TIME = 15;
let dailyQuestions = [], currentQuestion = 0, totalScore = 0, roundResults = [];
let timerInterval = null, timeLeft = ROUND_TIME, roundFinished = false, gameDate = "";

function localDateKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
}
function formatDate(key) {
  return new Date(key+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});
}
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
}
function createDailyQuestions() {
  const random = seededRandom(Number(gameDate.replaceAll("-","")));
  const pool = [...questions];
  for (let i=pool.length-1;i>0;i--) { const j=Math.floor(random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
  return pool.slice(0,DAILY_LENGTH);
}
function normalizeAnswer(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/&/g,"and").replace(/[^a-z0-9]/g,"");
}
function editDistance(a,b) {
  let prev = Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const row=[i];
    for(let j=1;j<=b.length;j++) row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    prev=row;
  }
  return prev[b.length];
}
function findAnswer(question,input) {
  const typed=normalizeAnswer(input);
  if(!typed) return null;
  for(const item of question.answers){
    for(const name of [item.answer,...(item.aliases||[])]){
      const candidate=normalizeAnswer(name);
      if(typed===candidate) return item;
      // Conservative typo tolerance: one edit for names of 5+ characters.
      if(typed.length>=5 && candidate.length>=5 && editDistance(typed,candidate)<=1) return item;
    }
  }
  return null;
}
function getTier(score) {
  if(score>=90) return "BI-BILLION!";
  if(score>=70) return "RARE";
  if(score>=35) return "UNCOMMON";
  if(score>0) return "COMMON";
  return "NO SCORE";
}
function getTierDescription(score) {
  if(score>=90) return "Extraordinarily obscure. That is a deep-cut Bible answer.";
  if(score>=70) return "A rare answer. You know the details beyond the familiar stories.";
  if(score>=35) return "A less obvious answer. Nicely done.";
  if(score>0) return "A familiar answer, but a valid one.";
  return "No points this round. There is always more to discover.";
}
function showScreen(target) {
  screens.forEach(s=>s.classList.remove("active"));
  $(target).classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}
function startGame() {
  gameDate=localDateKey();
  dailyQuestions=createDailyQuestions();
  currentQuestion=0; totalScore=0; roundResults=[];
  $("live-score").textContent="000";
  showScreen("game-screen");
  loadQuestion();
}
function loadQuestion() {
  clearInterval(timerInterval);
  roundFinished=false; timeLeft=ROUND_TIME;
  const q=dailyQuestions[currentQuestion];
  $("question-number").textContent=String(currentQuestion+1).padStart(2,"0");
  $("question-progress-fill").style.width=((currentQuestion+1)/DAILY_LENGTH*100)+"%";
  $("question-category").textContent=q.category;
  $("question-prompt").textContent=q.prompt;
  $("question-content").style.display="block";
  $("question-content").style.animation="none"; void $("question-content").offsetWidth; $("question-content").style.animation="";
  $("answer-form").style.display="block"; $("skip-button").style.display="block";
  $("round-result").classList.remove("visible","high-score");
  $("answer-input").value=""; $("character-count").textContent="0 / 60";
  $("submit-button").disabled=false;
  updateTimer();
  timerInterval=setInterval(()=>{
    timeLeft=Math.max(0,timeLeft-0.1); updateTimer();
    if(timeLeft<=0) finishRound(null,"TIME UP");
  },100);
  $("answer-input").focus();
}
function updateTimer() {
  $("timer-fill").style.width=(timeLeft/ROUND_TIME*100)+"%";
  $("timer-fill").classList.toggle("urgent",timeLeft<=5);
  $("timer-text").textContent=timeLeft.toFixed(1);
}
$("answer-input").addEventListener("input",()=>{$("character-count").textContent=$("answer-input").value.length+" / 60";});
function finishRound(match,status) {
  if(roundFinished) return;
  roundFinished=true; clearInterval(timerInterval);
  const q=dailyQuestions[currentQuestion], points=match?match.score:0;
  totalScore+=points;
  roundResults.push({question:q.prompt,category:q.category,input:$("answer-input").value.trim(),answer:match?match.answer:null,points,status,tier:getTier(points)});
  $("live-score").textContent=String(totalScore).padStart(3,"0");
  $("question-content").style.display="none"; $("answer-form").style.display="none"; $("skip-button").style.display="none";
  $("round-result").classList.add("visible");
  $("round-result").classList.toggle("high-score",points>=90);
  $("result-status").textContent=status;
  $("result-status").style.color=match?"var(--green)":"var(--red)";
  $("round-score").textContent=String(points).padStart(2,"0");
  $("result-tier").textContent=getTier(points);
  $("result-message").textContent=getTierDescription(points);
  $("correct-answer").textContent=match?"Accepted answer: "+match.answer:
    status==="TIME UP"?"Time ran out. No answer was recorded.":status==="SKIPPED"?"You skipped this question.":"Your answer: "+($("answer-input").value.trim()||"—");
  $("next-button").innerHTML=currentQuestion===DAILY_LENGTH-1?"See final results <span>→</span>":"Next question <span>→</span>";
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function finalTier(score) {
  if(score>=630) return "BI-BILLION!";
  if(score>=490) return "RARE";
  if(score>=245) return "UNCOMMON";
  return "COMMON";
}
function finalMessage(score) {
  if(score>=630) return "Extraordinary. Your answers reached the rarest corners of biblical knowledge.";
  if(score>=490) return "Impressive. You know far more than the familiar stories.";
  if(score>=245) return "A strong foundation. Keep exploring the details and stories of Scripture.";
  return "Every great journey begins somewhere. Keep reading, keep learning, and come back tomorrow.";
}
function showResults() {
  clearInterval(timerInterval); showScreen("results-screen");
  $("share-date").textContent=formatDate(gameDate);
  $("final-score").textContent=String(totalScore).padStart(3,"0");
  $("final-tier").textContent=finalTier(totalScore);
  $("share-grid").innerHTML=roundResults.map((r,i)=>`<div class="share-item"><strong>${String(r.points).padStart(2,"0")}</strong><span>Q${i+1}</span></div>`).join("");
  $("final-message").textContent=finalMessage(totalScore);
  $("answer-review").innerHTML=roundResults.map((r,i)=>`<div class="review-item"><div><div class="review-question">${String(i+1).padStart(2,"0")}. ${escapeHTML(r.question)}</div><div class="review-answer">${r.answer?escapeHTML(r.answer)+" · "+r.tier:"No accepted answer"}</div></div><div class="review-score">${r.points}</div></div>`).join("");
}
$("start-button").addEventListener("click",startGame);
$("answer-form").addEventListener("submit",e=>{
  e.preventDefault(); if(roundFinished)return;
  const value=$("answer-input").value.trim(); if(!value){$("answer-input").focus();return;}
  const match=findAnswer(dailyQuestions[currentQuestion],value);
  finishRound(match,match?"ANSWER ACCEPTED":"NOT QUITE");
});
$("skip-button").addEventListener("click",()=>finishRound(null,"SKIPPED"));
$("next-button").addEventListener("click",()=>{
  if(!roundFinished)return;
  currentQuestion++;
  if(currentQuestion>=DAILY_LENGTH)showResults(); else loadQuestion();
});
$("copy-button").addEventListener("click",async()=>{
  const tiles=roundResults.map(r=>r.points>=90?"🟨":r.points>=70?"🟩":r.points>=35?"🟫":r.points>0?"⬜":"⬛").join("");
  const text=["📖 BIBILLION — DAILY BIBLE TRIVIA",formatDate(gameDate),"",`🏆 Score: ${totalScore}/700`,`✨ Rank: ${finalTier(totalScore)}`,"",tiles,"","7 questions. 15 seconds each.","Can you beat my score?","Bibillion."].join("\n");
  try{
    if(navigator.clipboard&&window.isSecureContext) await navigator.clipboard.writeText(text);
    else {
      const area=document.createElement("textarea"); area.value=text; area.style.position="fixed"; area.style.opacity="0";
      document.body.appendChild(area); area.select(); const ok=document.execCommand("copy"); area.remove(); if(!ok)throw Error("Copy failed");
    }
    $("copy-feedback").textContent="Results copied successfully!";
  }catch{$("copy-feedback").textContent="Copy was unavailable. Try opening the game over HTTPS or localhost.";}
});
$("play-again-button").addEventListener("click",()=>{
  // Replays the same daily set; this is practice and does not change the share card.
  currentQuestion=0; totalScore=0; roundResults=[]; $("live-score").textContent="000"; showScreen("game-screen"); loadQuestion();
});
$("today-date").textContent=formatDate(localDateKey());
