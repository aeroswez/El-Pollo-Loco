class Cloud extends MoveableObject{
    position_Y = 20;
    height = 250;
    width = 500;

    constructor(){
        super().loadImage('./assets/img/5_background/layers/4_clouds/1.png');
        this.position_X = Math.random()*500;
        this.animate();
    }

    animate(){
        setInterval( () => {
            this.position_X -= 0.15;

        }, 1000/60)
    }

}