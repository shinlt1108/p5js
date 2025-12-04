let cx = 300;
let cy = 200;
let eyesClosed = false;

function setup() {
 let cnv = createCanvas(600, 400);
 cnv.parent("canvas-container");
}

function draw() {

  // ======================================
  // 배경 색 계속 바뀌는 효과
  // ======================================
  let r = map(sin(frameCount * 0.01), -1, 1, 200, 255);
  let g = map(sin(frameCount * 0.015), -1, 1, 200, 245);
  let b = map(sin(frameCount * 0.02), -1, 1, 220, 255);
  background(r, g, b);

  noStroke();

  // ======================================
  // 키보드 이동
  // ======================================
  let speed = 5;
  if (keyIsDown(LEFT_ARROW)) cx -= speed;
  if (keyIsDown(RIGHT_ARROW)) cx += speed;
  if (keyIsDown(UP_ARROW)) cy -= speed;
  if (keyIsDown(DOWN_ARROW)) cy += speed;

  // ======================================
  // 캐릭터 그리기
  // ======================================
  push();
  translate(cx - 300, cy - 200);

  // 머리
  fill(30);
  ellipse(300, 160, 200, 195);

  // 얼굴
  fill(255, 224, 189);
  ellipse(300, 200, 160, 190);

  ellipse(220, 200, 30, 50);
  ellipse(380, 200, 30, 50);

  // ======================================
  // 눈 & 표정 (X키 화난 표정)
  // ======================================
  if (eyesClosed) {
    // 감은 눈
    stroke(0);
    strokeWeight(3);
    line(250, 195, 280, 195);
    line(320, 195, 350, 195);
    noStroke();

  } else if (keyIsDown(88)) {  
    // X 키 (ASCII 'x' = 88)
    // 화난 눈: 눈썹 사선 + 작은 눈
    stroke(0);
    strokeWeight(4);
    line(250, 185, 280, 200); // 왼쪽 사선 눈썹
    line(350, 185, 320, 200); // 오른쪽 사선 눈썹
    noStroke();

    fill(0);
    ellipse(265, 205, 16, 16);
    ellipse(335, 205, 16, 16);
  } 
  else {
    // 기본 눈
    fill(0);
    ellipse(265, 195, 28, 28);
    ellipse(335, 195, 28, 28);

    fill(255);
    circle(261, 192, 10);
    circle(331, 192, 10);
  }

  // ======================================
  // 코
  // ======================================
  fill(230, 180, 160);
  triangle(295, 215, 305, 215, 300, 240);

  // ======================================
  // 입 (공통)
  // ======================================
  fill(180, 80, 90);

  if (keyIsDown(32)) {
    // 스페이스 = 웃음
    arc(300, 250, 80, 50, 0, PI)
  } 
  else if (keyIsDown(88)) {
    // X = 화난 입 (아래로 꺾인 모양)
    arc(300, 270, 40, 15, PI, 0);
  } 
  else {
    // 기본 입
    arc(300, 260, 40, 22, 0, PI);
  }

  // ======================================
  // 목
  // ======================================
  fill(255, 224, 189);
  rect(280, 275, 40, 45);

  // 몸통
  fill(0, 0, 80);
  rect(205, 315, 190, 120, 10);

  // C 로고
  fill(255);
  beginShape();
  vertex(340, 325);
  vertex(360, 325);
  vertex(360, 385);
  vertex(340, 385);
  endShape(CLOSE);

  fill(20);
  rect(350, 340, 10, 30);

  // ======================================
  // 앞머리
  // ======================================
  fill(30);
  arc(300, 135, 170, 120, PI, 0);
  rect(215, 125, 170, 48, 10);

  triangle(215, 170, 235, 170, 225, 200);
  triangle(230, 170, 255, 170, 245, 195);
  triangle(250, 170, 275, 170, 265, 185);
  triangle(275, 170, 295, 170, 285, 190);
  triangle(295, 170, 315, 170, 305, 195);
  triangle(315, 170, 335, 170, 325, 195);
  triangle(335, 170, 355, 170, 345, 185);
  triangle(355, 170, 375, 170, 365, 185);
  triangle(375, 170, 395, 170, 385, 195);

  pop();
}

function mousePressed() {
  eyesClosed = !eyesClosed;
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 5);
  }
}

