function drawCircles() {
    let canvas = document.getElementById('circlePattern');
    let ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let circles = [];
    for (let i = 0; i < 50; i++) {
        circles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 10 + 5,
            speed: Math.random() * 2 + 1,
            offset: Math.random() * Math.PI * 2
        });
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let circle of circles) {
            circle.y -= circle.speed;
            if (circle.y < 0) circle.y = canvas.height;
            let shake = Math.sin(circle.offset + Date.now() / 500) * 3;
            ctx.beginPath();
            ctx.arc(circle.x + shake, circle.y, circle.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'brown';
            ctx.fill();
        }
        requestAnimationFrame(animate);
    }
    animate();
}
drawCircles();

let canvas, ctx, drawing = false, color = 'black';

function init() {
    canvas = document.getElementById('can');
    ctx = canvas.getContext('2d');
    drawNotebookLines();
    drawNotebookMargins();

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);
}

function drawNotebookLines() {
    let lineSpacing = 30;
    ctx.strokeStyle = "#ADD8E6"; // Light blue lines
    ctx.lineWidth = 1;
    
    for (let y = lineSpacing; y < canvas.height; y += lineSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function drawNotebookMargins() {
    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    
    let marginX = 40; // Left margin position
    ctx.beginPath();
    ctx.moveTo(marginX, 0);
    ctx.lineTo(marginX, canvas.height);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(marginX + 5, 0); // Second close red line
    ctx.lineTo(marginX + 5, canvas.height);
    ctx.stroke();
}

function startDraw(e) {
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
}

function draw(e) {
    if (!drawing) return;
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.strokeStyle = color;
    ctx.lineWidth = color === 'white' ? 14 : 2;
    ctx.stroke();
}

function stopDraw() {
    drawing = false;
    ctx.closePath();
}

function setColor(newColor) {
    color = newColor;
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawNotebookLines(); // Redraw lines after clearing
    drawNotebookMargins();
}

function dataURItoBlob(dataURI) {
    let byteString = atob(dataURI.split(',')[1]);
    let arrayBuffer = new ArrayBuffer(byteString.length);
    let intArray = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
        intArray[i] = dataURI.charCodeAt(i);
    }
    return new Blob([arrayBuffer], { type: 'image/png' });
}

window.onload = init;


function sendCanvas() {
    let name = prompt("Enter your name:");
    if (!name) return;
    
    let dataURL = canvas.toDataURL('image/png');
    let link = document.createElement('a');
    link.href = dataURL;
    link.download = `${name}.png`;
    link.click();
}

function goBack() {
    window.history.back();
}


window.onload = init;
