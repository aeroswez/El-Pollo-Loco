class MoveableObject extends DrawableObject{
  
   
    speed = 0.15;
    
    otherDirection = false;
    speedY = 0;
    acceleration = 2.5;
    energy = 100;
    lastHit = 0;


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
        if(this instanceof ThrowableObject){
            return true;
        } else {
        return this.position_Y < 180;
        }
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
        this.energy -= 10;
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