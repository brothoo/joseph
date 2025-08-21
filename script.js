let startTime = 0;
let isRunning = false;
let interval;

const display = document.getElementById("display");
const startBtn = document.querySelector(".start");
const pauseBtn = document.querySelector(".pause");
const resetBtn = document.querySelector(".reset");

function formatTime(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10); // tampilkan 2 digit milidetik

    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");
    const formattedMilliseconds = String(milliseconds).padStart(2, "0");

    return `${formattedMinutes}:${formattedSeconds}:${formattedMilliseconds}`;
}

function updateDisplay() {
    const now = Date.now();
    const elapsed = now - startTime;
    display.textContent = formatTime(elapsed);
}

function startTimer() {
    if (!isRunning) {
        startTime = Date.now() - (parseElapsedTime() || 0);
        interval = setInterval(updateDisplay, 10);
        isRunning = true;

         startBtn.classList.add("inactive");
    }
}

function pauseTimer() {
    if (isRunning) {
        clearInterval(interval);
        isRunning = false;

         startBtn.classList.remove("inactive");
    }
}

function resetTimer() {
    clearInterval(interval);
    isRunning = false;
    display.textContent = "00:00:00";

     startBtn.classList.remove("inactive");
}

function parseElapsedTime() {
    // Ambil waktu dari display untuk resume
    const [min, sec, ms] = display.textContent.split(":").map(Number);
    return (min * 60000) + (sec * 1000) + (ms * 10);
}

// Event listeners
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
