const PI = Math.PI;
const WALL = 0.01;
let sumVolume = 0;
let innerRad = 0.5/2-WALL;

for(let i=1; i<=12; i++){
    sumVolume += 4/3*PI*(innerRad)**3;
    innerRad+=WALL;
}

console.log(`Сума внутрішніх об'ємів шарів = ${sumVolume} м^3`);
