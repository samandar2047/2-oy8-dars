// let a = 12;
// function salom(son1 = 0, son2 = 0) {
//   console.log(son1 + son2);
// }
// const hayr = function () {};
// const nimagap = () => {};
// salom(22, 44);

//ildiz olish funksiyasini yasamoqchiman
function butun(son) {
  let butun;
  let qoldiq;
  for (let i = son; i >= 0; i--) {
    if (son % Math.pow(i, 2) == 0) {
      butun = i;
      qoldiq = son / Math.pow(i, 2);
      break;
    }
  }
  return butun;
}
function qoldiq(son) {
  let butun;
  let qoldiq;
  for (let i = son; i >= 0; i--) {
    if (son % Math.pow(i, 2) == 0) {
      butun = i;
      qoldiq = son / Math.pow(i, 2);
      break;
    }
  }
  return qoldiq;
}

let a = +prompt("a=");
let b = +prompt("b=");
let c = +prompt("c=");
let disk = b * b - 4 * a * c;
let a1 = butun(disk);
let b1 = qoldiq(disk);
let javob1 = (-1 * b) / (2 * a) + (a1 + ` ildiz ostida ${b1}`);
let javob2 = (-1 * b) / (2 * a) - (a1 + ` ildiz ostida ${b1}`);

console.log(`bu tenglamani ildizlar ${javob1} va ${javob2}`);

//========================================= 2

// function tosekund(son = 0) {
//   return 60 * son;
// }

// console.log(tosekund(2));

//========================================= 3

// function tonextinteger(son) {
//   return Math.round(son + 0.5);
// }
// console.log(tonextinteger(12));

//========================================= 4

// function uchburchakyuzi(asos, balandlik) {
//   return (asos * balandlik) / 2;
// }
// console.log(uchburchakyuzi(12, 3));

//========================================= 5

// function yosh(son) {
//   return son * 365;
// }
// console.log(yosh(12));

//========================================= 6

// function kub(a) {
//   return Math.pow(a, 3);
// }
// console.log(kub(4));

//========================================= 7

// function firstelement(a) {
//   return a;
// }
// console.log(firstelement(1, 2, 3, 4, 4));

//========================================= 8

// function power(a, b) {
//   return a * b;
// }
// console.log(power(3, 4));

//========================================= 9

// function tosekund(a) {
//   return a * 3600;
// }
// console.log(tosekund(2));

//========================================= 10

// function uchinchitomon(a, b) {
//   return a + b - 1;
// }
// console.log(uchinchitomon(12, 3));

//========================================= 11

// function qoldiq(a, b) {
//   let a1 = Math.max(a, b);
//   let b1 = Math.min(a, b);
//   return a1 % b1;
// }
// console.log(qoldiq(12, 15));

//========================================= 12

// function tortburchakyuzi(a, b) {
//   return a * b;
// }
// console.log(tortburchakyuzi(12, 4));

//========================================= 13

// function stringqoshish(a) {
//   return "something ".concat(a);
// }
// console.log(stringqoshish("salom"));

//========================================= 14

// function kvadrat(a) {
//   return a * a;
// }
// console.log(kvadrat(9));

//========================================= 15

// function noldan(a) {
//   return Boolean(a <= 0);
// }
// console.log(noldan(12));

//========================================= 16

// function ichkiburchaklar(a) {
//   return (a - 2) * 180;
// }
// console.log(ichkiburchaklar(3));

//========================================= 17

// function ochkolar(a, b) {
//   return a * 2 + b * 3;
// }
// console.log(ochkolar(2, 4));

//========================================= 18

// function namestring(a) {
//   return a + "edabit";
// }
// console.log(namestring("salom"));

//========================================= 19

// function ikkitason(a, b) {
//   return Boolean(a + b < 100);
// }
// console.log(ikkitason(12, 34));

//========================================= 20

// function tartib(a) {
//   let b = "";
//   for (let i = 1; i <= a; i++) {
//     b = b + " " + i;
//   }
//   return b;
// }
// console.log(tartib(3));
