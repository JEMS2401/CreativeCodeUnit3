CloudX = 750
CloudX2 = 1680
CloudChange = 10

RunnerX = 750
RunnerY = 507

RunnerDisappear = 0

ActionJump = false
ActionLeft = false
ActionRight = false
ActionSwing = false


JumpChange = 25
DodgeChange = 25

GameOverCheck = false
Invincibility = false
ShieldOpacity = 0


AirProjectileY = -2000
AirProjectileX = 750
AirProjectileY2 = -2000
AirProjectileX2 = 750
AirProjectileChange = 10
let APRandomX = ['450', '750', '750', '1050'];

BGAppleX = 268
BGAppleY = 60
BGAppleReset = false

FloorSpikeX = 4000
FloorSpikeChange = 10

WallX = -100
DodgeChangeWall = 5

ScoreValue = 0
ScoreChange = 0.2

DifficultyValue = 0
DifficultyCount = 0
DifficultyChange = 1


//Randomness to the Obstacle's Spawn Positions
let RandomArray = ['0', '50', '100', '150', '200', '300'];


RabbitX = 0
RabbitY = 0
RabbitGravity = 5

async function setup() {
createCanvas(1496, 812);

//No Outlines
noStroke()
  
//Rectangle Origin Point  
rectMode(CENTER)
  
  angleMode(DEGREES)
  textAlign(CENTER)

  PKMNFont = await loadFont ('./Assets/PKMN.ttf');
  DeerIdle = await loadImage ('./Assets/BG_Chara_Sprites0002.png')
  DeerThrow = await loadImage ('./Assets/BG_Chara_Sprites0003.png')
  CatIdle = await loadImage ('./Assets/BG_Chara_Sprites0004.png')
  CatPoint = await loadImage ('./Assets/BG_Chara_Sprites0005.png')
  RabbitIdle = await loadImage ('./Assets/BG_Chara_Sprites0006.png')
  RabbitJump = await loadImage ('./Assets/BG_Chara_Sprites0007.png')
  CloudSprite = await loadImage ('./Assets/Cloud_Sprite.png')

  AppleSprite = await loadImage ('./Assets/FG_Sprites0001.png')
  PaintSprite = await loadImage ('./Assets/FG_Sprites0002.png')
  RunnerIdle = await loadImage ('./Assets/FG_Sprites0003.png')
  RunnerRight = await loadImage ('./Assets/FG_Sprites0004.png')
  RunnerLeft = await loadImage ('./Assets/FG_Sprites0005.png')
  RunnerJump = await loadImage ('./Assets/FG_Sprites0006.png')
  RabbitRun = await loadImage ('./Assets/FG_Sprites0007.png')

//Sprites
DeerState = DeerThrow
CatState = CatIdle
RabbitState = RabbitIdle
RunnerState = RunnerIdle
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

//BG Characters
image(DeerState, 0, 0, 1000, 500)
image(CatState, 0, 0, 1000, 500)
image(RabbitState, RabbitX, RabbitY, 1000, 500)
image(CloudSprite, 0, 0, 1000, 500)

//Runner
fill(255,0,0, ShieldOpacity)
circle(RunnerX+5,RunnerY-40,210)
image(RunnerState, RunnerX-240, RunnerY-175+RunnerDisappear, 500, 250)

//Floor Spike
image(PaintSprite, FloorSpikeX-450, 270, 850, 500)

//Projectile from the sky
fill(0)
image(AppleSprite, AirProjectileX-428,AirProjectileY-250, 850, 500)
image(AppleSprite, AirProjectileX2-428,AirProjectileY2-250, 850, 500)

//BG Projectile
//circle(BGAppleX, BGAppleY, 20)
image(AppleSprite, BGAppleX-180, BGAppleY-100, 350, 200)

//Wall / Chaser
fill(0)
image(RabbitRun, WallX-340, 507-175, 500, 250)



//Score Counter
//Score Increasing Value
ScoreValue = ScoreValue + ScoreChange + DifficultyValue/24

push()
fill(0);
textSize(24);
textFont(PKMNFont);
//Rightside Text
text(`Score  ${int(ScoreValue)}`, 1400, 50)
text(`Difficulty  ${int(DifficultyValue)}`, 1400, 100)
//Leftside Text
text('Press Left and Right to Dodge', 140, 700)
text('Press Up to Jump', 100, 725)
text('Press R to Reset', 100, 750)
text('Press F to Toggle Invincibility', 148, 775)
text('Press G to Increase the Difficulty. Things change at certain values!', 276, 800)
pop()



//Movement happens when the Key is Pressed
if (ActionJump == true) {

RunnerY = RunnerY - JumpChange
JumpChange = JumpChange - 1
RunnerState = RunnerJump
}

//Resets the variables when back in default position
if (JumpChange < -25 && ActionJump == true) {
  RunnerY = 507
  JumpChange = 25
  ActionJump = false
  RunnerState = RunnerIdle
}

//Dodge Left
if (ActionLeft == true) {

RunnerX = RunnerX - DodgeChange
DodgeChange = DodgeChange - 1
RunnerState = RunnerLeft
}


if (DodgeChange < -25 && ActionLeft == true) {
  RunnerX = 750
  DodgeChange = 25
  ActionLeft = false
  RunnerState = RunnerIdle
}

//Dodge Right
if (ActionRight == true) {

RunnerX = RunnerX + DodgeChange
DodgeChange = DodgeChange - 1
RunnerState = RunnerRight
}


if (DodgeChange < -25 && ActionRight == true) {
  RunnerX = 750
  DodgeChange = 25
  ActionRight = false
  RunnerState = RunnerIdle
}


//Air Projectile Code
AirProjectileY = AirProjectileY + AirProjectileChange + DifficultyValue*.25


if (AirProjectileY > 2000 && GameOverCheck == false && DifficultyValue < 5) {
AirProjectileY = -50 - random(RandomArray)
AirProjectileX = 750
}
if (AirProjectileY > 2000 && GameOverCheck == false && DifficultyValue > 4) {
AirProjectileY = -50 - random(RandomArray)
AirProjectileX = random(APRandomX)
}
if (AirProjectileY > 2000 && GameOverCheck == true) {
AirProjectileY = -100
  AirProjectileChange = 0
}

//Activating the Gameover condition if the Runner and Projectile's Y values are close enough, and the Runner is not dodging left or right
if (AirProjectileY > RunnerY-30 && AirProjectileY < RunnerY+30 && AirProjectileX > RunnerX-30 && AirProjectileX < RunnerX+30 && Invincibility == false) {
GameOverCheck = true
}


//Air Projectile Code2
if (DifficultyValue > 12 || GameOverCheck == true) {
AirProjectileY2 = AirProjectileY2 + AirProjectileChange + DifficultyValue*.25


if (AirProjectileY2 > 2000 && GameOverCheck == false) {
AirProjectileY2 = -50 - random(RandomArray)*2
AirProjectileX2 = random(APRandomX)
}
if (AirProjectileY2 > 2000 && GameOverCheck == true) {
AirProjectileY2 = -100
  AirProjectileChange = 0
}


//Activating the Gameover condition if the Runner and Projectile's Y values are close enough, and the Runner is not dodging left or right
if (AirProjectileY2 > RunnerY-30 && AirProjectileY2 < RunnerY+30 && AirProjectileX2 > RunnerX-30 && AirProjectileX2 < RunnerX+30 && Invincibility == false) {
GameOverCheck = true
}
}





//Floor Spike Code
FloorSpikeX = + FloorSpikeX - FloorSpikeChange - DifficultyValue*.5

if (FloorSpikeX < -300 && GameOverCheck == false) {
FloorSpikeX = 3000 - random(RandomArray)
}

//Gameover Condition
if (FloorSpikeX > RunnerX-10 && FloorSpikeX < RunnerX+50 && ActionJump == false && Invincibility == false) {
GameOverCheck = true
}



//Wall Code. Continuously Moving after Difficulty 6
if (DifficultyValue > 6 && ActionLeft == false && ActionRight == false) {
WallX = WallX + 0.5 + DifficultyValue*0.05
DodgeChangeWall = 5
}
//if you dodge left, it gets faster
if (DifficultyValue > 6 && ActionLeft == true) {
WallX = WallX + DodgeChangeWall + DifficultyValue*0.05

DodgeChangeWall = DodgeChangeWall - 0.1
}

//If you dodge right, it slows down
if (DifficultyValue > 6 && ActionRight == true && WallX > -100) {
WallX = WallX - 2 - DodgeChangeWall

DodgeChangeWall = DodgeChangeWall - 0.1
}


//Gameover condition if they get within the Runner's X value
if (WallX > RunnerX && ActionJump == false && Invincibility == false) {
GameOverCheck = true
}



//BGCharacter Animations
//Deer Throwing Apples
if (AirProjectileY > 1500 && GameOverCheck == false) {
DeerState = DeerThrow
BGAppleReset = true
}

if (AirProjectileY < 0 && AirProjectileY > -300) {
DeerState = DeerIdle
BGAppleReset = false
}

if (AirProjectileY2 > 1500 && GameOverCheck == false) {
DeerState = DeerThrow
BGAppleReset = true
}

if (AirProjectileY2 < 0 && AirProjectileY2 > -300) {
DeerState = DeerIdle
BGAppleReset = false
}

//AppleProjectile
BGAppleX = BGAppleX + 3
BGAppleY = BGAppleY - 8
if (BGAppleReset == true && AirProjectileY > 1500 && AirProjectileY < 1520) {
BGAppleX = 268
BGAppleY = 60
}
if (BGAppleReset == true && AirProjectileY2 > 1500 && AirProjectileY2 < 1520) {
BGAppleX = 268
BGAppleY = 60
}

//Cat Creating Painttraps
if (FloorSpikeX < 2000 && FloorSpikeX > 1000 && GameOverCheck == false) {
CatState = CatPoint
}

if (FloorSpikeX < 1000 && GameOverCheck == false) {
CatState = CatIdle
}


//Rabbit Jumping Off Cloud
if (DifficultyValue > 6) {
RabbitGravity = RabbitGravity - 1
RabbitState = RabbitJump
RabbitX = RabbitX - 10
RabbitY = RabbitY - RabbitGravity
}


//Speed Increasing!!
DifficultyCount = DifficultyCount + DifficultyChange
if (DifficultyCount == 500) {
  DifficultyValue = DifficultyValue + 1
  DifficultyCount = 0
}


//Gameover Script
if (GameOverCheck == true) {
RunnerDisappear = 1000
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
if (Invincibility == true) {
ShieldOpacity = 0
Invincibility = false
}
else {
ShieldOpacity = 100
Invincibility = true
}
}

if (key === 'g') {
DifficultyValue = DifficultyValue + 1
}

//Reset Key
  if (key === 'r') {
    RunnerDisappear = 0
    GameOverCheck = false
    CloudChange = 10
    AirProjectileX = 750
    AirProjectileY = -2000
    AirProjectileX2 = 750
    AirProjectileY2 = -2000
    AirProjectileChange = 10
    FloorSpikeX = 4000
    FloorSpikeChange = 10
    ScoreValue = 0
    ScoreChange = 0.2
    DifficultyValue = 0
    DifficultyChange = 1
    DifficultyCount = 0
    WallX = -100
  
  DeerState = DeerIdle
  CatState = CatIdle
  RabbitState = RabbitIdle
  RabbitX = 0
  RabbitY = 0
  RabbitGravity = 5
}
}
