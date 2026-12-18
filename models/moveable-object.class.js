class MoveableObject{
    position_X = 120;
    position_Y = 400;
    img;

    loadImage(path){
        this.img = new Image();
        this.img.src = path;
    }

    moveRight(){
        console.log("Moving right");
    }

    moveLeft(){

    }
}