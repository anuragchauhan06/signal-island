
export const LEVELS = {
    level1: {
        name: 'Signal Island',
        nextLevel: 'level2',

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
    },

        level2: {
        name: 'Whispering Cove',
        nextLevel: null,

        world: {
            width: 1024,
            height: 768,
            tileSize: 32
        },

        shape: [
            [13, 18],
            [11, 20],
            [9, 22],
            [8, 23],
            [7, 24],
            [7, 24],
            [6, 25],
            [6, 25],
            [5, 26],
            [5, 26],
            [6, 25],
            [7, 24],
            [7, 24],
            [8, 23],
            [9, 22],
            [11, 20],
            [13, 18]
        ],

        trees: [
            [12, 8],
            [21, 10],
            [10, 15],
            [22, 17]
        ],

        rocks: [
            [16, 7, 'rock'],
            [19, 13, 'mossyRock'],
            [13, 17, 'bush'],
            [18, 18, 'rock']
        ],

        fragments: [
            [9, 7],
            [22, 12],
            [13, 18]
        ],

        beacon: {
            gridX: 16,
            gridY: 15
        }
    }
};
