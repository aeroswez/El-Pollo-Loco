class Coin extends MoveableObject{

    IMAGES = [
        './assets/img/8_coin/coin_1.png',
        './assets/img/8_coin/coin_2.png'
    ];

    constructor(position_X, position_Y) {
        super();
        this.loadImages(this.IMAGES);
        this.img = this.imageCache[this.IMAGES[0]];
        this.position_X = position_X;
        this.position_Y = position_Y;
        this.width = 150;
        this.height = 150;
        this.animate();
    }

    animate(){
        setInterval(() => {
            this.playAnimation(this.IMAGES);
        }, 300);
    }
}