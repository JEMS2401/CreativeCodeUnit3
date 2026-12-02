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


AirProjectileY = -2000
AirProjectileChange = 10

FloorSpikeX = 4000
FloorSpikeChange = 10

ScoreValue = 0
ScoreChange = 0.2

DifficultyValue = 1
DifficultyCount = 0
DifficultyChange = 1


async function setup() {
createCanvas(1496, 812);

//No Outlines
noStroke()
  
//Rectangle Origin Point  
rectMode(CENTER)
  
  angleMode(DEGREES)
  textAlign(CENTER)

  //PKMNFont = await loadFont ('/Assets/PKMN.ttf');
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



CloudX = CloudX - CloudChange - DifficultyValue*.5
CloudX2 = CloudX2 - CloudChange - DifficultyValue*.5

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


//Floor Spike
fill(255, 255, 0)
triangle(FloorSpikeX, 540, FloorSpikeX + 150, 540, FloorSpikeX + 75, 450)


//Projectile from the sky
fill(0)
circle(750,AirProjectileY,70)


//Runner
fill(255,0,0, RunnerOpacity)
circle(RunnerX,RunnerY+100,30)


//Score Counter
//Score Increasing Value
ScoreValue = ScoreValue + ScoreChange

push()
fill(0);
textSize(24);
//textFont(PKMNFont);
//Rightside Text
text(`Score  ${int(ScoreValue)}`, 1400, 50)
text(`DifficultyValue  ${int(DifficultyValue)}`, 1400, 100)
text(`DifficultyCount  ${int(DifficultyCount)}`, 1400, 150)
//Leftside Text
text('Press Left and Right to Dodge', 120, 50)
text('Press Up to Jump', 100, 75)
text('Press R to Reset', 100, 100)
text('Press F to Die', 100, 125)
text('Spam G if you think youre good at the game', 170, 150)
pop()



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
DodgeChange = DodgeChange - 1
}


if (DodgeChange < -25 && ActionRight == true) {
  RunnerX = 750
  DodgeChange = 25
  ActionRight = false
}


//Air Projectile Code
AirProjectileY = AirProjectileY + AirProjectileChange + DifficultyValue*.25


if (AirProjectileY > 2000 && GameOverCheck == false) {
AirProjectileY = -50
}
if (AirProjectileY > 2000 && GameOverCheck == true) {
AirProjectileY = -50
  AirProjectileChange = 0
}


//Activating the Gameover condition if the Runner and Projectile's Y values are close enough, and the Runner is not dodging left or right
if (AirProjectileY > RunnerY+73 && AirProjectileY < RunnerY+103 && ActionRight == false && ActionLeft == false) {
GameOverCheck = true
}


//Floor Spike Code
FloorSpikeX = + FloorSpikeX - FloorSpikeChange - DifficultyValue*.5

if (FloorSpikeX < -300 && GameOverCheck == false) {
FloorSpikeX = 3000
}

//Gameover Condition
if (FloorSpikeX > RunnerX-10 && FloorSpikeX < RunnerX+20 && ActionJump == false ) {
GameOverCheck = true
}



//Speed Increasing!!
DifficultyCount = DifficultyCount + DifficultyChange
if (DifficultyCount == 500) {
  DifficultyValue = DifficultyValue + 1
  DifficultyCount = 0
}


//Gameover Script
if (GameOverCheck == true) {
RunnerOpacity = 0
CloudChange = 0
FloorSpikeChange = 0
ScoreChange = 0
DifficultyValue = 0
DifficultyChange = 0
}
}




//Key Press Function
function keyPressed() {
  //Dodge Actions
  if (key === 'ArrowUp') {
ActionJump = true
  }

  if (key === 'ArrowLeft' && ActionRight === false) {
ActionLeft = true
  }

    if (key === 'ArrowRight' && ActionLeft === false) {
ActionRight = true
  }

  if (key === 'f') {
GameOverCheck = true
}

if (key === 'g') {
DifficultyValue = DifficultyValue + 10
}

//Reset Key
  if (key === 'r') {
    RunnerOpacity = 255
    GameOverCheck = false
    CloudChange = 10
    AirProjectileY = -2000
    AirProjectileChange = 10
    FloorSpikeX = 4000
    FloorSpikeChange = 10
    ScoreValue = 0
    ScoreChange = 0.2
    DifficultyChange = 1
    DifficultyCount = 0
}
}
