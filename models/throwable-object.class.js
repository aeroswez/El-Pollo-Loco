class ThrowableObject extends MoveableObject{
    isSplashed = false;
    isOnGround = false;
    
    IMAGES = [
        './assets/img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        './assets/img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        './assets/img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        './assets/img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ];

    IMAGES_SPLASH = [
        './assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        './assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        './assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        './assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png',
        './assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/5_bottle_splash.png',
        './assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/6_bottle_splash.png'
    ];

    IMAGES_GROUND = [
    './assets/img/6_salsa_bottle/1_salsa_bottle_on_ground.png',
    './assets/img/6_salsa_bottle/2_salsa_bottle_on_ground.png'
    ];

    constructor(x, y){
        super().loadImage('./assets/img/6_salsa_bottle/salsa_bottle.png');
        this.loadImages(this.IMAGES);
        this.loadImages(this.IMAGES_SPLASH);
        this.loadImages(this.IMAGES_GROUND);
        this.position_X = x;
        this.position_Y = y;
        this.height = 60;
        this.width = 50;
        this.playRotation();
        this.throw();
    }

    throw(x, y){
        this.speedY = 30;
        this.applyGravity();
        setInterval(() => {
            this.position_X += 10;
        },25);
    }

    playRotation() {
    setInterval(() => {
        this.playAnimation([
            './assets/img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
            './assets/img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
            './assets/img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
            './assets/img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
        ]);
    }, 100);
}

splash(){
    if(this.isSplashed) {
        return;
    }
    this.isSplashed = true;
    this.playSplashAnimation();
}

playSplashAnimation() {
    let frame = 0;

    const splashInterval = setInterval(() => {
        this.img = this.imageCache[this.IMAGES_SPLASH[frame]];

        frame++;

        if (frame >= this.IMAGES_SPLASH.length) {
            clearInterval(splashInterval);
        }
    }, 100);
}

fallToGround() {
    if (this.isOnGround || this.isSplashed) return;

    this.isOnGround = true;
    this.playGroundAnimation();
}

playGroundAnimation() {
    let frame = 0;

    const groundInterval = setInterval(() => {
        this.img = this.imageCache[this.IMAGES_GROUND[
            frame % this.IMAGES_GROUND.length
        ]];
        frame++;

        if (frame === 8) {
            clearInterval(groundInterval);
            this.isRemoved = true;
        }
    }, 100);
}

}