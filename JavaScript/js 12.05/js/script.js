"use strict";
//20
// function random(a, b) {
//     return Math.floor(Math.random() * (b - a + 1)) + a;
// }
// let n = 40;
// let a = +prompt(`pradhzia`);
// let b = +prompt(`pabaiga`);
// const arrT = [];
// const arrayT = [];
// for (let i = 0; i < n; i++) {
//     arrT.push(random(a, b));
// }
// for (let i = a; i < arrT.length; i++) {
//     if (0>arrT[i]) {
//         arrayT.push(arrT[i]);
//     }
// }
// for (let i = a; i < arrT.length; i++) {
//     if (0===arrT[i]) {
//         arrayT.push(arrT[i]);
//     }
// }
// for (let i = a; i < arrT.length; i++) {
//     if (0<arrT[i]) {
//         arrayT.push(arrT[i]);
//     }

// }
// console.log(arrayT);

//21
// function random(a, b) {
//     return Math.floor(Math.random() * (b - a + 1)) + a;
// }
// let n = 70;
// let a = +prompt(`pradhzia`);
// let b = +prompt(`pabaiga`);
// const arrZ = [];
// const arrayZ = [];
// for (let i = 0; i < n; i++) {
//     arrZ.push(random(a, b));
// }
// let min = arrZ[0];
// let max = arrZ[0];
// let minindex;
// let maxindex;
// for (let i = a; i < arrZ.length; i++) {
//     if (arrZ[i] > max) {
//         max = arrZ[i];
//         maxindex = i;
//     }
//     if (arrZ[i] < min) {
//         min = arrZ[i];
//         minindex = i;
//     }
// }
// console.log(arrZ);
// console.log(`Max: index ${maxindex}. Value ${max} `);
// console.log(`Min: index ${minindex}. Value ${min} `);

//22
// function random(a, b) {
//     return Math.floor(Math.random() * (b - a + 1)) + a;
// }
// let n = 8 ;
// let a = 1;
// let b = 10;
// const arrZ = [];
// const arrayZ = [];
// for (let i = 0; i < n; i++) {
//     arrZ.push(random(a, b));
// }
// let min = arrZ[0];
// let max = arrZ[0];
// let minindex;
// let maxindex;
// for (let i = a; i < arrZ.length; i++) {
//     if (arrZ[i] > max) {
//         max = arrZ[i];
//         maxindex = i;
//     }
//     if (arrZ[i] < min) {
//         min = arrZ[i];
//         minindex = i;
//     }
// }
// let sum=0;
// let d = max+min;
// for (let i=0; i<arrZ.length; i++){
//     sum+=arrZ[i];
// }
// console.log(Math.round((sum-d)/6));

//23