const level1 = new Level(
    [
        new Chicken(),
        new Chicken(),
        new Chicken(),
        new SmallChicken(),
        new SmallChicken(),
        new SmallChicken(),
        new Endboss()
    ],
    [
        new Cloud()
    ],
    [
        new BackgrounfObject('./assets/img/5_background/layers/air.png' , -719),
        new BackgrounfObject('./assets/img/5_background/layers/3_third_layer/2.png' , -719),
        new BackgrounfObject('./assets/img/5_background/layers/2_second_layer/2.png' , -719),
        new BackgrounfObject('./assets/img/5_background/layers/1_first_layer/2.png' , -719),

        new BackgrounfObject('./assets/img/5_background/layers/air.png' , 0),
        new BackgrounfObject('./assets/img/5_background/layers/3_third_layer/1.png' , 0),
        new BackgrounfObject('./assets/img/5_background/layers/2_second_layer/1.png' , 0),
        new BackgrounfObject('./assets/img/5_background/layers/1_first_layer/1.png' , 0),

        new BackgrounfObject('./assets/img/5_background/layers/air.png' , 719),
        new BackgrounfObject('./assets/img/5_background/layers/3_third_layer/2.png' , 719),
        new BackgrounfObject('./assets/img/5_background/layers/2_second_layer/2.png' , 719),
        new BackgrounfObject('./assets/img/5_background/layers/1_first_layer/2.png' , 719),

        new BackgrounfObject('./assets/img/5_background/layers/air.png' , 719*2),
        new BackgrounfObject('./assets/img/5_background/layers/3_third_layer/1.png' , 719*2),
        new BackgrounfObject('./assets/img/5_background/layers/2_second_layer/1.png' , 719*2),
        new BackgrounfObject('./assets/img/5_background/layers/1_first_layer/1.png' , 719*2),

        new BackgrounfObject('./assets/img/5_background/layers/air.png' , 719*3),
        new BackgrounfObject('./assets/img/5_background/layers/3_third_layer/2.png' , 719*3),
        new BackgrounfObject('./assets/img/5_background/layers/2_second_layer/2.png' , 719*3),
        new BackgrounfObject('./assets/img/5_background/layers/1_first_layer/2.png' , 719*3),
    ],
     [
        new Coin(300, 100),
        new Coin(500, 180),
        new Coin(550,180),
        new Coin(525, 140),
        new Coin(850, 120),
        new Coin(1100, 150),
        new Coin(1300, 85),
        new Coin(1600, 220),
        new Coin(1600,270),
        new Coin(1700, 140),
        new Coin(1840, 120),
        new Coin(1900, 100)
    ],

    [
        new SalsaBottle(250, 50),
        new SalsaBottle(500, 50),
        new SalsaBottle(480, 120),
        new SalsaBottle(800, 120),
        new SalsaBottle(950, 70),
        new SalsaBottle(1000, 140),
        new SalsaBottle(1700, 30),
        new SalsaBottle(1800, 60)
    ]
);