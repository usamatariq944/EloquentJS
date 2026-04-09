<!-- During drawing, the majority of work that our application does happens in drawPicture. Creating a new state and updating the rest of the DOM isn’t very expensive, but repainting all the pixels on the canvas is quite a bit of work.

Find a way to make the syncState method of PictureCanvas faster by redrawing only the pixels that actually changed.

Remember that drawPicture is also used by the save button, so if you change it, either make sure the changes don’t break the old use or create a new version with a different name.

Also note that changing the size of a <canvas> element, by setting its width or height properties, clears it, making it entirely transparent again -->


<div></div> 
<script>
  //read draw pic
  //read sync state
  //
  // Change this method
  PictureCanvas.prototype.syncState = function(picture) {
    if (this.picture == picture) return;
    else if(!this.picture){
      this.picture = picture;
      let changedPic= picture;
      drawPicture(this.picture,changedPic, this.dom, scale);
    }
    else{
      changedPic = picture;
      drawPicture(this.picture,changedPic, this.dom, scale);
      //console.log('in else block');
    }
  };
 
  // You may want to use or change this as well
  function drawPicture(picture,changedPic, canvas, scale) {
    canvas.width = picture.width * scale;
    canvas.height = picture.height * scale;
    if(picture.width != changedPic.width && picture.height != changedPic.height ){
      canvas.width = changedPic.width*scale;
      canvas.height = changedPic.height*scale;
     }
     
    let cx = canvas.getContext("2d");
      for (let y = 0; y < changedPic.height; y++) {
      for (let x = 0; x < changedPic.width; x++) {
        //comparing every pixel and draw if not match
        if(picture.pixel(x,y) != changedPic.pixel(x,y) ){
        //console.log(' not match',  changedPic.pixel(x, y));
        cx.fillStyle = changedPic.pixel(x, y);
        cx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    }
    
  }

  document.querySelector("div")
    .appendChild(startPixelEditor({}));
</script>