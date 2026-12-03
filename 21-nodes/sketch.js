
let nodes = [];

class MovingPoint {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 15;
    this.xTime = random(1000);
    this.yTime = random(1000);
    this.deltaTime = 0.05;
    this.speed = 5;
    this.color = color(random(255), random(255), random(255));
    this.reach = 150;
    this.maxRadius = 50;
    this.minRadius = 50;
  }

  display() {
    noStroke();
    fill(this.color);
    circle(this.x, this.y, this.radius*2);
  }

  update() {
    this.move();
    this.wrapAroundScreen();
    this.mouseNear();
  }

  move() {
    let dx = noise(this.xTime);
    let dy = noise(this.yTime);

    dx = map(dx, 0, 1, -this.speed, this.speed);
    dy = map(dy, 0, 1, -this.speed, this.speed);

    this.x += dx;
    this.y += dy;

    this.xTime += this.deltaTime;
    this.yTime += this.deltaTime;
  }

  wrapAroundScreen() {
    if (this.x < 0) {
      this.x += width;
    }
    if (this.x > width) {
      this.x -= width;
    }
    if (this.y < 0) {
      this.y += height;
    }
    if (this.y > height) {
      this.y -= height;
    }
  }

  connectTo(nodesArray) {
    for (let otherNode of nodesArray){
      if (this !== otherNode) {
        let distanceApart = dist(this.x, this.y, otherNode.x, otherNode.y);
        if (distanceApart < this.reach) {
          stroke(this.color);
          line(this.x, this.y, otherNode.x, otherNode.y);
        }
      }
    }
  }

  mouseNear() {
    let distanceApart = dist(this.x, this.y, mouseX, mouseY);
    if (distanceApart < this.reach) {
      let theSize = map(distanceApart, 0, this.reach, this.minRadius, this.maxRadius);
      this.radius = theSize;
    }
    else {
      this.radius = this.minRadius;
    }
  }
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);

  for (let node of nodes) {
    node.update();
    node.connectTo(nodes);
  }
  for (let node of nodes) {
    node.display();
  }
  
}

function mousePressed() {
  let somePoint = new MovingPoint(mouseX, mouseY);
  nodes.push(somePoint);
}
