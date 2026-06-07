function setup() {
  createCanvas(600, 400); // 600*400 사이즈의 캔버스
  background(240);        // 배경색은 조금 밝게
  
  fill('#ADFF2F');      // 도형 안 색 설정
  stroke('#90EE90');    // 테두리 색 설정
  strokeWeight(6);       // 테두리 굵기 설정
  circle( 600, 0, 50);  //circle은 원 그리기, (x좌표, y좌표, 원의 지름)
  
  fill('#00FA9A')
  stroke('#7FFFD4');
  strokeWeight(5);
  circle( 600, 0, 400);
  
  fill('#7FFFD4')
  stroke('#00FA9A');
  strokeWeight(4);
  circle( 600, 0, 250);
  
  fill('#00FF00')
  stroke('#00FF7F');
  strokeWeight(3);
  circle( 600, 0, 150);
  
  
  fill('#7FFF00');
  stroke('#98FB98');
  strokeWeight(2);
  circle( 600, 0, 100);
  
 
   fill('#FFDEAD')
  noStroke()
  triangle(300, 250, 150, 400, 450, 400);  //triangle은 삼각형, ( x1, y1, x2, y2, x3, y3)
  
  
  fill('#FFE4C4')
  noStroke()
  triangle(300, 300, 200, 400, 400, 400); 
  
  fill('#FFDAB9')
  noStroke()
  triangle(300, 350, 250, 400, 350, 400);
  
  
  fill('#EE82EE')
  noStroke()
  square(0, 110, 200); //square 은 정사각형, (x, y, 크기)
  
  fill('#DA70D6')
  noStroke()
  square(50, 110, 150);
  
  fill('#FF00FF')
  noStroke()
  square(90, 110, 110);
  
  stroke('#FF8C00')
  strokeWeight(2)
  line(50, 0, 600, 400); //line은 직선, (x1, y1, x2, y2)
  
  stroke('#1E90FF')
  strokeWeight(2)
  line(300, 0 , 300, 250);
  
  stroke('#000080')
  strokeWeight(2)
  line(413, 80 , 130, 400);
  
  
}


