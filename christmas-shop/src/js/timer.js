const days_root = document.querySelector(".timer-days");
const hours_root = document.querySelector(".timer-hours");
const minutes_root = document.querySelector(".timer-minutes");
const seconds_root = document.querySelector(".timer-seconds");

export function getTimeToNewYear() {
  const now = new Date().toLocaleString("en-US", { timeZone: "Europe/Minsk" });
  const belarusTime = new Date(now);
  const newYear = new Date("2025-01-01T00:00:00-00:00");
  const diff = newYear - belarusTime;

  const days = Math.floor(diff / 1000 / 60 / 60 / 24);
  const hours = Math.floor((diff / 1000 / 60 / 60) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (days_root) {
    days_root.innerHTML = days;
    hours_root.innerHTML = hours;
    minutes_root.innerHTML = minutes;
    seconds_root.innerHTML = seconds;
  }
}

setInterval(getTimeToNewYear, 1000);
