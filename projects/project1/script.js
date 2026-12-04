/* Project title: Rotation in our lives
Word: ROTATE
Gapping: According to the middlepoint of letter in order to make  letter turn without touching the other letters.
Typeface: Randomly spread circles around the word. Typeface should be circles
Interaction: As user comes closer to the circles with mouseX, circles start spinning or turning. 
Each letter should turn around its own axis as soon as MouseX enters the grid of corresponding letter.
*/


// IMORTANT: RUN THIS CODE IN SMALL BROWSER WINDOW, OTHERWISE IT WILL NOT WORK PROPERLY

let buffer;
let buffer2;
let angleX = 0;
let angleY = 0;
let distortion = 0;
let pulsing = false;
let pulse = 60;
let pulseAngle = 30;

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    angleMode(DEGREES);
    noStroke();

    // Texture for the small spheres
    buffer = createGraphics(200, 200);
    buffer.background(255, 0);
    buffer.fill(255);
    buffer.textSize(25);
    buffer.textAlign(CENTER, CENTER);
    buffer.text("ROTATION", 100, 100);

    // New texture for the Main Sphere
    buffer2 = createGraphics(800, 400);
    buffer2.background(255);
    buffer2.noStroke();
    buffer2.textFont('Helvetica');
    buffer2.textStyle(BOLD);
    buffer2.textAlign(LEFT, CENTER);

    // Local variables
    let rows = 8;
    let rowHeight = buffer2.height / rows;

    // Typographic pattern
    for (let i = 0; i < rows; i++) {

        // Alternate background colors
        if (i % 2 === 0) {
            buffer2.fill(255);
        } else {
            buffer2.fill(0);
        }

        buffer2.rect(
            0,
            i * rowHeight,
            buffer2.width,
            rowHeight
        );

        // Invert text color
        if (i % 2 === 0) {
            buffer2.fill(0);
        } else {
            buffer2.fill(255);
        }

        buffer2.textSize(rowHeight * 0.85);

        buffer2.text(
            "ROTATION ROTATION ROTATION ROTATION",
            -(i * 25),
            i * rowHeight + rowHeight / 2
        );
    }
}

    function keyPressed() {
    pulsing = !pulsing;
    }

function draw() {
    noStroke();
    background(0);

    // Make the spheres pulse (zoom)
    if (pulsing === true) {
    pulseAngle += 2;
    pulse = 50 + sin(pulseAngle) * 20;
    }

perspective(pulse, width / height, 1, 5000);

translate(-width / 2, -height / 2);

    // First Grid — Horizontal rotation
    for (let x = 25; x < width; x += 50) {
        for (let y = 25; y < height; y += 50) {
            push();

            // Fisheye effect (added with ChatGPT)
            let distortionX = x - width / 2;
            let distortionY = y - height / 2;

            let d = dist(x, y, width / 2, height / 2);
            let maxDist = dist(0, 0, width / 2, height / 2);

            let factor = 1 - distortion * pow(d / maxDist, 2);

            translate(
                width / 2 + distortionX * factor,
                height / 2 + distortionY * factor
            );

            rotateY(angleY);
            texture(buffer);
            sphere(20);

            pop();
        }
    }

    // Second Grid — Vertical rotation
    for (let x = 50; x < width; x += 50) {
        for (let y = 50; y < height; y += 50) {
            push();

            let distortionX = x - width / 2;
            let distortionY = y - height / 2;

            let d = dist(x, y, width / 2, height / 2);
            let maxDist = dist(0, 0, width / 2, height / 2);

            let factor = 1 - distortion * pow(d / maxDist, 2);

            translate(
                width / 2 + distortionX * factor,
                height / 2 + distortionY * factor,
                10
            );

            rotateX(angleX);
            texture(buffer);
            sphere(12);

            pop();
        }
    }

    // Main Sphere
    push();

    translate(width / 2, height / 2, 100);
    rotateX(-angleX);
    rotateY(-angleY);

    texture(buffer2);
    sphere(100);

    pop();
}

function mouseMoved() {
    // Vertical rotation
    angleX += movedY * 2;

    // Horizontal rotation
    angleY = map(mouseX, 0, width, 0, 360, true);

    // Distortion
    distortion = map(mouseX, 0, width, 0, 0.3, true);
}