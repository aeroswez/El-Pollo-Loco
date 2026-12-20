class Chicken extends MoveableObject{
    position_Y = 330;
    height = 100;
    width = 80;
    constructor(){
        super().loadImage('./assets/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png');
        this.position_X = 200 + Math.random()*500;
    }

}