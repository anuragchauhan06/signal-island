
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
        nextLevel: 'level3',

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
    },
        level3: {
        name: 'Forgotten Shores',
        nextLevel: null,

        world: {
            width: 1024,
            height: 768,
            tileSize: 32
        },

        // A new asymmetric island silhouette
        shape: [
            [15, 17],
            [12, 20],
            [10, 23],
            [8, 25],
            [7, 26],
            [7, 27],
            [8, 27],
            [9, 26],
            [10, 25],
            [11, 24],
            [10, 23],
            [9, 22],
            [8, 21],
            [9, 20],
            [11, 19],
            [13, 18],
            [15, 17]
        ],

        trees: [
            [12, 7],
            [23, 8],
            [12, 13],
            [21, 15],
            [16, 17]
        ],

        rocks: [
            [18, 6, 'rock'],
            [25, 11, 'mossyRock'],
            [14, 15, 'bush'],
            [19, 17, 'rock']
        ],

        fragments: [
            [24, 7],
            [11, 12],
            [17, 18],
            [10, 28]
        ],

        beacon: {
            gridX: 17,
            gridY: 10
        }
    },
    level4: {
        name: 'THE Forgotten Desert',
        nextLevel: null,

        world: {
            width: 1024,
            height: 768,
            tileSize: 32
        },

        // Wide desert landscape
        shape: [
            [14, 18],
            [12, 20],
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
            [10, 21],
            [12, 19],
            [14, 17]
        ],

        // Desert decorations - populated in upcoming commits
        trees: [],
        rocks: [],

        cacti: [
            [10, 10],
            [22, 8],
            [8, 18],
            [26, 28],
            [18, 32]
        ],

        ruins: [
            [15, 8],
            [20, 10],
            [12, 16],
            [10, 20]
        ],

        oasis: {
            gridX: 19,
            gridY: 9
        },

       fragments: [[9,14],[24,12],[16,20]],

relics: [
    [12, 10],
    [22, 8],
    [20, 18],
    [12, 26],
    [18, 30]
],

beacon: { gridX:16, gridY:13 }
    }

};
