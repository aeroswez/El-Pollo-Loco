class ThrowableObject extends MoveableObject{
    constructor(x, y){
        super().loadImage('./assets/img/6_salsa_bottle/salsa_bottle.png');
        this.position_X = x;
        this.position_Y = y;
        this.height = 60;
        this.width = 50;
        this.throw();
    }

    throw(x, y){
        this.speedY = 30;
        this.applyGravity();
        setInterval(() => {
            this.position_X += 10;
        },25);
    }
}