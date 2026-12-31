class Endboss extends MoveableObject{

    height = 400;
    width = 250;
    position_Y = 50;
    bottleHits = 0;
    dead = false;
    deadAnimationPlayed = false;

    IMAGES_ALERT = [
        './assets/img/4_enemie_boss_chicken/2_alert/G5.png',
        './assets/img/4_enemie_boss_chicken/2_alert/G6.png',
        './assets/img/4_enemie_boss_chicken/2_alert/G7.png',
        './assets/img/4_enemie_boss_chicken/2_alert/G8.png',
        './assets/img/4_enemie_boss_chicken/2_alert/G9.png',
        './assets/img/4_enemie_boss_chicken/2_alert/G10.png',
        './assets/img/4_enemie_boss_chicken/2_alert/G11.png',
        './assets/img/4_enemie_boss_chicken/2_alert/G12.png'
    ];

    IMAGES_WALKING = [
        './assets/img/4_enemie_boss_chicken/1_walk/G1.png',
        './assets/img/4_enemie_boss_chicken/1_walk/G2.png',
        './assets/img/4_enemie_boss_chicken/1_walk/G3.png',
        './assets/img/4_enemie_boss_chicken/1_walk/G4.png'
    ];

    IMAGES_DEAD = [
    './assets/img/4_enemie_boss_chicken/5_dead/G24.png',
    './assets/img/4_enemie_boss_chicken/5_dead/G25.png',
    './assets/img/4_enemie_boss_chicken/5_dead/G26.png'
    ];

    constructor(){
        super().loadImage(this.IMAGES_ALERT[0]);
        this.loadImages(this.IMAGES_ALERT);
        this.loadImages(this.IMAGES_DEAD);
        this.position_X = 2400 + Math.random()*500;
        this.loadImages(this.IMAGES_WALKING);
        this.speed = 0.1 + Math.random() * 0.5;
        this.animate();
    }

    animate(){

        setInterval( () => {
            if(window.gameStarted && !this.dead) {
           this.moveLeft();
            }
        }, 1000/60);
        setInterval(() => {
            if (!window.gameStarted) return;

            if(this.dead){
                this.playDeadAnimation()
            } else {
                this.playAnimation(this.IMAGES_WALKING);
            }
           
        }, 200)
    }

    hitByBottle() {
    this.bottleHits++;

    if (this.bottleHits >= 3) {
        this.dead = true;
    }
}

playDeadAnimation() {
    if (this.dead && !this.deadAnimationPlayed) {
        this.deadAnimationPlayed = true;
        let frame = 0;

        const deadInterval = setInterval(() => {
            this.img = this.imageCache[this.IMAGES_DEAD[frame]];
            frame++;

            if (frame >= this.IMAGES_DEAD.length) {
                clearInterval(deadInterval);
                this.img = this.imageCache[
                    this.IMAGES_DEAD[this.IMAGES_DEAD.length - 1]
                ];
            }
        }, 200);
    }
}
}