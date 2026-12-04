
export const LEVELS = {
    level1: {
        name: 'Signal Island',

        world: {
            width: 1024,
            height: 768,
            tileSize: 32
        },

        // Island boundaries for each row
        shape: [
            [14, 17],
            [11, 20],
            [9, 22],
            [8, 23],
            [7, 24],
            [6, 25],
            [6, 25],
            [5, 26],
            [5, 26],
            [5, 26],
            [6, 25],
            [6, 25],
            [7, 24],
            [8, 23],
            [9, 22],
            [11, 20],
            [14, 17]
        ],

        trees: [
            [11, 8],
            [21, 9],
            [10, 15],
            [22, 14]
        ],

        rocks: [
            [15, 7, 'rock'],
            [19, 13, 'mossyRock'],
            [13, 17, 'rock'],
            [19, 17, 'bush']
        ],

        fragments: [
            [8, 10],
            [24, 11],
            [18, 5]
        ],

        beacon: {
            gridX: 16,
            gridY: 15
        }
    }
};
