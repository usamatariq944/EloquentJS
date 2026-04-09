<!-- On most browsers, when you select the draw tool and quickly drag across the picture, you don’t get a closed line. Rather, you get dots with gaps between them because the "mousemove" or "touchmove" events did not fire quickly enough to hit every pixel.

Improve the draw tool to make it draw a full line. This means you have to make the motion handler function remember the previous position and connect that to the current one.

To do this, since the pixels can be an arbitrary distance apart, you’ll have to write a general line drawing function.

A line between two pixels is a connected chain of pixels, as straight as possible, going from the start to the end. Diagonally adjacent pixels count as connected. A slanted line should look like the picture on the left, not the picture on the right. -->

<div></div>
<script>
  // The old draw tool. Rewrite this.
  function draw(pos, state, dispatch) {
    function connect(newPos, state) {
      let line = drawLine(pos, newPos, state.color);
      pos = newPos;
      dispatch({picture: state.picture.draw(line)});
    }
    connect(pos, state);
    return connect;
  }         
  function drawLine(pos,newPos,color){
    let points=[];
    //for horizontalish line
    if (Math.abs(pos.x - newPos.x) > Math.abs(pos.y - newPos.y))
      {
        if(pos.x>newPos.x){
          [pos,newPos]=[newPos,pos];//handling right to left
        }
        for(let x1=pos.x,y1=pos.y; x1<newPos.x; x1++){
          slope=(newPos.y-pos.y)/(newPos.x-pos.x);
          points.push({x:x1,y:Math.round(y1),color});
          y1=y1+slope;
        }
      } //for verticalish line
    else{
      if(pos.y>newPos.y){
          [pos,newPos]=[newPos,pos];//handling bottom to top
        }
      for(let y2=pos.y,x2=pos.x; y2<newPos.y; y2++){
      slope=(newPos.x-pos.x)/(newPos.y-pos.y);
      points.push({x:Math.round(x2),y:y2,color})
      x2=x2+slope;
    }
    } 
    return points;
  }
     function line(pos, state, dispatch) {
       function lastPoint(last) {
      let line = drawLine(pos, last, state.color);
      dispatch({picture: state.picture.draw(line)});
    };
      return lastPoint; 
  }

  let dom = startPixelEditor({
    tools: {draw, line, fill, rectangle, pick}
  });
  document.querySelector("div").appendChild(dom);
</script>