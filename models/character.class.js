class Character extends MoveableObject{
    height = 280;
    position_Y = 80;
    speed = 10;
    IMAGES_WALKING = [
           './assets/img/2_character_pepe/2_walk/W-21.png',
           './assets/img/2_character_pepe/2_walk/W-22.png',
           './assets/img/2_character_pepe/2_walk/W-23.png',
           './assets/img/2_character_pepe/2_walk/W-24.png',
           './assets/img/2_character_pepe/2_walk/W-25.png',
           './assets/img/2_character_pepe/2_walk/W-26.png' 
        ]

    world;

    constructor(){
        super().loadImage('./assets/img/2_character_pepe/2_walk/W-21.png');
        this.loadImages(this.IMAGES_WALKING);
        this.animate();
        this.applyGravity();
    }

    animate(){
         setInterval( () => {
            if(this.world.keyboard.RIGHT && this.position_X < this.world.level.level_end_x){
                this.position_X += this.speed;
                this.otherDirection = false;
            }

            if(this.world.keyboard.LEFT && this.position_X > 0){
                this.position_X -=this.speed;
                this.otherDirection = true;
            }
            this.world.camera_x = -this.position_X +100;
            
        }, 1000/60);

        setInterval(() => {
            if(this.world.keyboard.RIGHT || this.world.keyboard.LEFT){
                this.playAnimation(this.IMAGES_WALKING);
               
            }
        }, 50)
    }

    jump(){

    }

}