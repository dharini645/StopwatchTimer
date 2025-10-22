const data = document.getElementById("sum");
const lapList = document.getElementById("lapList");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");

let seconds = 0, minutes = 0, hours = 0;
let interval = null;

function updateDisplay() {
    let h = hours.toString().padStart(2, "0");
    let m = minutes.toString().padStart(2, "0");
    let s = seconds.toString().padStart(2, "0");
    data.innerHTML = `${h}:${m}:${s}`;
}

function startStop() {
    if(interval) return; // prevent multiple intervals
    btn1.style.backgroundColor = "green";
    btn2.style.backgroundColor = "";
    btn3.style.backgroundColor = "";
    interval = setInterval(() => {
        seconds++;
        if(seconds === 60){ seconds = 0; minutes++; }
        if(minutes === 60){ minutes = 0; hours++; }
        updateDisplay();
    }, 1000);
}

function pause() {
    btn1.style.backgroundColor = "";
    btn2.style.backgroundColor = "red";
    clearInterval(interval);
    interval = null;
}

function reset() {
    btn3.style.backgroundColor = "yellow";
    clearInterval(interval);
    interval = null;
    seconds = 0; minutes = 0; hours = 0;
    updateDisplay();
    lapList.innerHTML = "";
    btn1.style.backgroundColor = "";
    btn2.style.backgroundColor = "";
}

function lap() {
    const li = document.createElement("li");
    li.textContent = data.innerHTML;
    lapList.appendChild(li);
}
