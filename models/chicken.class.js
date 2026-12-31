class Chicken extends MoveableObject{
    position_Y = 330;
    height = 100;
    width = 80;
    bottleHits = 0;
    dead = false;
    deadAnimationPlayed = false;
    removeChicken = false;

    IMAGES_WALKING = [
        './assets/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        './assets/img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        './assets/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png'
    ];

    IMAGE_DEAD =  './assets/img/3_enemies_chicken/chicken_normal/2_dead/dead.png';

    constructor(){
        super().loadImage('./assets/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png');
        this.loadImages([this.IMAGE_DEAD]);
        this.position_X = 1200 + Math.random()*500;
        this.loadImages(this.IMAGES_WALKING);
        this.speed = 0.15 + Math.random() * 0.5;
        this.animate();
    }

     animate(){
        
        setInterval( () => {
            if(window.gameStarted && !this.dead) {
           this.moveLeft();
            }
        }, 1000/60)
        setInterval(() => {
            if (!window.gameStarted) return;

            if(this.dead){
                this.playDeadAnimation();
            } else{
                this.playAnimation(this.IMAGES_WALKING);
            }
           
        }, 200)
    }

    hitByBottle(){
        this.bottleHits++;

        if (this.bottleHits >= 2 && !this.dead) {
            this.dead = true;
            this.playDeadAnimation();

            setTimeout(() => {
                this.removeChicken = true;
            
        }, 1500);
    } else {
        this.kill();
    }
}

    playDeadAnimation() {
    //if (this.deadAnimationPlayed) return;

    this.deadAnimationPlayed = true;
    this.img = this.imageCache[this.IMAGE_DEAD];
}

kill(){
    if(this.dead) return;
    this.dead = true;
    this.playDeadAnimation();
    setTimeout(() => {
        this.removeChicken = true;
    }, 1500);
}
}