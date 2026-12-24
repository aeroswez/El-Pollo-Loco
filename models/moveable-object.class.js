class MoveableObject{
    position_X = 120;
    position_Y = 280;
    img;
    height = 150;
    width = 100;
    speed = 0.15;
    imageCache = {};
    currentImage = 0;
    otherDirection = false;
    speedY = 0;
    acceleration = 2.5;
    energy = 100;
    lastHit = 0;

    loadImage(path){
        this.img = new Image();
        this.img.src = path;
    }

    loadImages(arr){
        arr.forEach(path => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
            
        });
    }

    draw(ctx){
        ctx.drawImage(this.img, this.position_X, this.position_Y, this.width, this.height);
    }

    drawFrame(ctx){
        if(this instanceof Character || this instanceof Chicken){
            ctx.beginPath();
            ctx.lineWidth = '5';
            ctx.strokeStyle = 'blue';
            ctx.rect(this.position_X, this.position_Y, this.width, this.height);
            ctx.stroke();
        }

    }

    moveRight(){
        this.position_X += this.speed;  
    }

    moveLeft(){
        this.position_X -= this.speed;  
    }

    playAnimation(images){
        let i = this.currentImage % images.length;
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    }

    applyGravity(){
        setInterval( () => {
            if(this.isaboveGround()  || this.speedY > 0)
            this.position_Y -= this.speedY;
            this.speedY -= this.acceleration;
        }, 1000/25);
    }

    isaboveGround(){
        return this.position_Y < 180;
    }

    jump(){
        this.speedY = 30;
    }

    isColliding(mo){
       return this.position_X + this.width > mo.position_X &&
            this.position_Y + this.height > mo.position_Y &&
            this.position_X < mo.position_X &&
            this.position_Y < mo.position_Y + mo.height;
    }

    hit(){
        this.energy -= 5;
        if(this.energy < 0){
            this.energy = 0;
        }
        else{
            this.lastHit = new Date().getTime();
        }
    }

    isHurt(){
        let timePassed = new Date().getTime() - this.lastHit;
        timePassed = timePassed/1000;
        return timePassed < 1;

    }

    isDead(){
        return this.energy == 0;
    }
}