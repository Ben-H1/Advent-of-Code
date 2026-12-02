import { product } from '@util/math';

export const part1Solution = (input: string): string => {
    const numbers = input.split('\n').map(Number);
    const numberFrequencies: Record<number, number> = {};

    numbers.forEach(n => numberFrequencies[n] = (numberFrequencies[n] || 0) + 1);

    const sortedNumbers = Object.entries(numberFrequencies).sort(([, a], [, b]) => b - a);
    const result = product(...sortedNumbers.slice(0, 3).map(a => parseInt(a[0])));

    return result.toString();
};

export const part2Solution = (input: string): string => {
    const numbers = input.split('\n').map(Number);
    const numberFrequencies: Record<number, number> = {};

    numbers.forEach(n => numberFrequencies[n] = (numberFrequencies[n] || 0) + 1);

    const sortedNumbers = Object.entries(numberFrequencies).sort(([, a], [, b]) => a - b);
    const result = product(...sortedNumbers.slice(0, 3).map(a => parseInt(a[0])));

    return result.toString();
};
