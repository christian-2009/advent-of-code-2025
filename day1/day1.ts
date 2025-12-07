import * as fs from 'fs';

const getInput = () => {
    const content = fs.readFileSync('input.txt', 'utf-8');
    return content.split(/\r?\n/);
}

const main = () => {
    const input = getInput();
    let currentNumber = 50
    let numberOfZeros = 0

    for (const rotation of input) {
        const direction = rotation[0]
        const valueToRotate = rotation.slice(1)
        const prevCurrentNumber = currentNumber

        if (direction === 'R') {
            currentNumber += parseInt(valueToRotate)
        } else if (direction === 'L') {
            currentNumber -= parseInt(valueToRotate)
        }

        if (prevCurrentNumber < -100 || currentNumber < -100 || prevCurrentNumber > 100 || currentNumber > 100 ||
            (currentNumber < 0 && prevCurrentNumber > 0) || (currentNumber > 0 && prevCurrentNumber < 0) || currentNumber % 100 === 0) {
            const numberPassesZero = (prevCurrentNumber < 0 && currentNumber >= 0) || (currentNumber <= 0 && prevCurrentNumber > 0)
            const numberToAdd = numberPassesZero ? Math.floor(Math.abs(currentNumber) / 100) + 1 : Math.floor(Math.abs(currentNumber) / 100)
            numberOfZeros += numberToAdd
        }

        currentNumber = currentNumber % 100
    }

    return numberOfZeros;
}

console.log(main());


