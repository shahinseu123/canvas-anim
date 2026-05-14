const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
console.log(ctx)
let hue = 0;

class Symble {
    constructor(x, y, fontSize, canvasHeight) {
        this.characters = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ♔♕♖♗♘♙CHESS♚♛♜♝♞♟'
        this.x = x;
        this.y = y;
        this.fontSize = fontSize;
        this.canvasHeight = canvasHeight;
    }
    draw(context, hue) {
       context.fillStyle = 'hsl(' + hue + ', 100%, 50%)';
       context.fillText(this.characters.charAt(Math.floor(Math.random() * this.characters.length)), this.x, this.y);
       if(this.y > this.canvasHeight && Math.random() > 0.98) {
        this.y = 0;
       } else {
        this.y += this.fontSize;
       }

    }
}

class Effect {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.fontSize = 25;
        this.columns = this.canvasWidth / this.fontSize;
        this.symbles = [];
        this.#initialize()
    }
    #initialize() {
        for(let i = 0; i < this.columns; i++) {
            this.symbles.push(new Symble(i * this.fontSize, 0, this.fontSize, this.canvasHeight ));
        }
    }
}



let effect = new Effect(canvas.width, canvas.height)

let lastTime = 0;
const fps = 15;
const nextFrame = 1000 / fps;
let timer = 0;

function animate(timeStamp) {
    const deltaTime = timeStamp - lastTime;
    lastTime = timeStamp;
    if(nextFrame < timer) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = effect.fontSize + 'px monospace';
        effect.symbles.forEach(symble => symble.draw(ctx, hue));
        hue += 5
        timer = 0;
    } else {
        timer += deltaTime;
    }
    
    requestAnimationFrame(animate);

    
}
animate(0)