const PI = 3.14159;
let sumVolume = 0;
const WALL = 0.01;
let diam = 0.5;

for(let i=1; i<=12; i++){
    let volume = 4/3*PI*(diam/2)**3;
    sumVolume += volume ;
    diam+=(WALL*2);
    console.log(`diam ${i} =`,diam);
    console.log(`volume ${i} =`,volume);
    console.log(`sumVolume ${i} =`,sumVolume);
}

// console.log(sumVolume);
