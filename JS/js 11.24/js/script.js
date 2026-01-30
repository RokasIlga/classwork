'use strict';
// //1
// const array = [];
// arr[0] = `1`;
// arr[1] = `2`;
// arr[2] = `3`;
// console.log(array);

// //2
// const array = [2, 5, 6, 8, 1, 9];
// console.log(array[0], array[5]);

// //3
// const array = [99, 55, 77];
// array.forEach((value, index) => {
//     console.log(`skacius - ${value}; vieta eileje - ${index + 1};`);
// });

// //4
// let a = 0;
// const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// array.forEach((value, index) => {
//     console.log(`skaicius - ${value}; eile - ${index + 1};`);
// });
// for (let i = 0; i < array.length; i++) {
//     console.log(`skaicius-${array[i]}, eile-${a + 1}`);
//     a++
// }

// //5
// const array = [100, 100];
// array.unshift("hello", true);
// console.log(array);


// 6
// const array = [1, 2];
// array[9] = true
// for (let i = 0; i < array.lenght; i++) {
//     console.log(i);
// }
// for (let arr60 in array) {
//     console.log(array[arr60]);
// }
// for (let arr61 of array) {
//     console.log(array[arr61]);
// }
// array.forEach(arr60 => console.log(arr60));

// 7

// 8

// 9
// const arr1 = [];
// const arr2 = [];
// for (let i = 0; i < 10; i++) {
//     arr1[i] = +prompt(`reiksme 1 arejas indeksu ${i}?`);
//     arr2[i] = +prompt(`reiksme 2 arejas indeksu ${i}?`);
// }
// for (let i = 0; i < 10; i++) {
//     let c = arr1[i] + arr2[i]
//     console.log(c);
// }

// 10
// const arr1 = [];
// const arr2 = [];
// for (let i = 0; i < 7; i++) {
//     let nR1 = +prompt(`1 arejo ${i} reiksme?`);
//     arr1.push(nR1);
//     let nR2 = +prompt(`2 arejo ${i} reiksme?`);
//     arr2.push(nR2);
// }
// const arr3 = arr1.map((el, i) => el * arr2[i]);
// console.log(arr3);

// 11
// function random(a, b) {
//     return Math.floor(Math.random() * (b - a + 1)) + a;
// }
// let n = +prompt("ilgis");
// let a = +prompt("pradhzia");
// let b = +prompt("pabaiga");
// let arr = [];
// for (let i = 0; i < n; i++) {
//     arr.push(random(a, b));
// }
// console.log(arr);

// 12
// let arrA = []
// for (let i = 0; i < 12; i++) {
//     arrA[i] = +prompt(`ivesk array ${i} reiksme`);
// }
// let a = 0;
// for (let i = 0; i < arrA.length; i++) {
//     if (arrA[i] === 0) {
//         a++
//     }
// }
// console.log(`nuliu kiekis ${a}`);
// let ac = arrA.filter(x => x === 0).length;
// console.log(`nuliu filter ${ac}`);

// 13
// function random(start, end) {
//     let rand = Math.random() * (end - start + 1) + start;
//     return rand;
// }
// function randomg(array, length, start, end) {
//     for (let i = 0; i < length; i++) {
//         array[i] = random(start, end);
//     }
// }
// const arrB = [];
// let dal = 0;
// let res = 0;
// randomg(arrB, 20, 0, 10);
// for (let i = 0; i < arrB.length; i++) {
//     if (arrB[i] % 3 == 0 && arrB[i] != 0) {
//         dal++;
//         res += arrB[i];
//     }
// }
// console.log(dal);
// console.log(res);
// res = 0;
// const dArray = arrB.filter(el => el % 3 == 0 && el != e);
// dal = dArray.length;
// dalinasiArray.forEach(element => {
//     res += element;
// });
// console.log(dal, res);

// 14
// let arrC = Array.from({ length: 30 }, () => Math.floor(Math.random() * 40))
// let k = +prompt("Koki kintamaji pakeisti i 100?")
// if (k >= 1 && k <= 30) {
//     arrC[k - 1] = 100
// }
// console.log(arrC)

// 15
// const arrD = randomArrayGenerator();
// const filteredArr = arrD.filter(item => item > 0);
// console.log(arrD, '\n', filteredArr);

// 16
// const arrF = randomArrayGenerator();
// console.log(arrF);
// let inx1 = +prompt('Type first index, you want to change:');
// let inx2 = +prompt('Type second index, you want to change:');
// let val = arrF[inx2]
// arrF[inx2] = arrF[inx1];
// arrF[inx1] = val;
// console.log(arrF);

// 17
// function random(start, end) {
//     let rand = Math.round((Math.random() * (end - start + 1) + start) * 100) / 100;
//     return rand;
// }
// function randomGenerator(array, length, start, end) {
//     for (let i = 0; i < length; i++) {
//         array[i] = random(start, end);
//     }
// }
// const prekes = [];
// let avg = 0;
// let p = +prompt("Pabrangimas procentais?");
// p /= 100;
// randomGenerator(prekes, 200, 0, 20);
// prekes.forEach(el => avg += el);
// avg = Math.round((avg / prekes.length) * 100) / 100;
// const nPrekes = prekes.map(mk => {
//     if (mk < avg) {
//         return Math.round((mk + (mk * p)) * 100) / 100;
//     }
//     else {
//         return mk;
//     }
// });
// console.log(avg, nPrekes, prekes);

// 18
// function random(start, end) {
//     let rand = Math.random() * (end - start + 1) + start;
//     return rand;
// }
// function randomGenerator(array, length, start, end) {
//     for (let i = 0; i < length; i++) {
//         array[i] = random(start, end);
//     }
// }
// const arrG = [];
// randomGenerator(arrG, 20, 0, 20);
// let ka = +prompt("koki elementa pašalint?");
// const arrH = arrG.map((el, index, arr) => {
//     if (index < ka) {
//         return el;
//     }
//     else {
//         return arr[index + 1];
//     }
// })
// arrH.length = arrG.length - 1;
// console.log(arrG);
// console.log(arrH);

