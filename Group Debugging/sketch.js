var rotateNum = 0;
var circleSize = 120;
var circleColor = '#3ED85C';
var circleColoralt1 = '#3ed8a9';
var circleColoralt2 = '#5c3ed8';
var backgroundColor = '#011B1E';

function setup() {
  var canvas = createCanvas(400, 400);
  canvas.parent('sketch-holder');
  angleMode(DEGREES);
  noStroke();
}

function draw() {
   background(backgroundColor);
  circleLayer(circleColoralt1, 1.25);
  circleLayer(circleColor, 1);
  circleLayer(circleColoralt2, 0.75);
  
  rotateNum = rotateNum + 1;
}

function circleLayer(c, aug) {
  fill(c);
  push();
  translate(width/2, height/2);
  rotate(rotateNum);
  ellipse(50,50,circleSize*aug);
  ellipse(-50,50,circleSize*aug);
  ellipse(-50,-50,circleSize*aug);
  ellipse(50,-50,circleSize*aug);
  pop();
  
  push();
  translate(width/2, height/2);
  rotate(-rotateNum);
  ellipse(50,50,circleSize*aug);
  ellipse(-50,50,circleSize*aug);
  ellipse(-50,-50,circleSize*aug);
  ellipse(50,-50,circleSize*aug);
  pop();
}