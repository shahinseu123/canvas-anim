const canvas = document.getElementById('canvas3');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let hue = 0
const particalesArray = []

// mouse object 
const mouse = {
    x: undefined,
    y: undefined,
}
window.addEventListener('resize', function(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
canvas.addEventListener('click', function(){
     mouse.x = event.x;
    mouse.y = event.y;
});
canvas.addEventListener('mousemove', function(){
    mouse.x = event.x;
    mouse.y = event.y;
        for(let i = 0; i < 2; i++){
            particalesArray.push(new Particle());
        }
});

// class starts here 
class Particle {
    constructor(){
        this.x = mouse.x;
        this.y = mouse.y;
        this.size = Math.random() * 10 + 1;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${hue}, 100%, 50%)`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if(this.size > 0.2) this.size -= 0.1;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// populate purticales array 
function handleParticales() {
    for(let i = 0; i < particalesArray.length; i++){
        particalesArray[i].update();
        particalesArray[i].draw();  
        for(let j = i; j < particalesArray.length; j++){
            const dx = particalesArray[i].x - particalesArray[j].x;
            const dy = particalesArray[i].y - particalesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if(distance < 100){
                ctx.beginPath();
                ctx.strokeStyle = particalesArray[i].color;
                ctx.lineWidth = 0.2;
                ctx.moveTo(particalesArray[i].x, particalesArray[i].y);
                ctx.lineTo(particalesArray[j].x, particalesArray[j].y);
                ctx.stroke();
            }
        }    
        if(particalesArray[i].size <= 0.3){
            particalesArray.splice(i, 1);
            i--;
        }
    }    
}


// animate the particles
function animate() {
// animation  content 
   ctx.clearRect(0, 0, canvas.width, canvas.height);
   
   handleParticales();
   hue+=5
   requestAnimationFrame(animate);
}
animate()



