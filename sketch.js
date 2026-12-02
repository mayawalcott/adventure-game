let scream;
let prevRoom = 1;
let room2Img;
let room3Img;
let room4Img;
let room5Img;
let room5lose;
let room6Img;
let room7Img;
let room8Img;
let flashStart = -1000;
let ghost;
let x = 500;
let room = 1;
let bgsound;
let hasKey = false;
let canMove = true;
let musicPlaying = false;

async function setup() {
  createCanvas(600, 400);
  textAlign(CENTER, CENTER);
  bgsound = await loadSound("bgsound.mp3");
  scream = await loadSound("wilhelm.mp3");
  room2Img = await loadImage("room2.jpg");
  room3Img = await loadImage("room3.jpg");
  room4Img = await loadImage("room4.jpg");
  room5Img = await loadImage("room5.webp");
  room5lose = await loadImage("room5lose.jpg");
  room6Img = await loadImage("room6.jpg");
  room7Img = await loadImage("room7.png");
  room8Img = await loadImage("room8.jpg");
  ghost = await loadImage("ghost.png");
}

function draw() {
  //ROOM 1
  if (room != prevRoom){
    flashStart = millis();
    playScream(room);
    prevRoom = room;
  }
  if (room == 1){
      background(0);
  
  let size = 50;

  for (let x = 0; x < width; x = x + size) {
    for (let y = 0; y < height; y = y + size) {

      if ((x / size + y / size) % 2 == 0) {
        fill(20);
      } else {
        fill(50);
      }

      rect(x, y, size, size);

    }
  }
  fill(255);
  textSize(35);
  text("Welcome to Choices!", width / 2, 120);
  textSize(18);
  textLeading(30);
  text("You find yourself trapped inside a dark, unfamiliar house. \nThe only way forward is to keep moving ...\n\n Press (→) to continue", width / 2, 220);
    image(ghost, x, 300, 80, 80);
    x--;
  }
  

  // ROOM 2
  if (room == 2){
    if (room2Img){
      image(room2Img, 0, 0, width, height);
    } else {
      background(30, 30, 30);
    }

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(20);
    textLeading(30);
    text("A storm rages outside and the power suddenly goes out.\n Do you check on the breaker panel\n or continue through the dark?\n\n (↓) Generator \n(←) Ignore the Generator", width / 2, 200);    
  }

  // ROOM 3
  if (room == 3){
    if (room3Img){
      image(room3Img, 0, 0, width, height);
    } else {
      background(211, 211, 211);
    }
    
    fill(150);
    textSize(20);
    textLeading(30);
    textAlign(CENTER, CENTER);
    text("You reset the breaker panel and the lights flicker back on. \n Two doors appear: 'FAKE EXIT' and 'REAL EXIT.'\n Beside the panel is a key with a note that reads:\n\n trust the key and take the FAKE EXIT.\nFAKE EXIT(←)\n REAL EXIT(→)", width / 2, 170);

    textSize(14);
    if (hasKey){
      fill(255);
      text("You collected the key.", width / 2, 345);
    } else {
      fill(255);
      text("Press K to collect the key", width / 2, 345);
    }
  }

  // ROOM 4
  if (room == 4){
    if (room4Img){
      image(room4Img, 0, 0, width, height);
    } else {
    background(139);
    }
    textSize(20);
    textLeading(30);
    fill(255);
    textAlign(CENTER, CENTER);
    text("You continue through the dark and miss a step. \n After catching yourself, you notice a door at the end of the hallway!\n Do you try to open it?\n\nOpen the door (↓) Turn around (↑)\n", width / 2, 200);
  }
  
  // Movement 
  if (room == 4 && keyIsDown(DOWN_ARROW)){
    room = 7;
  }

  if (room == 4 && keyIsDown(UP_ARROW)){
    room = 8;
  }


  // ROOM 5
  if (room == 5){
  if (hasKey){
    if (room5Img){
      image(room5Img, 0, 0, width, height);
    } else {
      background(116, 166, 98);
    }

    fill(255);
    textSize(20);
    textLeading(30);
    textAlign(CENTER, CENTER);
    text("The key fits in the lock.\nYou turn it and the door opens to the outside.\nYou escaped!\n\nPlay Again (↑)", width / 2, 200);
  
  } else {
    if (room5lose){
      image(room5lose, 0, 0, width, height);
    } else {
      background(80, 0, 0);
    }

    fill(255);
    textSize(20);
    textLeading(30);
    textAlign(CENTER, CENTER);
    text("You found the exit, but the door is locked. \nYou search your pockets, but you don't have a key. \n The hallway disappears behind you.\nYou are trapped!\n\nPlay Again (↑)", width / 2, 200); 
  }
}

// ROOM 6
if (room == 6){
  if (room6Img){
    image(room6Img, 0, 0, width, height);
  } else {
    background(238, 75, 43);
  }
    
    fill(255);
    textSize(20);
    textLeading(30);
    textAlign(CENTER, CENTER);
    if (hasKey){
      text("The key does not fit in the door.\nNo matter how hard you try, it stays locked.\nYou turn around, but all the other doors have disappeared.\nThere is no way out.\n\nPlay Again (←)", width / 2, 200);
    } else {
      text("You try pulling on the handle, but the door stays locked.\nYou have no key to try.\nYou turn around, but all the other doors have disappeared.\nThere is no way out.\n\nPlay Again (←)", width / 2, 200);
    }
  }
  
  if (room == 7){
    if (room7Img){
      image(room7Img, 0, 0, width, height);
    } else {
      background(80, 0, 0);
    }

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(18);
    textLeading(30);
    text("You open the door and take a step forward.\n There is no floor on the other side.\n\nPlay Again (←)", width / 2, 200);
  }

  if (room == 8){
    if (room8Img){
      image(room8Img, 0, 0, width, height);
    } else {
      background(211, 211, 211);
    }

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(20);
    textLeading(30);
    text("You decide not to open the door and head back. \n Eventually, you find yourself in front of two doors.\n One is labeled 'FAKE EXIT.' \nThe other is labeled 'REAL EXIT.' \n (←) FAKE EXIT\n (→) REAL EXIT", width / 2, 200);
  }

    if (millis() - flashStart < 120){
      noStroke();
      fill(255, 100);
      rect(0, 0, width, height);
    } //end of if

fill(255);

// allow another choice after key is released
if (!keyIsPressed){
  canMove = true;
}

// handles one choice until the key is released!
if (keyIsPressed && canMove){
  canMove = false;

  if (room == 1){
    if (key == "ArrowRight"){
      room = 2;
    }
  }

  else if (room == 2){
    if (key == "ArrowDown"){
      room = 3;
    } else if (key == "ArrowLeft"){
      room = 4;
    }
  }

  else if (room == 3){
    if (key == "k" || key == "K"){
      hasKey = true;
    } else if (key == "ArrowLeft"){
      room = 5;
    } else if (key == "ArrowRight"){
      room = 6;
    }
  }

  else if (room == 4){
    if (key == "ArrowDown"){
      room = 7;
    } else if (key == "ArrowUp"){
      room = 8;
    }
  }

  else if (room == 5){
    if (key == "ArrowUp"){
      hasKey = false;
      room = 1;
    }
  }

  else if (room == 6){
    if (key == "ArrowLeft"){
      hasKey = false;
      room = 1;
    }
  }

  else if (room == 7){
    if (key == "ArrowLeft"){
      hasKey = false;
      room = 1;
    }
  }

  else if (room == 8){
    if (key == "ArrowLeft"){
      room = 5;
    } else if (key == "ArrowRight"){
      room = 6;
    }
  }
}

} //end of draw!

async function keyPressed(){
  if (!musicPlaying && bgsound){
    await userStartAudio();
    bgsound.play();
    musicPlaying = true;
  } 
    return false;
}

function playScream(newRoom){
  let badResults = [5, 6, 7];

  if (badResults.includes(newRoom) && scream){
    scream.play();
  }
}