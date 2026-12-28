class Level{
    enemies;
    clouds;
    backgroundObjects;
    level_end_x = 2250;
    coins;
    salsaBottles;

    constructor(enemies, clouds, backgroundObjects, coins, salsaBottles){
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.coins = coins;
        this.salsaBottles = salsaBottles;
    }
}