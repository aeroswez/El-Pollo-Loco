class SalsaBottle extends MoveableObject{
    

    constructor(position_X, position_Y) {
        super();
        this.loadImage('./assets/img/6_salsa_bottle/salsa_bottle.png');
        this.position_X = position_X;
        this.position_Y = position_Y;
        this.width = 100;
        this.height = 100;
    }
}