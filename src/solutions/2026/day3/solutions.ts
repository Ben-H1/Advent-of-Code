import { forEach2d, map2d, splitTo2d } from '@util/array';

type Coordinate = {
    x: number;
    y: number;
};

enum CellType {
    Tree = '#',
    Ground = '.'
}

type Cell = {
    type: CellType;
};

type Grid = Cell[][];

const parseGrid = (input: string): Grid => {
    const grid = splitTo2d(input);
    return map2d(grid, (cell) => ({ type: cell as CellType }));
};

const printGrid = (grid: Grid): void => {
    const gridString = grid.map(row => row.map(cell => cell.type).join('')).join('\n');
    console.log(gridString);
};

export const part1Solution = (input: string): string => {
    const grid = parseGrid(input);
    let squareCount = 0;

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            for (let i = 1; i < Math.min(grid.length - y, grid[y].length - x); i++) {
                const topLeft = grid[y][x];
                const topRight = grid[y][x + i];
                const bottomLeft = grid[y + i][x];
                const bottomRight = grid[y + i][x + i];

                if (topLeft.type === CellType.Tree && topRight.type === CellType.Tree && bottomLeft.type === CellType.Tree && bottomRight.type === CellType.Tree) {
                    squareCount++;
                }
            }
        }
    }

    return squareCount.toString();
};

export const part2Solution = (input: string): string => {
    const grid = parseGrid(input);

    const treeCoordinates: Coordinate[] = [];

    forEach2d(grid, (cell, { x, y }) => {
        if (cell.type === CellType.Tree) {
            treeCoordinates.push({ x, y });
        }
    });

    const treeCoordinatePairs = treeCoordinates.flatMap((coord1, index) => {
        return treeCoordinates.slice(index + 1).map(coord2 => [coord1, coord2]);
    });

    const possibleSquares: Coordinate[][] = [];

    treeCoordinatePairs.forEach(([coord1, coord2]) => {
        const dx = coord2.x - coord1.x;
        const dy = coord2.y - coord1.y;

        const coord1Perpendicular1: Coordinate = { x: coord1.x - dy, y: coord1.y + dx };
        const coord1Perpendicular2: Coordinate = { x: coord1.x + dy, y: coord1.y - dx };
        const coord2Perpendicular1: Coordinate = { x: coord2.x - dy, y: coord2.y + dx };
        const coord2Perpendicular2: Coordinate = { x: coord2.x + dy, y: coord2.y - dx };

        const potentialSquare1Coordinates = [coord1, coord2, coord1Perpendicular1, coord2Perpendicular1];
        const potentialSquare2Coordinates = [coord1, coord2, coord1Perpendicular2, coord2Perpendicular2];

        const isSquare1InGrid = potentialSquare1Coordinates.every(coord => {
            return coord.x >= 0 && coord.x < grid[0].length && coord.y >= 0 && coord.y < grid.length;
        });

        const isSquare2InGrid = potentialSquare2Coordinates.every(coord => {
            return coord.x >= 0 && coord.x < grid[0].length && coord.y >= 0 && coord.y < grid.length;
        });

        if (isSquare1InGrid) {
            possibleSquares.push(potentialSquare1Coordinates);
        }

        if (isSquare2InGrid) {
            possibleSquares.push(potentialSquare2Coordinates);
        }
    });

    const orderedSquares = possibleSquares.map(square => square.map(({ x, y }) => `${x},${y}`).sort().join('|'));

    const uniquePossibleSquares = Array.from(new Set(orderedSquares));

    const validSquares = uniquePossibleSquares.filter(squareString => {
        const squareCoordinates: Coordinate[] = squareString.split('|').map(coordString => {
            const [x, y] = coordString.split(',').map(Number);
            return { x, y };
        });

        return squareCoordinates.every(({ x, y }) => grid[y][x].type === CellType.Tree);
    });

    const squareCount = validSquares.length;

    return squareCount.toString();
};
