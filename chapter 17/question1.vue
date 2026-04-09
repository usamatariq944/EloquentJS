<canvas width="600" height="200"></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");

   function trapezoid(x, y) {
    cx.beginPath();
    cx.moveTo(x, y);
    cx.lineTo(x + 40, y);
    cx.lineTo(x + 60, y + 50);
    cx.lineTo(x - 20, y + 50);
    cx.lineTo(x, y);
    cx.stroke();
  }
  trapezoid(30, 30);

function diamond(x, y) {
        
    cx.translate(x, y);
    cx.rotate(Math.PI / 4);
    cx.fillStyle = "red";
    cx.fillRect(0, 0, 60, 60);
    cx.resetTransform();
  }
  diamond(140, 30);

  function zigzag(x, y) {
    cx.beginPath();
    cx.moveTo(x, y);
    cx.lineTo(x + 80, y + 10);
    cx.lineTo(x,y+20);
    cx.lineTo(x + 80, y + 30);
    cx.lineTo(x,y+40);
    cx.lineTo(x + 80, y + 50);
    cx.lineTo(x,y+60);
    cx.lineTo(x + 80, y + 70);
    cx.lineTo(x,y+80);

    
    cx.stroke();
    }
  zigzag(240, 20);

//tried many ways for it even tried classical geomatry way of real way to draw spiral to map on code but failed then follow the method author gave in hint.

  function spiral(x, y) {
    let radius = 40 
    let dist = 0;
    
    cx.beginPath();
    cx.moveTo(x, y); //move to provided point where to start point
    
    for (let i = 0; i < 300; i++) {
      let angle = 0;
      angle= i/6.28; 
      dist = dist+ 0.15
      cx.lineTo(x + Math.cos(angle) * dist,
                y + Math.sin(angle) * dist);
    }
    cx.stroke();
  }
  spiral(340, 60);




  
  // Your code here.
</script>