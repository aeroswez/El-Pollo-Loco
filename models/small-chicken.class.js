class SmallChicken extends MoveableObject {
    position_Y = 350;
    height = 90;
    width = 70;
    bottleHits = 0;
    dead = false;
    deadAnimationPlayed = false;
    removeChicken = false;

     IMAGES_WALKING = [
        './assets/img/3_enemies_chicken/chicken_small/1_walk/1_w.png',
        './assets/img/3_enemies_chicken/chicken_small/1_walk/2_w.png',
        './assets/img/3_enemies_chicken/chicken_small/1_walk/3_w.png'
    ];

    IMAGE_DEAD =  './assets/img/3_enemies_chicken/chicken_small/2_dead/dead.png';

    constructor(){
        super().loadImage( './assets/img/3_enemies_chicken/chicken_small/1_walk/1_w.png');
        this.loadImages([this.IMAGE_DEAD]);
        this.position_X = 1900 + Math.random()*600;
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