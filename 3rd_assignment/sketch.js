let mouseState = 0;


function setup() {
  createCanvas(600, 400); 
}


function draw() {
  background(225); 
  

// 마우스 위치에 따라 눈동자 움직이는 애니메이션-----------------------
  let mx = 0;
  let my = 0;

  if (mouseX < 300) {
   
    mx = -3; // 마우스 왼쪽 애니메이션
  
  } else {
  
    mx = 3;  // 마우스 오른쪽 
  }
//-------------------------------------------------------------------
 
  
  if (mouseY < 200) {
    
    my = -3; // 마우스 위쪽 애니메이션
  
  } else {
  
    my = 3; // 마우스 아래쪽 애니메이션
  
  }
  
//------------------------------------------------------------------
  
  
 
  
  fill('#FDF5E6');
  rect(270, 260, 60, 40); // 목 위치
  
   
  
  // 얼굴
  fill('#FDF5E6');
  ellipse(300, 160, 200, 230); 
  
  
  
   fill('#FFFFFF');
  rect(240, 290, 120, 110); // 하얀 셔츠
  
  
  
  
  fill('#323232'); // 단추 3개
  ellipse(300, 310, 8, 8); 
  ellipse(300, 340, 8, 8); 
  ellipse(300, 370, 8, 8); 
  
  
  
  
  // 겉옷 
  fill('#F0FFFF');
  quad(240, 290, 120, 350, 120, 400, 240, 400);
  quad(360, 290, 480, 350, 480, 400, 360, 400); 

  
  
  
  // 양쪽 귀와 귀걸이 그리기
  fill('#FDF5E6');
  ellipse(200, 170, 25, 45); 
  ellipse(400, 170, 25, 45); 
  
  fill('#FFD700'); 
  ellipse(200, 188, 12, 12); 
  fill('#FDF5E6');
  ellipse(200, 188, 6, 6); 
  
   fill('#FFD700'); 
  ellipse(400, 188, 12, 12); 
  fill('#FDF5E6');
  ellipse(400, 188, 6, 6); 

 

  // 머리카락
  fill('#281E14'); 
  ellipse(260, 80, 90, 80);  
  ellipse(300, 70, 100, 80);
  ellipse(340, 80, 90, 80);
  ellipse(230, 110, 70, 70); 
  ellipse(205, 145, 40, 70); 
  ellipse(370, 110, 70, 70); 
  ellipse(395, 145, 40, 70); 

  
  
  // 눈썹 
  strokeWeight(4); 
  line(245, 125, 280, 120); 
  line(320, 120, 355, 125); 
  strokeWeight(1); // 선 굵기 원상복구

  
  
  // 눈동자 + 마우스 인터랙션
  fill('#000000'); 
  ellipse(265 + mx, 150 + my, 20, 25);
  ellipse(335 + mx, 150 + my, 20, 25); 
  
  


  // 눈빛 광채 포인트 + 마우스 인터랙션
  fill('#FFFFFF'); 
  ellipse(267 + mx, 145 + my, 8, 8); 
  ellipse(337 + mx, 145 + my, 8, 8); 
  

 

  // 코
  stroke(0);
  strokeWeight(2);
  line(300, 165, 300, 180); 
  line(300, 180, 305, 180); 
  strokeWeight(1);
  
  
  // 입 모양 인터랙션 (표정 바꾸기)
  if (mouseState === 1) {
    fill('#FF6464');
    ellipse(300, 215, 25, 25); // 키보드 누르면 동그란 입
  } else {
    fill('#FF9696'); 
    triangle(280, 205, 320, 205, 300, 225); // 평상시 세모 입
  }


} 

    // GIF 저장 
function keyPressed() {
  
  if (key === 's' || key === 'S') {
    saveGif('my_character_final.gif', 15); 
  } 
  
  // 'S' 외의 아무 키나 누르면 입 모양이 바뀜
  else {
    if (mouseState === 0) {
      mouseState = 1;
    } else {
      mouseState = 0;
    }
  }
}