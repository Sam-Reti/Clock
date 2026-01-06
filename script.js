let hrs = document.getElementById("hrs");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

setInterval(() => {
  let currentTime = new Date();

  let hours = currentTime.getHours();

  if (hours > 12) {
    hours = hours - 12;
  } else {
    hours = hours;
  }

  hrs.innerHTML = (hours < 10 ? "0" : "") + hours;
  min.innerHTML =
    (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
  sec.innerHTML =
    (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();
}, 1000);
