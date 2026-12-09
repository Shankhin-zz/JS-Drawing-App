# Ex07 Smiley Drawing using HTML5 Canvas
## Date:05-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
<!DOCTYPE html>
<html>
<body>
  <canvas id="c" width="400" height="400"></canvas>

  <script>
    const ctx = c.getContext("2d");

    function circle(x, y, r, color, outline) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      if (outline) ctx.stroke();
    }

    circle(200, 200, 100, "yellow", true); // Face
    circle(165, 170, 10, "black");         // Left eye
    circle(235, 170, 10, "black");         // Right eye

    // Smile
    ctx.beginPath();
    ctx.arc(200, 200, 60, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.strokeStyle = "red";
    ctx.lineWidth = 5;
    ctx.stroke();
  </script>
</body>
</html> 
```
                                                                  
                                                                  
                                                                
 ## OUTPUT
<img width="1024" height="829" alt="image" src="https://github.com/user-attachments/assets/2c826c2d-79b7-44f6-9820-e3e419756325" />
                                                      
                                                                
                                                                
                                                                
 ## RESULT
 Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
