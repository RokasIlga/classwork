"use strict";

//1
// let a1 = [1,2,3];
// let b1 = [4,5,6];
// let c1 = [];
// for (let i = 0; i < a1.length; i++) {
//     c1[i]=a1[i];
//     c1[i+a1.length]=b1[i]
// };
// console.log(c1);

//2
// let a2 = [1,2,3];
// let b2 = [];
// for (let i = 0; i < a2.length; i++) {
//     b2[i]=a2[i];
// };
// console.log(a2);
// console.log(b2);

//3
// let a3 = [1,2,3,4,5];
// let b3 = 0;
// for (let i = 0; i < a3.length; i++) {
//         b3 +=(a3[i])
// };
// console.log(b3);

//4
// let a4 = [1,6,3,4,5]
// let b4 = 0
// for (let i = 1; i < a4.length; i++) {
//     if (a4[i] > b4) {
//         b4 = a4[i];
//     }
// };
// console.log(b4);

//5
// let a5 = [1, -2, 23, 54, 5];
// let b5 = a5[0];
// for (let i = 1; i < a5.length; i++) {
//     if (a5[i]>b5) {
//         b5=a5[i]
//     }
    
// };
// console.log(b5);

//6
// let a6 = [1,2,3,4,10];
// let b6 = 0
// let c6 = 0;
// for (let i = 0; i < a6.length; i++) {
//         c6 +=a6[i]
// };
// b6 += c6/a6.length;
// console.log(b6);

//7
// let a7 = [1, 2, 3, 4, 5, 6];
// let b7 = [];
// for (let i = a7.length - 1; i >= 0; i--) {
//   let c7 = a7[i];
//   b7.push(c7);
// };
// console.log(b7);

//8
// let a5 = [1,2,3,4,5,6];
// let b5 = [];
// for (let i = 1; i < a5.length; i++) {
//     if (a5[i]%2===0) {
//         b5.push(a5[i])
//     }
// };
// console.log(b5);

//11
// let a11=[1, '2', 3, '4', 5]
// let b11=[]
// for (let i=0; i<a11.length; i++){
//    if(typeof(a11[i])!=="string"){
//     b11[b11.length]=a11[i]
//    }
// };
// console.log(b11);
 
//12
// let a12 = [12,2,6,5,15,32,4,8];
// let b12 = [];
// let c12 = 5;
// let d12 = 20;
// let e12 = 0;
// for (let i = 0; i < a12.length; i++) {
//     if (a12[i]<=c12 || a12[i]>=d12) {
//         b12[e12]=a12[i];
//         e12++;
//     }
// };
// console.log(b12);

//13
// let a13 = [1,-2,3,-4,5,-6];
// let b13 = [];
// let c13 = [];
// let d13 = 0;
// let e13 = 0;
// for (let i = 0; i < a13.length; i++) {
//     if (a13[i]>=0) {
//         b13[d13]=a13[i];
//         d13++;
//     } else {
//         c13[e13]=a13[i];
//         e13++;
//     }
// };
// console.log(b13);
// console.log(c13);
//14
// let a14 = [1.5,3.2,3,8,5.8,6];
// let b14 = [];
// let c14 = 0;
// for (let i = 0; i < a14.length; i++) {
//     if (a14[i]%1===0) {
//         b14[c14]=a14[i];
//         c14++;
//     }
// }
// console.log(b14);
