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
    
});
canvas.addEventListener('mousemove', function(){
    mouse.x = event.x;
    mouse.y = event.y;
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
function populateParticales() {
    for(let i = 0; i < 5; i++) {
        particalesArray.push(new Particle())
    }
}


// animate the particles
function animate() {
// animation  content 
   ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
   ctx.fillRect(0, 0, canvas.width, canvas.height);
   populateParticales()
   particalesArray.forEach(item => {
    item.update()
    item.draw()
   }) 
   hue+=5
   requestAnimationFrame(animate);
}
animate()



