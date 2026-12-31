// let age = 20;
// if (age>=18){
//     console.log("Eligible to vote")
// }
// console.log(age);

// let username ="Yesharth";
// function login(){
//     console.log("Welcome " + username);
// }
// login();

// console.log("Logged Out ");

// let game = "Minecraft";
// function play() {
//   let game = "GTA 6";
//   console.log(game);
// }
// play();
// console.log(game);

class Clock {
  constructor({ template }) {
    this.template = template;
    this.timer = null;
  }
  render() {
    let date = new Date();
    let hr = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();

    if (hr < 10) {
      hr = "0" + hr;
    }
    if (min < 10) {
      min = "0" + min;
    }
    if (sec < 10) {
      sec = "0" + sec;
    }

    let output = this.template
      .replace("h", hr)
      .replace("m", min)
      .replace("s", sec);
    console.log(output);
  }

  start() {
    this.render();
    this.timer = setInterval(() => this.render(), 1000);
  }

  stop() {
    clearInterval(this.timer);
  }
}

// let clock = new Clock({ template: "h:m:s" });
// clock.start();
// clock.stop();

class extendedclock extends Clock {
  constructor({ template, precision = 1000 }) {
    super({ template });
    this.precision = precision;
  }

  start() {
    this.render();
    this.timer = setInterval(() => this.render(), this.precision);
  }
}
