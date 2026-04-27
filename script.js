let n = Number(prompt("n=")) 
for (let i = 1; i <= 10; i++){
   console.log(i*n);
}

let a2 = Number(prompt("a2=")) 
if (a2 % 2 == 0){
console.log("juft");
}
else {
console.log("toq");
}

let a1 = Number(prompt("a//"));
let b1 = Number(prompt("b"));
if (a1 > b1) {
console.log("Kattasi : " + a1);
}else if (b1 > a1){ 
 console.log("Kichigi : " + b1);
}else {
  console.log("teng.");
}


let a3 = 2026; 
let b3 = Number(prompt("Tugilgan yilni kiriting:"));
let yosh = a3 - b3;
if (yosh > 0 && yosh < 100) {
    console.log("Sizning yoshingiz: " + yosh);
} else {
    console.log("Notugri yil");
}

let a4 = Number(prompt("a"));
let b4 = Number(prompt("b"));
let c4 = Number(prompt("c4"));
if (a4 > b4) {
 console.log("Kattasi : " + a4);
}else if (b4 > a4){ 
 console.log("Kichigi : " + b4);
 }else if (c4 > a4){ 
 console.log("Kichigi : " + c4);
}
else {
console.log("teng.");
}



let x = Number(prompt("1-son:"));
let y = Number(prompt("2-son:"));
let z = Number(prompt("3-son:"));

let mx = x;
if (y > mx) mx = y;
if (z > mx) mx = z;

console.log("eng katta:", mx);




let s1 = Number(prompt("1-son:"));
let s2 = Number(prompt("2-son:"));
let amal = prompt("amal kiriting (+, -, *, /):");

if (amal === "+") {
    console.log(s1 + s2);
} else if (amal === "-") {
    console.log(s1 - s2);
} else if (amal === "*") {
    console.log(s1 * s2);
} else if (amal === "/") {
    console.log(s1 / s2);
} else {
    console.log("noto‘g‘ri amal");
}







let n2 = Number(prompt("n="));
let sum = 0;

for (let i = 1; i <= n2; i++) {
    sum += i;
}
console.log("yig‘indi:", sum);
