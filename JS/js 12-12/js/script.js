"use strict";
// const mokinys = {
//     name: `Rokas`,
//     age: `17`,
//     country: `Lithuania`,
//     bestFilms: {
//         pulpFiction: 7,
//         inglouriousBasterds: 10,
//         djangoUnchained: 8,
//         onceUponaTimeinHollywood: 9,
//         terrifier: 10,
//     }
// }

//2
// let sandelis = {
//     staliniaiKomp : 30,
//     nesiajamiKomp : 35,
//     laikmenos : 125,
// };
// let sandelioArch = {
//     ...sandelis
// };
// sandelis.nesiajamiKomp = 33;
// delete sandelis.nesiajamiKomp;
// console.log(sandelis, sandelioArch);
// console.log(sandelis == staliniaiKomp);

//3
// class book {
//     constructor(author, publisher, year, pages, language, rating) {
//         this.author = author;
//         this.publisher = publisher;
//         this.year = year;
//         this.pages = pages;
//         this.language = language;
//         this.rating = rating;
//     }
// }
// const bookList = [];
// const newBook = (author, publisher, year, pages, language, rating) => bookList.push(new book(author, publisher, year, pages, language, rating));
// newBook('Abigal Dean', 'Alma littera', 2021, 384, 'Lietuvių', '4.5/5');
// newBook('Robert Karen', 'Oxford University Press', 1998, 348, 'Anglų', '4.1/5');
// newBook('J. K. Rowling', 'Bloomsbury', 1997, 498, 'Angly', '4.9/5');
// for (let key in bookList[0]) {
//     console.log(bookList[0][key]);
// }