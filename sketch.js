let classifier;
let iornMan;
let lable = "Loading...";
let video;

function setup() {
  createCanvas(windowWidth, windowHeight);
  const { imageClassifier } = ml5;
  classifier = imageClassifier("https://teachablemachine.withgoogle.com/models/stXCS4g72/", { flipped: true });
  iornMan = loadImage("./wallpaperflare.com1.jpg");

  video = createCapture(VIDEO, { flipped: true });
  video.size(400, 300);
  video.hide();

  classifier.classifyStart(video, getClassification);
}

function getClassification(result) {
  console.log(result);
  lable = result[0].label;
}

function draw() {
  background(0);
  if (lable === "Air Pod") {
    fill(255, 215, 0);
    rect(0, 0, width, height);
  }
  image(video, 0, 0, width / 2, height / 2);
  noFill();
  stroke(0, 255, 0);
  rect(windowWidth * 0.5, windowHeight * 0.5 + 100, 400, 50);
  textSize(20);
  fill(0, 255, 0);
  text(lable, windowWidth * 0.5 + 80, windowHeight * 0.5 + 135);
}
