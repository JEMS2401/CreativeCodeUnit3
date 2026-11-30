CloudX = 750
CloudX2 = 1680
CloudChange = 10

RunnerX = 750
RunnerY = 407

RunnerOpacity = 255

ActionJump = false
ActionLeft = false
ActionRight = false
ActionSwing = false


JumpChange = 25
DodgeChange = 25

GameOverCheck = false


AirProjectileY = -30

async function setup() {
createCanvas(1500, 815);

//No Outlines
noStroke()
  
//Rectangle Origin Point  
rectMode(CENTER)
  
  angleMode(DEGREES)
  textAlign(CENTER)

}


function draw() {
//BG
background(135, 206, 235);

//Scrolling Clouds
fill(255)
ellipse(CloudX, 480, 100, 75)
ellipse(CloudX-30, 500, 230, 150)
ellipse(CloudX+40, 470, 230, 180)
ellipse(CloudX+90, 450, 230, 190)
ellipse(CloudX+110, 500, 270, 190)

ellipse(CloudX2, 480, 100, 75)
ellipse(CloudX2-30, 500, 230, 150)
ellipse(CloudX2+40, 470, 230, 180)
ellipse(CloudX2+90, 450, 230, 190)
ellipse(CloudX2+110, 500, 270, 190)



CloudX = CloudX - CloudChange
CloudX2 = CloudX2 - CloudChange

if (CloudX < -380) { 
CloudX = 1680
}

if (CloudX2 < -380) { 
CloudX2 = 1680
}

//Grass

push()
rectMode(CORNER)
  // Light Green
fill(73,236,114)
rect(0, 515, 1500, 400)

// Mid Green
fill(29,145,58)
rect(0, 550, 1500, 400)

// Dark Green
fill(18,94,37)
rect(0, 600, 1500, 400)
pop()


//Projectile from the sky
fill(0)
circle(750,AirProjectileY,70)


//Runner
fill(255,0,0, RunnerOpacity)
circle(RunnerX,RunnerY+100,30)






//Movement happens when the Key is Pressed
if (ActionJump == true) {

RunnerY = RunnerY - JumpChange
JumpChange = JumpChange - 1
}

//Resets the variables when back in default position
if (JumpChange < -25 && ActionJump == true) {
  RunnerY = 407
  JumpChange = 25
  ActionJump = false
}

//Dodge Left
if (ActionLeft == true) {

RunnerX = RunnerX - DodgeChange
DodgeChange = DodgeChange - 1
}


if (DodgeChange < -25 && ActionLeft == true) {
  RunnerX = 750
  DodgeChange = 25
  ActionLeft = false
}

//Dodge Right
if (ActionRight == true) {

RunnerX = RunnerX + DodgeChange
DodgeChange = DodgeChange - 10
}


if (DodgeChange < -25 && ActionRight == true) {
  RunnerX = 750
  DodgeChange = 25
  ActionRight = false
}


//Air Projectile
AirProjectileY = AirProjectileY + 1


if (AirProjectileY == 2000) {
AirProjectileY = -30
}


//Activating the Gameover condition
if (AirProjectileY == RunnerY && RunnerX == 750) {
GameOverCheck = true
}


//Gameover Script
if (GameOverCheck == true) {
RunnerOpacity = 0
CloudChange = 0
GameOverCheck = false
}

}

//Key Press Function
function keyPressed() {
  if (key === 'c' && ActionLeft === false && ActionRight === false) {
ActionJump = true
  }

  if (key === 'v' && ActionRight === false && ActionJump === false) {
ActionLeft = true
  }

    if (key === 'b' && ActionJump === false && ActionLeft === false) {
ActionRight = true
  }

  if (key === 'f') {
GameOverCheck = true
}

  if (key === 'r') {
    RunnerOpacity = 255
    GameOverCheck = false
    CloudChange = 10
}
}