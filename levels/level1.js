const level1 = new Level(
    [
        new Chicken(),
        new Chicken(),
        new Chicken(),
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
        new Coin(1600, 220),
        new Coin(1600,270),
    ]
);