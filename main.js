document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.background = "linear-gradient(to bottom right, #f5af19, #f12711)";

let container = document.createElement("div");
container.style.display = "flex";
container.style.gap = "20px";
container.style.padding = "20px 30px";
container.style.background = "orange";
container.style.borderRadius = "10px";
container.style.boxShadow = "0 0 30px rgba(0,0,0,0.3)";

function createBox(label) {
    let box = document.createElement("div");
    box.style.background = "#222";
    box.style.color = "white";
    box.style.padding = "20px";
    box.style.borderRadius = "10px";
    box.style.textAlign = "center";
    box.style.minWidth = "100px";
    box.style.boxShadow = "0 4px 10px rgba(0,0,0,0.5)";

    let timeSpan = document.createElement("span");
    timeSpan.textContent = "00";
    timeSpan.style.fontSize = "40px";
    timeSpan.style.fontWeight = "bold";

    let textLabel = document.createElement("p");
    textLabel.textContent = label;
    textLabel.style.margin = "5px 0 0";
    textLabel.style.fontSize = "14px";

    box.appendChild(timeSpan);
    box.appendChild(textLabel);
    container.appendChild(box);

    return timeSpan;
}

let hoursEl = createBox("Hours");
let minutesEl = createBox("Minutes");
let secondsEl = createBox("Seconds");

function updateTime() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    if (hours < 10) hours = "0" + hours;
    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;

    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;
}

setInterval(updateTime, 1000);
updateTime();

document.body.appendChild(container);