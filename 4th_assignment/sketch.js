let triColor; // 삼각형 색상 랜덤 변경
let circleX = 400;
let circleSpeed = -3; // 원 움직임 구현
let colors = ['#FFDEAD', '#FFE4C4', '#FFDAB9']; // 삼각형의 색상 설정

function setup() {
  createCanvas(600, 400);
  triColor = color('#FFDEAD');
}

function draw() {
  background(240);

  circleX = circleX + circleSpeed;
if (circleX > 400) { circleSpeed = -3; }
if (circleX < 200) { circleSpeed = 3; } // 원은 왔다갔다 하는 애니메이션 반복

  fill('#ADFF2F');
  stroke('#90EE90');
  strokeWeight(6);
  circle(circleX, 0, 50);

  fill('#00FA9A');
  stroke('#7FFFD4');
  strokeWeight(5);
  circle(circleX, 0, 400);

  fill('#7FFFD4');
  stroke('#00FA9A');
  strokeWeight(4);
  circle(circleX, 0, 250);

  fill('#00FF00');
  stroke('#00FF7F');
  strokeWeight(3);
  circle(circleX, 0, 150);

  fill('#7FFF00');
  stroke('#98FB98');
  strokeWeight(2);
  circle(circleX, 0, 100);

  if (frameCount % 30 == 0) {
    triColor = color(random(colors));
  } // 삼각형의 색상이 30프레임마다 기존 색상 중에서 랜덤으로 변경됨

  fill(triColor);
  noStroke();
  triangle(300, 250, 150, 400, 450, 400);

  fill(triColor);
  noStroke();
  triangle(300, 300, 200, 400, 400, 400);

  fill(triColor);
  noStroke();
  triangle(300, 350, 250, 400, 350, 400);

  let s = 1 - (frameCount % 60) / 60; // 사각형의 축소가 60프레임까지 축소하다가 원래대로 돌아감

  push();
  translate(100, 210);
  scale(s);
  translate(-100, -210);

  fill('#EE82EE');
  noStroke();
  square(0, 110, 200);

  fill('#DA70D6');
  noStroke();
  square(50, 110, 150);

  fill('#FF00FF');
  noStroke();
  square(90, 110, 110);
  pop(); // 사각형은 축소되는 것을 반복함

  stroke('#FF8C00');
  strokeWeight(2);
  line(50, 0, 600, 400);

  stroke('#1E90FF');
  strokeWeight(2);
  line(300, 0, 300, 250);

  stroke('#000080');
  strokeWeight(2);
  line(413, 80, 130, 400);
}

// ── c키를 누르면 GIF 저장 ──────────────────────────
function keyPressed() {
  if (key == 'c') {
    saveGif('myArt', 10); // c키 누른 시점부터 10초 GIF 저장
  }
}
