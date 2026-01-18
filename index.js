// 1-masala
// const p1 = new Promise((resolve) => {
//     setTimeout(() => resolve("1-promise bajarildi"),4000);
// });

// const p2 = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve("2-Promise bajarildi")
//     }, 3000);
// })

// const p3 = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve("3-Promise bajarildi")
//     }, 1000);
// })

// Promise.race([p1, p2, p3]).then((result) => console.log(result))



// 2-masala
// class Animal {
//   constructor() {
//     if (new.target === Animal) {
//       throw new Error("Animal — abstract class, undan object yaratib bo‘lmaydi");
//     }
//   }

//   makeSound() {
//     throw new Error("makeSound() metodini override qilish shart");
//   }
// }


// class Dog extends Animal {
//   makeSound() {
//     return "Woof";
//   }
// }

// class Cat extends Animal {
//   makeSound() {
//     return "Meow";
//   }
// }

// class Cow extends Animal {
//   makeSound() {
//     return "Moo";
//   }
// }


// const dog = new Dog();
// const cat = new Cat();
// const cow = new Cow();


// console.log(dog.makeSound());
// console.log(cat.makeSound());
// console.log(cow.makeSound());


// 3-masala
// class MathUtils {

//   static add(a, b) {
//     return a + b;
//   }


//   static isEven(number) {
//     return number % 2 === 0;
//   }


//   static random(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
//   }
// }


// console.log(MathUtils.add(3, 5));       
// console.log(MathUtils.isEven(10));       
// console.log(MathUtils.random(1, 100));   



// 4-masala
class BankAccount {
    #balance; 

    constructor(initialBalance) {
        this.#balance = initialBalance;
    }


    getBalance() {
        return this.#balance;
    }


    deposit(amount) {
        this.#balance += amount;
    }


    withdraw(amount) {
        if (amount <= this.#balance) {
            this.#balance -= amount;
        } else {
            console.log("Yetarli mablag' yo'q");
        }
    }
}


const account = new BankAccount(1000);
console.log(account.getBalance()); 

account.deposit(500);
console.log(account.getBalance()); 

account.withdraw(200);
console.log(account.getBalance()); 


