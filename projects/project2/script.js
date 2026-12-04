let table;
let Frequency = [];
let Departures = [];
let DailyTotalDepartures = [];
let video;
let line2 = '#e20a16';
let line5 = '#734522';
let line7 = '#000000';
let line9 = '#12296f';
let line11 = '#00892f';
let line13 = '#ffcc00';
let vbzBlue = '#019ee0';
//defined rectangle parameters for later reuse of rectangles
let cornerRadius = 40;
let cornerRadius2 = 80;
let animatedCounter = 0;

async function setup() {
    createCanvas(windowWidth, windowHeight);
    
    //CSV components
    table = await loadTable('paradeplatz_simple.csv', ",", "header");

    for(let row = 0; row < table.getRowCount(); row++) {
      Frequency.push(table.getNum(row, "Frequency"));
      Departures.push(table.getNum(row, "Departures"));
      DailyTotalDepartures.push(table.getNum(row, "DailyTotalDepartures"));
    }

  //video components
  video = createVideo(['Paradeplatz.mp4']);
  video.volume(0)
  video.loop();
  video.hide();
  
  // Live API added with AI
  loadDepartures();
  setInterval(loadDepartures, 30000);
}

//Depatures of trams at stop (function)
function displayTotalDepartures() {

  // Animated counter
  animatedCounter = lerp(animatedCounter, DailyTotalDepartures[0], 0.03);

  // Primary text
  noStroke();
  fill(255);
  textFont('Helvetica');
  textStyle(BOLD);
  textSize(200);
  textAlign(RIGHT, CENTER);

  text(round(animatedCounter), width - 55, height - 180);

  // Secondary text
  textSize(30);
  textStyle(NORMAL);

  text('Total daily departures', width - 55, height - 55);
}

//Line display function to draw the rectangles with numbers for each line
function lineDisplay(rectY, colors, label) {
    
    //Box (top left corner)
  fill(colors);
  rect(55, rectY, 280, 80, cornerRadius);

  //Text
  noStroke();
  fill(255);
  textSize(40);
  textFont('Helvetica Bold');
  textAlign(CENTER, CENTER);
  text(label, 55 + 280 / 2, rectY + 80 / 2);
  
}

//Function for CSV data display
function displayData(rectY, frequency, departures) {
  // Box
  noStroke();
  fill(0, 200);
  rect(55, rectY, 800, 80, cornerRadius);

  // Primary text
  fill(255);
  textSize(30);
  textFont('Helvetica');
  textStyle(BOLD);
  textAlign(LEFT, CENTER);

  text(frequency + ' min', 400, rectY + 25);
  text(departures, 600, rectY + 25);

  // Secondary text
  fill(255, 160);
  textSize(16);
  textStyle(NORMAL);

  text('Average frequency', 400, rectY + 57);
  text('Trams per day', 600, rectY + 57);
}

//Function for Hover
function hoverLine(rectY) {
  return mouseX >= 55 &&
         mouseX <= 55 + 280 &&
         mouseY >= rectY &&
         mouseY <= rectY + 80;
}

//executing lineDisplay function for each line with their respective colors and numbers
function draw() {
  image(video, 0, 0, width, height);
  //filter(BLUR, 4);

  if (hoverLine(200)) {
    displayData(200, Frequency[0], Departures[0]);
  }

  else if (hoverLine(320)) {
    displayData(320, Frequency[1], Departures[1]);
  }

  else if (hoverLine(440)) {
    displayData(440, Frequency[2], Departures[2]);
  }

  else if (hoverLine(560)) {
    displayData(560, Frequency[3], Departures[3]);
  }

  else if (hoverLine(680)) {
    displayData(680, Frequency[4], Departures[4]);
  }

  else if(hoverLine(800)) {
    displayData(800, Frequency[5], Departures[5]);
  }

  //Permanent display of lines
  lineDisplay(200, line2, '2');
  lineDisplay(320, line5, '5');
  lineDisplay(440, line7, '7');
  lineDisplay(560, line9, '9');
  lineDisplay(680, line11, '11');
  lineDisplay(800, line13, '13');
  

  //Paradeplatz text
  noStroke()
  fill(vbzBlue);
  rect(width - 600 - 55, 40, 600, 120, cornerRadius2);
  fill(255);
  textSize(60);
  textFont('Helvetica Bold');
  textAlign(CENTER, CENTER);
  text('Paradeplatz', width - 55 - 600 / 2, 100);
  // Permanent display of total departures
  displayTotalDepartures();

  // Live departure board
  displayLiveDepartures();
  fill(255);
}

//Live API added with AI
let liveDepartures = [];

let apiURL = 'https://transport.opendata.ch/v1/stationboard?station=Z%C3%BCrich%2C%20Paradeplatz&limit=10&transportations%5B%5D=tram';

async function loadDepartures() {
  try {
    let data = await loadJSON(apiURL);

    liveDepartures = data.stationboard;

  }
  catch (error) {
  }
}

function displayLiveDepartures() {
  push();

  // Local variables
  let boardWidth = 600;
  let boardHeight = 360;
  let boardX = width - boardWidth - 55;
  let boardY = 200;

  // Background
  noStroke();
  fill(10);
  rect(boardX, boardY, boardWidth, boardHeight, 10);

  // Display title
  fill('#FFD258');
  textFont('monospace');
  textStyle(NORMAL);
  textSize(24);
  textAlign(LEFT, CENTER);

  text('Next Depatures', boardX + 25, boardY + 30);

  // Departure rows
  for (let i = 0; i < min(liveDepartures.length, 6); i++) {

    let departure = liveDepartures[i];
    let posY = boardY + 85 + i * 45;

    let line = departure.number;
    let destination = departure.to;

    let departureTime =
      departure.stop.prognosis?.departure ||
      departure.stop.departure;

    let minutes = max(0, ceil(
      (new Date(departureTime).getTime() - Date.now()) / 60000
    ));

    // Line number
    textAlign(LEFT, CENTER);
    text(line, boardX + 25, posY);

    // Destination
    text(destination, boardX + 90, posY);

    // Minutes until departure
    textAlign(RIGHT, CENTER);
    text(minutes + "'", boardX + boardWidth - 25, posY);
  }

  pop();
}