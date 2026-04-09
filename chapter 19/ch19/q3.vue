<!-- Define a tool called circle that draws a filled circle when you drag. The center of the circle lies at the point where the drag or touch gesture starts, and its radius is determined by the distance dragged. -->




<div></div>
<script>
  function circle(pos, state, dispatch) {
    // Your code here
    function drawRectangle(end) {
    let drawn = [];
    diffx=(end.x-pos.x);
    diffy= (end.y-pos.y);
    dxSquare=diffx*diffx;
    dySquare=diffy*diffy;
    radius=Math.ceil(Math.sqrt(dxSquare+dySquare));
    //console.log(radius);
    let x,y; //to add center point
    for (let vertical = -radius;  vertical<= radius; vertical++) {
        for (let horizontal = -radius; horizontal <= radius; horizontal++) {
          let dist = Math.sqrt(horizontal ** 2 + vertical ** 2);
          if (dist < radius)
          {
             y = pos.y + vertical;
             x = pos.x + horizontal;
          }          
          drawn.push({x, y, color: state.color});
        }
      }
    
    
    dispatch({picture: state.picture.draw(drawn)});
  }
  drawRectangle(pos);
  return drawRectangle;
  }

  let dom = startPixelEditor({
    tools: {...baseTools, circle}
  });
  document.querySelector("div").appendChild(dom);
</script>