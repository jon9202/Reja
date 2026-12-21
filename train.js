function reverseSentence(str) {
    return str
        .split(" ")
        .map(word => word.split("").reverse().join(""))
        .join(" ");
}

console.log(reverseSentence("we are learning typescript"));


// function countVowels(str) {
//   let count = 0;

//   for (const letter of str.toLowerCase()) {
//     if ("qwerty".includes(letter)) {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countVowels("string")); // 1
// console.log(countVowels("hello"));  // 2
// console.log(countVowels("Apple"));  // 2





// function findDoublers(word) {
//   for (let i = 0; i < word.length; i++) {
//     for (let k = i + 1; k < word.length; k++) {
//       if (word[i] === word[k]) {
//         return true;
//       }
//     }
//   }

//   return false;
// }

// console.log(findDoublers("address"));  // true
// console.log(findDoublers("string")); // false



// function checkNumber (a) {
//      return new Promise((resolve, reject) => {
//   if (a > 10) {
//     resolve ("Number is valid");
//   } else {
//     reject ("Number is too small");
//   }
// })
// }

// checkNumber(5)
//    .then((result) => {
//     console.log(result);
//    })
//    .catch((error) => {
//     console.log(error);
//    })

// async function getUser() {
//   return new Promise ((resolve, reject) => {
//     setTimeout(() => {
//       resolve("User data received");
//     }, 5000);
//   });
// }

// async function showUser() {
//   const result = await getUser();
//   console.log(result);
// }

// showUser();


// function teskariQilish (string) {
//             return string.split("").reverse().join("");
//         }

//         console.log(teskariQilish("Python"));




// class Ticket {
//     #price;
//     #ticketID;
//     constructor ( passengerName, departureCity, destinationCity, price, ticketID) {
//         this.passengerName = passengerName;
//         this.departureCity = departureCity;
//         this.destinationCity = destinationCity;
//         this.#price = price;
//         this.#ticketID = ticketID
//     }

//     showTicket() {
//         console.log(`This flight departures from ${this.departureCity} to ${this.destinationCity}, 
//         Your ticket ID: ${this.#ticketID} and price: $${this.#price}`);

//     }

//     changeDestination (newCity) {
//         const oldDestination = this.destinationCity;
//         if (newCity !== this.destinationCity ) {
//             this.destinationCity = newCity;
//             console.log (`Destination changes from ${oldDestination} to ${newCity}, now new flight from ${this.departureCity} to ${this.destinationCity}`);
//         } else {
//             console.log(`You entered the same destination. Try to write a different destination`);
//         }
//     }
//      applyDiscount (percent) {
//         this.#price -= this.#price*percent/100
//         // const finalPrice  = this.#price - discount;
//         // return finalPrice;
//     // if (percent > 0 && percent <= 100) {
//     //     this.#price -= this.#price * percent/100;
//     //     console.log(`${percent}% discount applied!`);
//     // }else {console.log("Invalid discount");
//     // }
//     }
    
//     showFinalPrice () {
//          const discount = (this.#price * percent)/100;
//           const finalPrice  = this.#price - discount;
//         return finalPrice;




        // function teskariQilish (string) {
        //     return string.split("").reverse().join("");
        // }

        // console.log(teskariQilish("Python"));
        
        // const finalPrice  = this.#price - discount;
        // return finalPrice;
    //     console.log("Final price:", this.#price);
    // //     const discount = (this.#price * percent)/100;
    // //     finalPrice  = this.#price - discount;
    // //    console.log(`Passenger: ${this.passengerName}, your current ticket price this.finalPrice`)
//     }
       
// //       console.log(` Passenger: ${this.passengerName}, original ticket price ${this.#price}, final price ticket`, finalPrice);

// //     }
// }

// const johnTicket = new Ticket ("John", "Nukus", "Namangan", 20, 134525262);
// johnTicket.showTicket();
// johnTicket.changeDestination("Andijon");
// johnTicket.applyDiscount(15);
// johnTicket.showFinalPrice();

// console.log(johnTicket.applyDiscount(15));



// class Shop {
//     constructor(futbolka, koylak, shim) {
//         this.futbolka = futbolka;
//         this.koylak = koylak;
//         this.shim = shim;
//     }

//     qoldiq() {
//         console.log(`Hozir ${new Date().toLocaleTimeString()} da 
//         ${this.futbolka}ta futbolka, ${this.koylak}ta koylak va 
//         ${this.shim}ta shim mavjud!`);
//     }

//     sotish(mahsulot, soni) {
//         this[mahsulot] -= soni;

//         console.log(`${soni}ta ${mahsulot} sotildi.`);
//         console.log(`Vaqt: ${new Date().toLocaleTimeString()}`);
//     }

//     qabul(mahsulot, soni) {
//         this[mahsulot] += soni;

//         console.log(`${soni}ta ${mahsulot} qabul qilindi.`);
//         console.log(`Vaqt: ${new Date().toLocaleTimeString()}`);
//     }
// }

// const shop = new Shop(24, 25, 22);

// shop.qoldiq();

// shop.sotish("futbolka", 20 );

// shop.qabul("shim", 34);

// shop.qoldiq();







// console.log("Jack Ma maslahatlari");

// const list = [
//   "yaxshi talaba bo'ling", // 0–20
//   "to'g'ri boshliq tanlang va koproq hato qiling", // 20–30
//   "uzingizga ishlashingizni boshlang", // 30–40
//   "siz kuchli bolgan narsalarni qiling", // 40–50
//   "yoshlarga investitsiya qiling", // 50–60
//   "endi dam oling, foydasi yoq endi", // 60
// ];


//  function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(function() {
//         callback(null, list[5]);
//     }, 1000);
       
//   }
// }



// console.log('passed here 0');
// maslahatBering(70, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });
// console.log('passed here 1');



// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function() {
//         callback(null, list[5]);
//     }, 5000);
       
//   }
// }

// maslahatBering(10, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   console.log("javob:", data);
// });

// maslahatBering('salom', (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });

// console.log('passed here 0');
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });
// console.log('passed here 1');



// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return list[5];
//     // setTimeout(function () {
//     //   return list[5];
//     // }, 5000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(70)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("passed here 1");


// async/await
// async function run() {
//     let javob = await maslahatBering(20);
//     console.log(javob);

//     javob = await maslahatBering(31);
//     console.log(javob);

//     javob = await maslahatBering(41);
//     console.log(javob);
// }

// run();

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise ((resolve, reject) => {
//       setTimeout(() => {
//       resolve (list[5]);
//     }, 5000);
//     });
//   }
// }


// async function run() {
//     let javob = await maslahatBering(25);
//     console.log(javob);

//     javob = await maslahatBering(70);
//     console.log(javob);

//     javob = await maslahatBering(41);
//     console.log(javob);
// } 

// run();


// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise ((resolve, reject) => {
//       setInterval(() => {
//       resolve (list[5]);
//     }, 1000);
//     });
//   }
// }

// async function run() {
//     let javob = await maslahatBering(65);
//     console.log(javob);
// }

// run();


// function countLetter(letter, word) {
//     let count = 0;

//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++;
//         }
//     }

    
//     return count;
// }

// console.log(countLetter("e", "engineer"));


// function countDigits(str) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if(str[i] >= "0" && str[i] <= "9") {
//             count++;
//         }
//     }
//     return count;
// }

// console.log(countDigits("hello1234world89"));



// function reverseNumber (x) {
//     let result =
//     String(x).split("").reverse().join("");
//     return Number(result);
// }

// console.log(reverseNumber(32243));


// function countNumber (array,number) {
//     let count = 0;
//     for (let i = 0; i < array.length; i++ ) {
//         if (array[i] === number) {
//             count = count + 1;
        
//         }
        
//     }
//     return count;
// }

// console.log(countNumber([1, 2, 6, 7, 2, 3, 4, 3], 3));


// function checkContent(str1, str2) {
//     if (str1.length !== str2.length) {
//         return false;
//     }

//     let arr1 = str1.split("").sort().join("");
//     let arr2 = str2.split("").sort().join("");

//     return arr1 === arr2;
// }

// console.log(checkContent("mitgroup", "gmtiprou")); // true
// console.log(checkContent("hello", "world"));       // false
// console.log(checkContent("listen", "silent"));     // true
