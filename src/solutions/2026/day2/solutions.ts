type Waypoint = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

const waypoints: Waypoint[] = ['r', 'o', 'y', 'g', 'b', 'v'];

const getWaypointAtPosition = (position: number): Waypoint => waypoints[position % waypoints.length];

const getNextWaypointDistance = (position: number, waypoint: Waypoint): number => {
    let distance = 1;

    while (getWaypointAtPosition(position + distance) !== waypoint) {
        distance++;
    }

    return distance;
};

const getWaypointCombinations = (): Waypoint[][] => {
    const combinations: Waypoint[][] = [];

    const generate = (current: Waypoint[], remaining: Waypoint[]) => {
        if (remaining.length === 0) {
            combinations.push(current);
            return;
        }

        remaining.forEach((waypoint, index) => {
            generate(
                [...current, waypoint],
                remaining.filter((_, remainingIndex) => remainingIndex !== index),
            );
        });
    };

    generate([], waypoints);
    return combinations;
};

const getProgramDistance = (program: Waypoint[]): number => {
    let position = 0;

    program.forEach(waypoint => {
        position += getNextWaypointDistance(position, waypoint);
    });

    return position;
};

export const part1Solution = (input: string): string => {
    const program = input.split('') as Waypoint[];
    
    const distance = getProgramDistance(program);

    return distance.toString();
};

export const part2Solution = (input: string): string => {
    const program = input.split('') as Waypoint[];

    const groupedLengths: Record<Waypoint, number> = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };

    program.forEach(waypoint => groupedLengths[waypoint]++);

    const combinations = getWaypointCombinations();

    const programs = combinations.map(combination => {
        let newProgram: Waypoint[] = [];

        combination.forEach(waypoint => {
            newProgram.push(...Array(groupedLengths[waypoint]).fill(waypoint));
        });

        return newProgram;
    });

    const uniquePrograms = Array.from(new Set(programs.map(p => p.join('')))).map(p => p.split('') as Waypoint[]);

    const distances = uniquePrograms.map(program => getProgramDistance(program));
    const bestDistance = Math.max(...distances);

    return bestDistance.toString();
};
