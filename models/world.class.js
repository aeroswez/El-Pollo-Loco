class World{

    character = new Character();
    statusBar = new StatusBar();
    coinStatusBar = new CoinStatusBar();
    salsaBottleStatusBar = new SalsaBottleStatusBar();
    throwableObjects = [];
    level = level1;
    ctx;
    canvas;
    keyboard;
    camera_x = 0;
    coinsCollected = 0;
    bottlesCollected = 0;
    totalCoins = level1.coins.length;
    totalBottles = level1.salsaBottles.length;
    previousCharacterBottom = this.character.position_Y + this.character.height;

    constructor(canvas, keyboard){
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
        this.run(); 
    
    }

    setWorld(){
        this.character.world= this;
    }


    draw(){
      
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToMap(this.level.backgroundObjects);
        this.addObjectsToMap(this.level.coins);
        
        this.addToMap(this.character);
        this.addObjectsToMap(this.level.enemies);
       
        this.addObjectsToMap(this.level.clouds);
        this.addObjectsToMap(this.throwableObjects);
        this.addObjectsToMap(this.level.salsaBottles);

        this.ctx.translate(-this.camera_x, 0);
        this.addToMap(this.statusBar);
        this.addToMap(this.coinStatusBar);
        this.addToMap(this.salsaBottleStatusBar);
        this.ctx.translate(this.camera_x, 0);
        
        this.ctx.translate(-this.camera_x, 0);
        

        let self = this;
        requestAnimationFrame(function(){
            self.draw();
        })
    
    }

    addObjectsToMap(objects){
         objects.forEach(o =>{
            this.addToMap(o);
        })
    }

    addToMap(mo){
        if(mo.otherDirection){
           this.flipImage(mo);
        }
        mo.draw(this.ctx);
        mo.drawFrame(this.ctx);

        if(mo.otherDirection){
          this.flipImageBack(mo); 
        }
    }

    flipImage(mo){
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.position_X = mo.position_X * -1;
    }

    flipImageBack(mo){
        mo.position_X = mo.position_X * -1;
        this.ctx.restore();
    }

    run(){
        setInterval(() => {
            if (!window.gameStarted) return;

            this.checkCollisions();   
            this.checkThrowObjects();
            if (this.character.isDead()) {
                showGameOver();
            }
          
           const endboss = this.level.enemies.find(enemy => enemy instanceof Endboss);

            if (endboss && endboss.dead) {
                showGameWon();
            }
        }, 200);
    }

    checkThrowObjects(){
        if(this.keyboard.D){
            let bottle = new ThrowableObject(this.character.position_X, this.character.position_Y);
            this.throwableObjects.push(bottle);
        }
    }

    checkCollisions(){
        this.level.enemies.forEach(enemy => {
                if((enemy instanceof Chicken || enemy instanceof Endboss || enemy instanceof SmallChicken) 
                    && !enemy.dead && this.character.isColliding(enemy)){
                    
                    const characterBottom = this.character.position_Y + this.character.height;
                    const isStomping = this.character.speedY < 0 &&
                                        this.previousCharacterBottom <= enemy.position_Y &&
                                        characterBottom >= enemy.position_Y;

                if (isStomping) {
                    enemy.kill();
                    this.character.speedY = 20;
                } else {
                this.character.hit();
                this.statusBar.setPercentage(this.character.energy);
    }
                    
                    
                    
                    //this.character.hit();
                    //this.statusBar.setPercentage(this.character.energy);

                }
            });
              this.throwableObjects = this.throwableObjects.filter(bottle =>
        !bottle.isSplashed
     );

        this.level.coins = this.level.coins.filter(coin => {
        if (this.character.isColliding(coin)) {
            this.coinsCollected++;
            const percentage = (this.coinsCollected / this.totalCoins) * 100;
            this.coinStatusBar.setPercentage(percentage);
            return false;
        }
        return true;
    });

     this.level.salsaBottles = this.level.salsaBottles.filter(bottle => {
        if (this.character.isColliding(bottle)) {
            this.bottlesCollected++;
            const percentage = (this.bottlesCollected / this.totalBottles) * 100;
            this.salsaBottleStatusBar.setPercentage(percentage);
            return false;
        }
        return true;
    });

     this.throwableObjects.forEach(bottle => {
        if (bottle.isSplashed) return;

        this.level.enemies.forEach(enemy => {
            if ((enemy instanceof Chicken || enemy instanceof Endboss) && !enemy.dead &&
                bottle.isColliding(enemy)) {
                bottle.splash();
                enemy.hitByBottle();
            }
        });
    });
   

    //this.level.enemies = this.level.enemies.filter(enemy => !enemy.dead);
    this.level.enemies = this.level.enemies.filter(enemy =>
    !((enemy instanceof Chicken || enemy instanceof SmallChicken) && enemy.removeChicken));

    this.previousCharacterBottom =
    this.character.position_Y + this.character.height;
    }

    checkThrowObjects() {
    if (this.keyboard.D && this.bottlesCollected > 0) {
        this.bottlesCollected--;
        this.throwableObjects.push(new ThrowableObject(
            this.character.position_X,
            this.character.position_Y
        ));
        const percentage = (this.bottlesCollected / this.totalBottles) * 100;
        this.salsaBottleStatusBar.setPercentage(percentage);
    }
}



   
}

