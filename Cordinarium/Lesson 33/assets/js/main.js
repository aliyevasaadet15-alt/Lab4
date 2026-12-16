// example 1

let number = prompt ("Number");
let a = parseInt(number / 10);
let b = number % 10;
console.log(a,b);

//example 2

// var a = prompt(2);
// var b = prompt(3);
// console.log(a**2 + b**2);


//example 3

let level = prompt("Level");
if (level >= 1 && level <= 3) {
    console.log("Initial");
} else if (level >= 4 && level <= 6 ){
    console.log("Average");
}else if (level >= 7 && level <= 9 ){
    console.log("Sufficient");
}else if (level >= 10 && level <= 12 ){
    console.log("High");
}else{
    console.log("Unknown");
}
