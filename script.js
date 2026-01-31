// Canvas setup
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

ctx.translate(250, 250); // move origin to center
ctx.scale(1, -1);        // y-axis up

// Draw X and Y axes
function drawAxes() {
  ctx.strokeStyle = '#aaa';
  ctx.lineWidth = 1;

  // X axis
  ctx.beginPath();
  ctx.moveTo(-250, 0);
  ctx.lineTo(250, 0);
  ctx.stroke();

  // Y axis
  ctx.beginPath();
  ctx.moveTo(0, -250);
  ctx.lineTo(0, 250);
  ctx.stroke();
}

// Draw a point
function drawPoint(x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
}

// Draw a square from points
function drawSquare(points, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.closePath();
  ctx.stroke();

  for (let p of points) drawPoint(p.x, p.y, color);
}

// Matrix × vector
function multiply(matrix, point) {
  return {
    x: matrix[0][0] * point.x + matrix[0][1] * point.y,
    y: matrix[1][0] * point.x + matrix[1][1] * point.y
  };
}

// Original square
const square = [
  { x: -40, y: -40 },
  { x: 40, y: -40 },
  { x: 40, y: 40 },
  { x: -40, y: 40 }
];

// Animation variables
let angle = 0;
let scaleX = 1, scaleY = 1;
let scaleDirX = 0.01, scaleDirY = 0.008; // scaling speed

// Animation loop
function animate() {
  ctx.clearRect(-250, -250, 500, 500); // clear canvas
  drawAxes();

  //  rotation
  angle += 0.02;

  //  scaling
  scaleX += scaleDirX;
  scaleY += scaleDirY;

  // Bounce scaling
  if (scaleX > 1.5 || scaleX < 0.5) scaleDirX *= -1;
  if (scaleY > 1.5 || scaleY < 0.5) scaleDirY *= -1;

  // Combined transformation matrix
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const transform = [
    [cos * scaleX, -sin * scaleY],
    [sin * scaleX,  cos * scaleY]
  ];

  // Transform square
  const transformedSquare = square.map(p => multiply(transform, p));
  drawSquare(transformedSquare, 'red');

  requestAnimationFrame(animate);
}

animate();
