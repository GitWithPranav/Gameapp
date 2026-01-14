const maxRounds = 5
const requiredWins = 3
let round = 1
let p1Score = 0, p2Score = 0
let p1Choice = null, p2Choice = null

const roundEl = document.getElementById('round')
const scoreEl = document.getElementById('score')
const roundResultEl = document.getElementById('round-result')
const nextBtn = document.getElementById('next-round')
const resetBtn = document.getElementById('reset')

const p1Section = document.getElementById('player1')
const p2Section = document.getElementById('player2')

const choices = ['rock','paper','scissors']

const icons = {
  rock: `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="currentColor" d="M45.6 18.2c3.6 1.8 6.1 5.2 6.8 9.4.9 5.7-1.9 11.6-6.1 15.2-1.6 1.2-3.5 2.2-5.6 2.6-3 0.6-6.1-0.1-8.8-1.6-2.3-1.3-4.3-3.1-6.7-4.1-3.7-1.6-8.1-0.8-11.1-3.5-3.8-3.6-3.1-9.9-1.2-14.2 2.7-6 9.4-10 15.7-9.6 3.8.2 7.6 1.2 11 2.8z"/>
    </svg>
  `,
  paper: `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="14" y="10" width="36" height="44" rx="3" ry="3" fill="currentColor"/>
      <path d="M42 10v12h12" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="2"/>
    </svg>
  `,
  scissors: `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M18 18c4 4 10 10 16 16"/>
        <path d="M18 46c4-4 10-10 16-16"/>
        <circle cx="18" cy="18" r="6" fill="currentColor"/>
        <circle cx="18" cy="46" r="6" fill="currentColor"/>
      </g>
    </svg>
  `
}

function updateUI(){
  roundEl.textContent = `Round: ${round} / ${maxRounds}`
  scoreEl.textContent = `Player 1: ${p1Score} — Computer: ${p2Score}`

  const p1Span = p1Section.querySelector('.picked-val')
  const p2Span = p2Section.querySelector('.picked-val')

  if(p1Choice) { p1Span.innerHTML = icons[p1Choice]; p1Span.className = 'picked-val p1' }
  else { p1Span.textContent = '—'; p1Span.className = 'picked-val' }

  if(p2Choice) { p2Span.innerHTML = icons[p2Choice]; p2Span.className = 'picked-val p2' }
  else { p2Span.textContent = '—'; p2Span.className = 'picked-val' }
}

function decide(a,b){
  if(a===b) return 0
  if(a==='rock' && b==='scissors') return 1
  if(a==='paper' && b==='rock') return 1
  if(a==='scissors' && b==='paper') return 1
  return 2
}

function endGame(winner){
  if(winner===0) roundResultEl.textContent = 'Game ended in a tie.'
  else roundResultEl.textContent = `Game Over — ${winner===1? 'Player 1' : 'Computer'} wins!`
  disablePlayerChoices(true)
  nextBtn.disabled = true
}

function disablePlayerChoices(state){
  p1Section.querySelectorAll('.choice').forEach(b=>b.disabled = state)
}

function randomComputerPick(){
  return choices[Math.floor(Math.random()*choices.length)]
}

function handleRoundResult(){
  const res = decide(p1Choice,p2Choice)
  let text = ''
  if(res===0){
    text = `Round ${round}: Tie.`
  } else if(res===1){
    p1Score++
    text = `Round ${round}: Player 1 wins!`
  } else {
    p2Score++
    text = `Round ${round}: Computer wins!`
  }

  // display result text and both picks as icons
  const leftIcon = icons[p1Choice] || ''
  const rightIcon = icons[p2Choice] || ''
  roundResultEl.innerHTML = `${text}<div class="round-picks">${leftIcon}<span class="vs">vs</span>${rightIcon}</div>`
  updateUI()

  if(p1Score>=requiredWins) return endGame(1)
  if(p2Score>=requiredWins) return endGame(2)

  if(round >= maxRounds){
    if(p1Score>p2Score) endGame(1)
    else if(p2Score>p1Score) endGame(2)
    else endGame(0)
    return
  }

  nextBtn.disabled = false
}

function resetGame(){
  round = 1; p1Score = 0; p2Score = 0; p1Choice = null; p2Choice = null
  roundResultEl.textContent = 'Make a selection to play the round.'
  disablePlayerChoices(false)
  nextBtn.disabled = true
  updateUI()
}

// populate buttons with icons and wire player choice
document.querySelectorAll('.choice').forEach(btn=>{
  const key = btn.dataset.choice
  if(icons[key]) btn.innerHTML = icons[key]
  // accessibility and hint
  btn.setAttribute('title', key.charAt(0).toUpperCase()+key.slice(1))
  btn.setAttribute('aria-label', key)
})

document.querySelectorAll('#player1 .choice').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    if(p1Choice) return
    p1Choice = btn.dataset.choice
    btn.parentElement.querySelectorAll('.choice').forEach(b=>b.disabled=true)
    // computer picks immediately
    p2Choice = randomComputerPick()
    updateUI()
    handleRoundResult()
  })
})

nextBtn.addEventListener('click', ()=>{
  round++
  p1Choice = null; p2Choice = null
  p1Section.querySelectorAll('.choice').forEach(b=>b.disabled=false)
  roundResultEl.textContent = 'Make a selection to play the round.'
  nextBtn.disabled = true
  updateUI()
})

resetBtn.addEventListener('click', ()=>resetGame())

updateUI()
const maxRounds = 5
const requiredWins = 3
let round = 1
let p1Score = 0, p2Score = 0
let p1Choice = null, p2Choice = null

const roundEl = document.getElementById('round')
const scoreEl = document.getElementById('score')
const roundResultEl = document.getElementById('round-result')
const nextBtn = document.getElementById('next-round')
const resetBtn = document.getElementById('reset')

const p1Section = document.getElementById('player1')
const p2Section = document.getElementById('player2')

const choices = ['rock','paper','scissors']

const icons = {
  rock: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="36" r="14" fill="currentColor"/></svg>`,
  paper: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="12" width="28" height="40" rx="3" ry="3" fill="currentColor"/></svg>`,
  scissors: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M20 20 L44 44 M44 20 L20 44" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`
}

function updateUI(){
  roundEl.textContent = `Round: ${round} / ${maxRounds}`
  scoreEl.textContent = `Player 1: ${p1Score} — Computer: ${p2Score}`

  const p1Span = p1Section.querySelector('.picked-val')
  const p2Span = p2Section.querySelector('.picked-val')

  if(p1Choice) { p1Span.innerHTML = icons[p1Choice]; p1Span.className = 'picked-val p1' }
  else { p1Span.textContent = '—'; p1Span.className = 'picked-val' }

  if(p2Choice) { p2Span.innerHTML = icons[p2Choice]; p2Span.className = 'picked-val p2' }
  else { p2Span.textContent = '—'; p2Span.className = 'picked-val' }
}

function decide(a,b){
  if(a===b) return 0
  if(a==='rock' && b==='scissors') return 1
  if(a==='paper' && b==='rock') return 1
  if(a==='scissors' && b==='paper') return 1
  return 2
}

function endGame(winner){
  if(winner===0) roundResultEl.textContent = 'Game ended in a tie.'
  else roundResultEl.textContent = `Game Over — ${winner===1? 'Player 1' : 'Computer'} wins!`
  disablePlayerChoices(true)
  nextBtn.disabled = true
}

function disablePlayerChoices(state){
  p1Section.querySelectorAll('.choice').forEach(b=>b.disabled = state)
}

function randomComputerPick(){
  return choices[Math.floor(Math.random()*choices.length)]
}

function handleRoundResult(){
  const res = decide(p1Choice,p2Choice)
  if(res===0){
    roundResultEl.textContent = `Round ${round}: Tie.`
  } else if(res===1){
    p1Score++
    roundResultEl.textContent = `Round ${round}: Player 1 wins!`
  } else {
    p2Score++
    roundResultEl.textContent = `Round ${round}: Computer wins!`
  }
  updateUI()

  if(p1Score>=requiredWins) return endGame(1)
  if(p2Score>=requiredWins) return endGame(2)

  if(round >= maxRounds){
    if(p1Score>p2Score) endGame(1)
    else if(p2Score>p1Score) endGame(2)
    else endGame(0)
    return
  }

  nextBtn.disabled = false
}

function resetGame(){
  round = 1; p1Score = 0; p2Score = 0; p1Choice = null; p2Choice = null
  roundResultEl.textContent = 'Make a selection to play the round.'
  disablePlayerChoices(false)
  nextBtn.disabled = true
  updateUI()
}

// populate buttons with icons and wire player choice
document.querySelectorAll('.choice').forEach(btn=>{
  const key = btn.dataset.choice
  if(icons[key]) btn.innerHTML = icons[key]
})

document.querySelectorAll('#player1 .choice').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    if(p1Choice) return
    p1Choice = btn.dataset.choice
    btn.parentElement.querySelectorAll('.choice').forEach(b=>b.disabled=true)
    // computer picks immediately
    p2Choice = randomComputerPick()
    updateUI()
    handleRoundResult()
  })
})

nextBtn.addEventListener('click', ()=>{
  round++
  p1Choice = null; p2Choice = null
  p1Section.querySelectorAll('.choice').forEach(b=>b.disabled=false)
  roundResultEl.textContent = 'Make a selection to play the round.'
  nextBtn.disabled = true
  updateUI()
})

resetBtn.addEventListener('click', ()=>resetGame())

updateUI()
