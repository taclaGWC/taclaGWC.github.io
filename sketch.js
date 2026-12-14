let capture;
let img;
let taken = false;
let pix = false;
let pixs = 5;
let prevPixs;
let pixelationLevel;
let prevScore = 0;
let scoreCounter = 0;
/*
let currentSec;
let secondCounter = 0;
*/

function setup() {
  let canvas = createCanvas(300, 300);
  canvas.parent('left');
  describe("A webcam that captures a  photo on mouse press, then pixelates on a second mouse press");
  
  canvas.mouseClicked(capturePhoto);
  
  capture = createCapture(VIDEO, {flipped: true});
  capture.size(640, 480);
  capture.hide();
}

function draw() {
  background(220);

  if(totalScore > 0) {
    pix = true;
  }

  if(img) {
    if(pix) {
      prevScore = scoreCounter;
      scoreCounter = floor(map(totalScore, 0, 100, 1, 10));
      if(scoreCounter != prevScore) {
        pixs = 5 + scoreCounter;
      }
      pixelate(pixs);
    }
    else {
      image(img, 0, 0, 300, 300, 80, 80, 300, 300, COVER);
    }
  }
  else {
    image(capture, 0, 0, 300, 300, 80, 80, 300, 300, COVER);
  }
}

function capturePhoto() {
    if(taken == false) {
    img = createImage(capture.width, capture.height);
    img.copy(capture, 0, 0, capture.width, capture.height, 0, 0, img.width, img.height);
    redraw();
    taken = true;
  }
}


function pixelate(pixelationLevel) {
  img.loadPixels();
  noStroke();

  for(let x = 0; x < width; x += pixelationLevel) {
    for(let y = 0; y < height; y += pixelationLevel) {
      let i = (x+80 + (y + 80) * img.width) * 4;

      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      let a = img.pixels[i + 3];

      fill(r, g, b, a);
      square(x, y, pixelationLevel);
    }
  }
}
