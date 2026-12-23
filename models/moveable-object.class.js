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

    moveRight(){
        this.position_X += this.speed;  
    }

    moveLeft(){
        this.position_X -= this.speed;  
    }

    playAnimation(images){
        let i = this.currentImage % this.IMAGES_WALKING.length;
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
}