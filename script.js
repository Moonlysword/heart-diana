const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

const TEXT = "I love you";

function heartFunction(t){

    const x = 16 * Math.pow(Math.sin(t),3);

    const y = 13 * Math.cos(t)
        - 5 * Math.cos(2*t)
        - 2 * Math.cos(3*t)
        - Math.cos(4*t);

    return {x,y};
}

class Particle{

    constructor(x,y,targetX,targetY){

        this.x = x;
        this.y = y;

        this.targetX = targetX;
        this.targetY = targetY;

        this.alpha = 0;

        this.speed = Math.random() * 0.03 + 0.01;

        this.size = Math.random() * 8 + 11;
    }

    update(){

        this.x += (this.targetX - this.x) * this.speed;
        this.y += (this.targetY - this.y) * this.speed;

        if(this.alpha < 1){
            this.alpha += 0.01;
        }
    }

    draw(){

        ctx.save();

        ctx.globalAlpha = this.alpha;

        ctx.font = `${this.size}px Arial`;

        ctx.fillStyle = "#ff5ca8";

        ctx.shadowColor = "#ff006a";
        ctx.shadowBlur = 15;

        ctx.fillText(TEXT,this.x,this.y);

        ctx.restore();
    }
}

function createHeart(){

    particles.length = 0;

    for(let i = 0; i < 1400; i++){

        const t = Math.random() * Math.PI * 2;

        const pos = heartFunction(t);

        const targetX = canvas.width / 2 + pos.x * 28;
        const targetY = canvas.height / 2 - pos.y * 28;

        particles.push(
            new Particle(
                canvas.width / 2,
                canvas.height / 2,
                targetX,
                targetY
            )
        );
    }
}

createHeart();

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    particles.forEach((particle)=>{

        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    createHeart();
});
