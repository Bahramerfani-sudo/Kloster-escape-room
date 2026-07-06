// ---------- STATE ----------
let startTime = null;
let timerInterval = null;
let elapsedSeconds = 0;
let hintsUsed = 0;
let wrongAttempts = 0;
const HINT_PENALTY = 120; // seconds
const WRONG_PENALTY = 60; // seconds
let leaderboard = [];
let teamName = "";
let finalElapsedSeconds = 0;

const horenData = [
  {id:'vigil',   label:'Vigil',   time:'Mitternacht',    letter:'L'},
  {id:'laudes',  label:'Laudes',  time:'Morgengrauen',   letter:'A'},
  {id:'prim',    label:'Prim',    time:'ca. 6 Uhr',      letter:'B'},
  {id:'sext',    label:'Sext',    time:'Mittag',         letter:'O'},
  {id:'vesper',  label:'Vesper',  time:'Abend',          letter:'R'},
  {id:'komplet', label:'Komplet', time:'Nachtruhe',      letter:'A'}
];
const correctOrder = ['vigil','laudes','prim','sext','vesper','komplet'];
let currentOrder = [];

const memoryPairs = [
  {a:'Salbei', b:'Halsschmerzen & Wunden'},
  {a:'Kamille', b:'Entzündungen'},
  {a:'Fenchel', b:'Verdauung'},
  {a:'Ringelblume', b:'Wundheilung'},
  {a:'Baldrian', b:'Beruhigung & Schlaf'},
  {a:'Pfefferminze', b:'Kopfschmerzen'}
];
let memoryCards = [];
let flipped = [];
let matchedCount = 0;

// ---------- UTIL ----------
function formatTime(sec){
  const m = Math.floor(sec/60).toString().padStart(2,'0');
  const s = Math.floor(sec%60).toString().padStart(2,'0');
  return m+':'+s;
}
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function markSeal(n){
  document.getElementById('seal-'+n).classList.add('done');
}

// ---------- TIMER ----------
function startGame(){
  teamName = document.getElementById('teamNameInput').value.trim() || 'Unbenanntes Team';
  startTime = Date.now();
  elapsedSeconds = 0;
  hintsUsed = 0;
  wrongAttempts = 0;
  document.querySelectorAll('.seal-piece').forEach(p=>p.classList.remove('done'));
  timerInterval = setInterval(()=>{
    elapsedSeconds = Math.floor((Date.now()-startTime)/1000);
    document.getElementById('timerDisplay').textContent = formatTime(elapsedSeconds);
  },1000);
  buildHoren();
  buildMemory();
  resetHints();
  showScreen('screen-1');
}

function resetHints(){
  hintsUsed = 0;
  hintsRemainingGlobal = 3;
  [1,2,4].forEach(n=>{
    document.getElementById('hintsLeft'+n).textContent = hintsRemainingGlobal;
    document.getElementById('hintBox'+n).classList.remove('show');
  });
}

let hintsRemainingGlobal = 3;
function useHint(puzzleNum){
  if(hintsRemainingGlobal<=0) return;
  hintsRemainingGlobal--;
  hintsUsed++;
  document.getElementById('hintBox'+puzzleNum).classList.add('show');
  [1,2,4].forEach(n=>{
    const el = document.getElementById('hintsLeft'+n);
    if(el) el.textContent = hintsRemainingGlobal;
  });
}

// ---------- PUZZLE 1 ----------
function buildHoren(){
  currentOrder = shuffle(horenData.map(h=>h.id));
  renderHoren();
  document.getElementById('feedback1').textContent = '';
  document.getElementById('feedback1').className='feedback';
  document.getElementById('reveal1').innerHTML='';
}
function renderHoren(){
  const list = document.getElementById('horeList');
  list.innerHTML='';
  currentOrder.forEach((id, idx)=>{
    const h = horenData.find(x=>x.id===id);
    const li = document.createElement('li');
    li.className='hore-item';
    li.innerHTML = `<span><span class="hore-name">${h.label}</span><span class="hore-time">– ${h.time}</span></span>
      <span class="hore-controls">
        <button onclick="moveHore(${idx},-1)" ${idx===0?'disabled':''}>↑</button>
        <button onclick="moveHore(${idx},1)" ${idx===currentOrder.length-1?'disabled':''}>↓</button>
      </span>`;
    list.appendChild(li);
  });
}
function moveHore(idx, dir){
  const newIdx = idx+dir;
  if(newIdx<0 || newIdx>=currentOrder.length) return;
  [currentOrder[idx], currentOrder[newIdx]] = [currentOrder[newIdx], currentOrder[idx]];
  renderHoren();
}
function checkHoren(){
  const fb = document.getElementById('feedback1');
  const correct = currentOrder.every((id,i)=>id===correctOrder[i]);
  if(correct){
    fb.textContent = 'Die Reihenfolge ist richtig! Das Wort erscheint …';
    fb.className='feedback ok';
    const reveal = document.getElementById('reveal1');
    reveal.innerHTML='';
    correctOrder.forEach((id,i)=>{
      const h = horenData.find(x=>x.id===id);
      const tile = document.createElement('div');
      tile.className='letter-tile';
      tile.textContent = h.letter;
      reveal.appendChild(tile);
      setTimeout(()=>tile.classList.add('show'), i*150);
    });
    markSeal(1);
    setTimeout(()=>showScreen('screen-2'), 1600);
  }else{
    wrongAttempts++;
    fb.textContent = 'Noch nicht richtig – der Tag beginnt in der Nacht.';
    fb.className='feedback bad';
  }
}

// ---------- PUZZLE 2 ----------
function toggleLight(){
  const toggle = document.getElementById('lightToggle');
  const ms = document.getElementById('manuscript');
  toggle.classList.toggle('on');
  ms.classList.toggle('lit');
}
function checkAnswer2(){
  const val = document.getElementById('answer2').value.trim().toUpperCase();
  const fb = document.getElementById('feedback2');
  if(val === 'HORTUS'){
    fb.textContent = 'Richtig: HORTUS – der Garten.';
    fb.className='feedback ok';
    markSeal(2);
    setTimeout(()=>showScreen('screen-3'), 900);
  }else{
    wrongAttempts++;
    fb.textContent = 'Das ist noch nicht das gesuchte Wort.';
    fb.className='feedback bad';
  }
}

// ---------- PUZZLE 3 ----------
function buildMemory(){
  let cards = [];
  memoryPairs.forEach((p,i)=>{
    cards.push({pair:i, text:p.a, id:'a'+i});
    cards.push({pair:i, text:p.b, id:'b'+i});
  });
  memoryCards = shuffle(cards);
  flipped = [];
  matchedCount = 0;
  renderMemory();
  document.getElementById('feedback3').textContent='';
}
function renderMemory(){
  const grid = document.getElementById('memoryGrid');
  grid.innerHTML='';
  memoryCards.forEach((c, idx)=>{
    const div = document.createElement('div');
    div.className = 'memory-card hidden-face';
    div.dataset.idx = idx;
    div.textContent = '✦';
    div.onclick = ()=>flipCard(idx);
    grid.appendChild(div);
  });
}
function flipCard(idx){
  const cardEls = document.querySelectorAll('.memory-card');
  const cardEl = cardEls[idx];
  if(cardEl.classList.contains('matched') || cardEl.classList.contains('flipped')) return;
  if(flipped.length>=2) return;
  cardEl.classList.remove('hidden-face');
  cardEl.classList.add('flipped');
  cardEl.textContent = memoryCards[idx].text;
  flipped.push(idx);
  if(flipped.length===2){
    const [i1,i2] = flipped;
    if(memoryCards[i1].pair === memoryCards[i2].pair){
      setTimeout(()=>{
        cardEls[i1].classList.add('matched');
        cardEls[i2].classList.add('matched');
        matchedCount++;
        flipped=[];
        if(matchedCount === memoryPairs.length){
          document.getElementById('feedback3').textContent = 'Alle Kräuter zugeordnet! Das Wort SCRIPTORIUM erscheint auf dem letzten Umschlag.';
          document.getElementById('feedback3').className='feedback ok';
          markSeal(3);
          setTimeout(()=>showScreen('screen-4'), 1400);
        }
      }, 500);
    }else{
      setTimeout(()=>{
        cardEls[i1].classList.remove('flipped');
        cardEls[i1].classList.add('hidden-face');
        cardEls[i1].textContent='✦';
        cardEls[i2].classList.remove('flipped');
        cardEls[i2].classList.add('hidden-face');
        cardEls[i2].textContent='✦';
        flipped=[];
      }, 800);
    }
  }
}

// ---------- PUZZLE 4 ----------
function checkAnswer4(){
  const val = document.getElementById('answer4').value.trim().toUpperCase();
  const fb = document.getElementById('feedback4');
  if(val === 'PAX ET VERITAS'){
    fb.textContent = 'Das Siegel bricht …';
    fb.className='feedback ok';
    markSeal(4);
    finishGame();
  }else{
    wrongAttempts++;
    fb.textContent = 'Das ist nicht die richtige Schlussformel.';
    fb.className='feedback bad';
  }
}

// ---------- RESULT ----------
function finishGame(){
  clearInterval(timerInterval);
  const hintPenalty = hintsUsed * HINT_PENALTY;
  const wrongPenalty = wrongAttempts * WRONG_PENALTY;
  finalElapsedSeconds = elapsedSeconds + hintPenalty + wrongPenalty;
  document.getElementById('resultTeamName').textContent = teamName;
  document.getElementById('rawTime').textContent = formatTime(elapsedSeconds);
  document.getElementById('hintsUsedDisplay').textContent = hintsUsed;
  document.getElementById('hintPenaltyDisplay').textContent = formatTime(hintPenalty);
  document.getElementById('wrongUsedDisplay').textContent = wrongAttempts;
  document.getElementById('wrongPenaltyDisplay').textContent = formatTime(wrongPenalty);
  document.getElementById('finalTime').textContent = formatTime(finalElapsedSeconds);
  document.getElementById('addBoardBtn').disabled = false;
  setTimeout(()=>showScreen('screen-result'), 800);
}

function addToLeaderboard(){
  leaderboard.push({name: teamName, time: finalElapsedSeconds});
  leaderboard.sort((a,b)=>a.time-b.time);
  renderLeaderboard();
  document.getElementById('addBoardBtn').disabled = true;
  openLeaderboard();
}

function renderLeaderboard(){
  const body = document.getElementById('leaderboardBody');
  if(leaderboard.length===0){
    body.innerHTML = '<tr><td colspan="3" style="color:#8a7a5c;">Noch kein Team eingetragen.</td></tr>';
    return;
  }
  body.innerHTML = leaderboard.map((t,i)=>`
    <tr class="${i===0?'rank-1':''}">
      <td>${i+1}</td><td>${t.name}</td><td>${formatTime(t.time)}</td>
    </tr>`).join('');
}

function openLeaderboard(){ document.getElementById('leaderboardOverlay').classList.add('active'); }
function closeLeaderboard(){ document.getElementById('leaderboardOverlay').classList.remove('active'); }

function resetGame(){
  document.getElementById('teamNameInput').value='';
  document.getElementById('answer2').value='';
  document.getElementById('answer4').value='';
  hintsRemainingGlobal = 3;
  document.getElementById('timerDisplay').textContent = '00:00';
  showScreen('screen-intro');
}
