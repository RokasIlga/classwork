'use strict';
// const h1 = document.querySelector('h1');
// const h2 = document.querySelector('h2');
// h1.innerHTML= '<span style="color: red;">h1</span> test';
// h2.textContent= '<span style="color: red;">h2</span> test';
// const changeColorToRed = ()=> h2.style.color = 'red';
// // const changeColorToblue = ()=> h2.style.color = 'blue';
// h2.addEventListener('click', ()=>h2.style.color = 'blue')

//1
// const p = document.querySelector('p');
// const btn = document.querySelector('button');
// const changeColorToRed = ()=> p.style.color = 'blue';
// const changeColorToBlue = ()=> p.style.color = 'green';
// btn.addEventListener('click', ()=> p.style.color = 'red')

//2

// const img = document.querySelector('img');
// const bigger = document.querySelector('button');
// const smaller = bigger.nextElementSibling;

// let width = parseInt(img.style.width);
// console.log(width);

// bigger.addEventListener('click', ()=>{
//     img.width += 50;
//     img.style.width = `${width}px`;
// })
// smaller.addEventListener('click', ()=>{
//     img.width -= 50;
//     img.style.width = `${width}px`;
// })

//3

// const img = document.querySelector('img');
// const nespalvotas = document.querySelector('button');
// const spalvotas = nespalvotas.nextElementSibling;

// spalvotas.addEventListener('click', ()=>{
// img.style.filter = "grayscale(100%)";
// })
// nespalvotas.addEventListener('click', ()=>{
// img.style.filter = "grayscale(0%)";
// })      

//7
// const button = document.querySelector('#btn');
// const color = () =>{
//     const red = Math.floor(Math.random()*256);
//     const green = Math.floor(Math.random()*256);
//     const blue = Math.floor(Math.random()*256);

//     document.body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
// }
// button.addEventListener('click',color);
// const eventcheck = button.nextElementSibling;
// eventcheck.addEventListener('click',e=>console.log(e));

//4 
// const txt = document.querySelector('h1');
// const btn = document.querySelector('button');
// btn.addEventListener('click', () => {
//     txt.textContent = 'Pavadinimas'
// })

//5
// const komentaras = document.querySelector("button");
// const forma = document.querySelector("div");

// komentaras.addEventListener("click", () => forma.classList.toggle("forma") );

// const pateikti = document.getElementsByClassName("pateikti")[0];

// pateikti.addEventListener("click", () => {
// const name = document.querySelector("input");
// const text = document.querySelector("textarea");
// let hasValues = name.value && text.value;
// if (hasValues) {
// alert("ačiū jūms už nuomonę");
// forma.classList.toggle("forma");
// } else {
// alert("irasykit ka nors pls");
// }
// } );

//6
// const img = document.querySelector('img');
// const div = document.querySelector('div');
// const left = document.querySelector('button');
// const right = left.nextElementSibling;
// const hide = right.nextElementSibling;
// const bottom = hide.nextElementSibling;
// const returm = bottom.nextElementSibling;
// div.style.border = ('1px solid black');
// div.style.width = ('700px');

// left.addEventListener('click', () => {
// img.style.visibility = 'visible';
// img.style.float = 'left';
// img.style.removeProperty('position');
// });

// right.addEventListener('click', () => {
// img.style.visibility = 'visible';
// img.style.float = 'right';
// img.style.removeProperty('position');
// });

// hide.addEventListener('click', () => {
// img.style.visibility = 'hidden';
// img.style.removeProperty('position');
// });

// bottom.addEventListener("click", () => {
// img.style.visibility = 'visible';
// img.style.float = 'bottom';
// });

// returm.addEventListener('click', () => {
// img.style.removeProperty('Float');
// img.style.removeProperty('visibility');
// img.style.removeProperty('position');
// });

//forma

// const inputName = document.getElementsByName('vardas')[0];

// const adress = document.getElementsByName('adress')[0];

// const komentaras = document.querySelector('textarea');

// const button = document.querySelector('form').lastElementChild;

// const h1 = document.querySelector('h1');

// console.log(adress, inputName, komentaras, h1, button);

// button. addEventListener('click', ()=>{
// h1.textContent= `Thank you ms/mr ${inputName.value}. Your addres is ${adress.value}. Your comment ${komentaras.value}`;
// })

// const form = document.forms[0];
// const h1 = document.querySelector('h1');
// form.addEventListener('submit', e=>{
//     e.preventDefault();
//     const inputName = e.target[0].value;
//     console.log(inputName);

//     const adress = e.target[1].value;
//     console.log(adress);

//     const komentaras = e.target[2].value;
//     console.log(inputName, adress, komentaras);
//     h1.textContent= `thanks, ${inputName}, for order at ${adress}, comments: ${komentaras}`
// });

//atspek skc

const form = document.forms[0];
// const count = document.getElementById('resultCount');
// const result = document.getElementById('resultCount');

const count = document.getElementById('resultCount');
const result = document.getElementById('resultCount');
const input = document.getElementsByName('input')[0];
let rando = Math.floor(Math.random()*101);
let attempt = 0;

while (input!==rando) {
    if (input==rando) {
            result.textContent= `You've won!`;
            count.textContent= `it took you ${count} try(ies)!`;
            attempt++;
    } else{
        if (input>rando) {
            result.textContent= `Number is lower`;
            count.textContent= `you are on your ${count} attempt`;
            attempt++;
        } else if (input<rando) {
            result.textContent= `Number is higher`;
            count.textContent= `you are on your ${count} attempt`;
            attempt++;
        } else{
            attempt++;
            continue;
        }
    }
}