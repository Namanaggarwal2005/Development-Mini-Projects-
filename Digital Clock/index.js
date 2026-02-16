function updateTime() {
const now = new Date();

let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();


let period = "AM";
if (hours >= 12) {
  period = "PM";
}

if (hours === 0) {
  hours = 12;
} else if (hours > 12) {
  hours = hours - 12;
}

if (hours < 10) {
  hours = "0" + hours;
}

if (minutes < 10) {
  minutes = "0" + minutes;
}

if (seconds < 10) {
  seconds = "0" + seconds;
}

document.getElementById("time").innerText =
  hours + ":" + minutes + ":" + seconds + " " + period;

}

// run immediately
updateTime();

// update every 1 second
setInterval(()=>{
    updateTime();
}, 1000);
