// Ball OOP Demo

class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dx = random(-7.5, 7.5);
    this.dy = random(-7.5, 7.5);
    this.radius = random(15, 40);
    this.r = random(255);
    this.g = random(255);
    this.b = random(255);
  }

  display() {
    noStroke();
    fill(this.r, this.g, this.b);
    circle(this.x, this.y, this.radius*2);
  }

  move() {
    this.x += this.dx;
    this.y += this.dy;

    if (this.x >= width + this.radius) {
      this.x = 0 - this.radius;
    }
    else if (this.x <= 0 - this.radius) {
      this.x = width + this.radius;
    }
    else if (this.y >= height + this.radius) {
      this.y = 0 - this.radius;
    }
    else if (this.y <= 0 - this.radius) {
      this.y = height + this.radius;
    }
  }

  bounce(otherBall) {
    let radiiSum = this.radius + otherBall.radius;
    let distanceApart = dist(this.x, this.y, otherBall.x, otherBall.y);
    if (radiiSum >= distanceApart) {
      let tempX = this.dx;
      let tempY = this.dy;

      this.dx = otherBall.dx;
      this.dy = otherBall.dy;

      otherBall.dx = tempX;
      otherBall.dy = tempY;
      
    }
  }
}

let ballArray = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  for (let theBall of ballArray) {
    theBall.move();
    for (let otherBall of ballArray) {
      if (theBall !== otherBall) {
        theBall.bounce(otherBall);
      }
    }
    theBall.display();
    
  }
}

function mousePressed() {
  let someBall = new Ball(mouseX, mouseY);
  ballArray.push(someBall);
}
