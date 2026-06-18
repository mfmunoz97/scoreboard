let homeScoreEl = document.getElementById("home-score-counter")

let guestScoreEl = document.getElementById("guest-score-counter")

let homeScore = 0

function add1home() {
    homeScore += 1
    homeScoreEl.textContent = homeScore
}

function add2home() {
    homeScore += 2
    homeScoreEl.textContent = homeScore
}

function add3home() {
    homeScore += 3
    homeScoreEl.textContent = homeScore
}

let guestScore = 0 

function add1guest() {
    guestScore += 1
    guestScoreEl.textContent = guestScore
}

function add2guest() {
    guestScore += 2
    guestScoreEl.textContent= guestScore
}

function add3guest() {
    guestScore += 3
    guestScoreEl.textContent = guestScore
}

function reset() {
    guestScore = 0
    guestScoreEl.textContent = guestScore
    homeScore = 0
    homeScoreEl.textContent = homeScore
    }