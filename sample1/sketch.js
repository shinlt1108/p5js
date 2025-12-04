function setup() {
  let cnv = createCanvas(600, 400);
  cnv.parent("canvas-container");
  background(255);
  
  fill(0,0,200);
  triangle(200, 370, 500, 60, 15, 40);
  fill(0);
  triangle(150,320,450,10,1,10);
  stroke(0);
  strokeWeight(2);
  
  fill(220,0,0);
  circle(50,350, 180);
  fill(230, 255, 0);
  rect(300,300,300,100);
  stroke(0);
  strokeWeight(3)
  fill(255);
  rect(470, 50, 130, 300);

}

