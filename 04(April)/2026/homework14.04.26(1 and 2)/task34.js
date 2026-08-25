const clock = {
  hours: 20,
  minutes: 30,
  seconds: 45,

  showTime() {
    const h = String(this.hours).padStart(2, "0");
    const m = String(this.minutes).padStart(2, "0");
    const s = String(this.seconds).padStart(2, "0");

    alert(`${h}:${m}:${s}`);
  },

  normalizeTime() {
    let totalSeconds =
      this.hours * 3600 +
      this.minutes * 60 +
      this.seconds;

    totalSeconds = totalSeconds % 86400;

    this.hours = Math.floor(totalSeconds / 3600);
    this.minutes = Math.floor((totalSeconds % 3600) / 60);
    this.seconds = totalSeconds % 60;
  },

  addHours(value) {
    this.hours += value;
    this.normalizeTime();
  },

  addMinutes(value) {
    this.minutes += value;
    this.normalizeTime();
  },

  addSeconds(value) {
    this.seconds += value;
    this.normalizeTime();
  }
};

document.querySelector("#showTime").addEventListener("click", function () {
  clock.showTime();
});

document.querySelector("#addSeconds").addEventListener("click", function () {
  clock.addSeconds(30);
  clock.showTime();
});

document.querySelector("#addMinutes").addEventListener("click", function () {
  clock.addMinutes(40);
  clock.showTime();
});

document.querySelector("#addHours").addEventListener("click", function () {
  clock.addHours(5);
  clock.showTime();
});

