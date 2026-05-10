// ============================================================
//        JavaScript Assignment
//        Sections 1 to 11
// ============================================================


// ============================================================
// SECTION 1: if / else Basics (Q1 - Q8)
// ============================================================

// Q1: if statement kya hoti hai?
// ANSWER: if statement ek condition check karti hai. Agar condition TRUE ho,
//         to us block ka code chalata hai.
// Syntax:
//   if (condition) {
//     // code
//   }

// Q2: else ka use kab hota hai?
// ANSWER: Jab if ki condition FALSE ho, tab else wala block execute hota hai.

// Q3: Simple example - number positive ho to print karo
function q3_positiveCheck() {
  let number = 10;
  if (number > 0) {
    console.log("Number positive hai:", number);
  } else {
    console.log("Number positive nahi hai");
  }
}
q3_positiveCheck();
// Output: Number positive hai: 10

// Q4: Even ya Odd check karo
function q4_evenOdd() {
  let number = 7;
  if (number % 2 === 0) {
    console.log(number + " Even hai");
  } else {
    console.log(number + " Odd hai");
  }
}
q4_evenOdd();
// Output: 7 Odd hai

// Q5: Output kya hoga?
// let x = 10;
// if (x > 5) { console.log("Big"); } else { console.log("Small"); }
// ANSWER: "Big" — kyunki 10 > 5 TRUE hai

// Q6: Output kya hoga?
// let x = 2;
// if (x > 5) { console.log("Yes"); } else { console.log("No"); }
// ANSWER: "No" — kyunki 2 > 5 FALSE hai

// Q7: Age check program (18+ allowed)
function q7_ageCheck() {
  let age = 20;
  if (age >= 18) {
    console.log("Allowed hai - Welcome!");
  } else {
    console.log("Not Allowed - Umar 18 se kam hai");
  }
}
q7_ageCheck();
// Output: Allowed hai - Welcome!

// Q8: Agar condition false ho to kya execute hota hai?
// ANSWER: Agar if ki condition FALSE ho, to else wala block execute hota hai.
//         Agar else nahi likha, to kuch nahi hoga.


// ============================================================
// SECTION 2: else if Ladder (Q9 - Q15)
// ============================================================

// Q9: else if kya hota hai?
// ANSWER: else if ek aur condition check karta hai jab pehli condition FALSE ho.

// Q10: Kab use karte hain?
// ANSWER: Jab multiple conditions check karni hon — jaise grade system,
//         number type, ya menu options.

// Q11: Grade system program
function q11_gradeSystem() {
  let marks = 85;
  if (marks >= 90) {
    console.log("Grade: A");
  } else if (marks >= 80) {
    console.log("Grade: B+");
  } else if (marks >= 70) {
    console.log("Grade: B");
  } else if (marks >= 60) {
    console.log("Grade: C");
  } else {
    console.log("Grade: Fail");
  }
}
q11_gradeSystem();
// Output: Grade: B+

// Q12: Output kya hoga?
// marks = 75 → 75 >= 90? NO → 75 >= 70? YES → "B"
// ANSWER: "B"

// Q13: Positive, Negative ya Zero check
function q13_numberType() {
  let number = -5;
  if (number > 0) {
    console.log("Positive number hai");
  } else if (number < 0) {
    console.log("Negative number hai");
  } else {
    console.log("Zero hai");
  }
}
q13_numberType();
// Output: Negative number hai

// Q14: Multiple else if ka benefit kya hai?
// ANSWER: Har alag condition ko alag block mein handle kar sakte hain.
//         Code readable aur organized rehta hai.

// Q15: Kya ek se zyada else block ho sakte hain?
// ANSWER: NAHi. Sirf EK else block allowed hai. Lekin multiple else if ho sakte hain.


// ============================================================
// SECTION 3: Nested Conditions (Q16 - Q22)
// ============================================================

// Q16: Nested if kya hota hai?
// ANSWER: Ek if ke andar dusra if likhna — yahi nested if hai.

// Q17: Nested condition ka example
function q17_nestedExample() {
  let score = 85;
  let hasPassed = true;
  if (hasPassed) {
    if (score >= 80) {
      console.log("Distinction ke saath pass!");
    } else {
      console.log("Simple pass");
    }
  } else {
    console.log("Fail ho gaye");
  }
}
q17_nestedExample();
// Output: Distinction ke saath pass!

// Q18: Output kya hoga?
// age=20, hasID=true
// 20 >= 18? YES → hasID TRUE? YES → "Allowed"
// ANSWER: "Allowed"

// Q19: Login system (username + password)
function q19_loginSystem() {
  let username = "admin";
  let password = "1234";
  let inputUser = "admin";
  let inputPass = "1234";
  if (inputUser === username) {
    if (inputPass === password) {
      console.log("Login Successful! Welcome Admin");
    } else {
      console.log("Wrong password!");
    }
  } else {
    console.log("Username nahi mila!");
  }
}
q19_loginSystem();
// Output: Login Successful! Welcome Admin

// Q20: Nested vs simple if mein difference?
// ANSWER: Simple if ek condition check karta hai.
//         Nested if pehli condition ke TRUE hone par doosri condition check karta hai.

// Q21: Deep nesting ka problem kya hota hai?
// ANSWER: Code samajhna mushkil ho jaata hai, bugs dhundhna hard hota hai.
//         Isko "Callback Hell" ya "Pyramid of Doom" kehte hain.

// Q22: Real-life example - nested condition
// ANSWER: Bank ATM: pehle check karo card valid hai? Agar YES, phir PIN sahi hai?
//         Agar YES, phir balance sufficient hai? — teen nested conditions.


// ============================================================
// SECTION 4: switch Statement (Q23 - Q30)
// ============================================================

// Q23: switch kya hota hai?
// ANSWER: switch ek variable ki value ko multiple cases se match karta hai
//         aur matching case ka code run karta hai.

// Q24: switch kab use karte hain?
// ANSWER: Jab EK variable ko bahut saari exact values se match karna ho.
//         Jaise: day name, menu choice, month number, etc.

// Q25: Day of week example
function q25_dayOfWeek() {
  let day = 3;
  switch (day) {
    case 1:
      console.log("Monday");
      break;
    case 2:
      console.log("Tuesday");
      break;
    case 3:
      console.log("Wednesday");
      break;
    case 4:
      console.log("Thursday");
      break;
    case 5:
      console.log("Friday");
      break;
    default:
      console.log("Weekend ya Invalid");
  }
}
q25_dayOfWeek();
// Output: Wednesday

// Q26: Output kya hoga?
// day = 2 → case 2 match → "Tue" → break
// ANSWER: "Tue"

// Q27: break ka kya role hai?
// ANSWER: break switch se bahar nikalta hai. Agar break na likho,
//         to neeche wale saare cases bhi execute ho jaate hain (fall-through).

// Q28: Agar break na ho to kya hota hai?
function q28_noBreak() {
  let x = 1;
  switch (x) {
    case 1:
      console.log("One");
      // no break!
    case 2:
      console.log("Two");
      // no break!
    case 3:
      console.log("Three");
      break;
  }
}
q28_noBreak();
// Output: One, Two, Three — sab print ho gaye (fall-through)

// Q29: default case kya hota hai?
// ANSWER: Jab koi bhi case match na ho, tab default wala code run hota hai.
//         Yeh else ki tarah kaam karta hai.

// Q30: switch vs if else difference?
// ANSWER: switch: ek variable ki exact value check karta hai — fast & clean
//         if-else: koi bhi condition (range, comparison) check kar sakta hai — flexible


// ============================================================
// SECTION 5: for Loop (Q31 - Q38)
// ============================================================

// Q31: for loop kya hota hai?
// ANSWER: for loop ek code block ko baar baar chalata hai jab tak condition TRUE ho.

// Q32: Syntax
// for (initialization; condition; update) { code }

// Q33: 1 se 10 tak print karo
function q33_oneTo10() {
  console.log("1 se 10:");
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}
q33_oneTo10();

// Q34: Even numbers (1–20)
function q34_evenNumbers() {
  console.log("Even numbers 1-20:");
  for (let i = 2; i <= 20; i += 2) {
    console.log(i);
  }
}
q34_evenNumbers();

// Q35: Output kya hoga?
// i=1 print, i=2 print, i=3 print, i=4 (4<=3 FALSE) stop
// ANSWER: 1, 2, 3

// Q36: Reverse loop (10 se 1)
function q36_reverseLoop() {
  console.log("Reverse 10 to 1:");
  for (let i = 10; i >= 1; i--) {
    console.log(i);
  }
}
q36_reverseLoop();

// Q37: Infinite loop kya hota hai?
// ANSWER: Jab loop ki condition kabhi FALSE na ho — loop hamesha chalta rahe.
// Example (MAT RUN KARO): for (let i = 0; i >= 0; i++) {} — ye kabhi nahi rukega!

// Q38: Array print karne wala loop
function q38_arrayLoop() {
  let fruits = ["Apple", "Banana", "Mango", "Orange"];
  for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
  }
}
q38_arrayLoop();


// ============================================================
// SECTION 6: while Loop (Q39 - Q44)
// ============================================================

// Q39: while loop kya hota hai?
// ANSWER: while loop tab tak chalata hai jab tak condition TRUE ho.
//         Pehle condition check hoti hai, phir code.

// Q40: for aur while mein difference?
// ANSWER: for loop: jab pata ho kitni baar chalana hai (e.g., 1 se 10)
//         while loop: jab pata na ho kitni baar chalega (e.g., user input wait)

// Q41: 1 se 5 print karo using while
function q41_whileLoop() {
  let i = 1;
  while (i <= 5) {
    console.log(i);
    i++;
  }
}
q41_whileLoop();

// Q42: Output kya hoga?
// i=1 print, i++ → i=2 print → i=3 print → i=4 (4<=3 FALSE) stop
// ANSWER: 1, 2, 3

// Q43: Infinite while loop ka example
// (MAT RUN KARO!)
// let i = 1;
// while (true) {
//   console.log(i);
//   i++;
// }
// "while(true)" kabhi false nahi hoga — infinite loop

// Q44: Kab while use karte hain?
// ANSWER: Jab loop ki end pata na ho — jaise user se input lo jab tak "exit" na likhe


// ============================================================
// SECTION 7: do...while Loop (Q45 - Q48)
// ============================================================

// Q45: do while kya hota hai?
// ANSWER: do...while loop PEHLE code chalata hai, PHIR condition check karta hai.
//         Matlab code kam se kam EK baar zaroor chalta hai.

// Q46: while aur do while mein difference?
// ANSWER: while: condition pehle → code baad mein (0 baar bhi chal sakta hai)
//         do-while: code pehle → condition baad mein (kam se kam 1 baar chalta hai)

// Q47: Output kya hoga?
// i=5, do: print 5, i++ → i=6
// check: 6 < 5? FALSE → loop band
// ANSWER: 5  (sirf ek baar print hoga)

// Q48: Example jahan do while useful ho
function q48_doWhileExample() {
  let userInput;
  let attempts = 0;
  do {
    attempts++;
    userInput = "correct"; // Simulate user input
    console.log("Attempt number:", attempts);
  } while (userInput !== "correct");
  console.log("Sahi input mila!");
}
q48_doWhileExample();
// Real life: Password entry — pehle input lo, phir check karo


// ============================================================
// SECTION 8: break & continue (Q49 - Q54)
// ============================================================

// Q49: break kya karta hai?
// ANSWER: break loop ko TURANT band kar deta hai. Baki iterations nahi chalte.

// Q50: continue kya karta hai?
// ANSWER: continue current iteration skip karta hai aur agli iteration par jump karta hai.

// Q51: Output kya hoga? (break example)
// i=1 print, i=2 print, i=3 → break! Loop band
// ANSWER: 1, 2

// Q52: Output kya hoga? (continue example)
// i=1 print, i=2 print, i=3 → continue (skip), i=4 print, i=5 print
// ANSWER: 1, 2, 4, 5

// Q53: break vs continue difference?
// ANSWER: break   → poora loop band kar deta hai
//         continue → sirf us ek step ko skip karta hai, loop chalta rehta hai

// Q54: Real examples
function q54_realExamples() {
  // break example: pehla even number dhundho
  console.log("Pehla even number 1-10:");
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
      console.log("Mila:", i);
      break;
    }
  }

  // continue example: sirf odd numbers print karo
  console.log("Odd numbers 1-10:");
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
  }
}
q54_realExamples();


// ============================================================
// SECTION 9: Functions Basics (Q55 - Q60)
// ============================================================

// Q55: Function kya hota hai?
// ANSWER: Function ek reusable code block hai jisko baar baar call kar sakte hain.
//         Ek kaam karta hai, aur baar baar use ho sakta hai.

// Q56: Function kyun use karte hain?
// ANSWER: Code repeat na karna pade. Ek jagah likhein, baar baar use karein.
//         Code organized aur readable rehta hai.

// Q57: Simple function jo "Hello" print kare
function q57_sayHello() {
  console.log("Hello World!");
}
q57_sayHello();

// Q58: Function ka syntax
// function functionName() {
//   // code
// }

// Q59: Function call kya hota hai?
// ANSWER: Function ka naam likhna + () lagana — isi ko function call kehte hain.
//         Jaise: q57_sayHello(); — ye function call hai.

// Q60: Output kya hoga?
// function test() { console.log("Hi"); }
// test();
// ANSWER: "Hi"


// ============================================================
// SECTION 10: Parameters & Return (Q61 - Q68)
// ============================================================

// Q61: Parameter kya hota hai?
// ANSWER: Parameter function definition mein likha hua variable hota hai.
//         Jaise: function add(a, b) — a aur b parameters hain.

// Q62: Argument kya hota hai?
// ANSWER: Function call karte waqt jo actual values dete hain — woh arguments hain.
//         Jaise: add(2, 3) — 2 aur 3 arguments hain.

// Q63: 2 numbers add karne wala function
function q63_addNumbers(a, b) {
  let result = a + b;
  console.log("Sum:", result);
}
q63_addNumbers(5, 10);
// Output: Sum: 15

// Q64: return kya hota hai?
// ANSWER: return function se value wapas bhejta hai.
//         Jahan function call hua, wahan ye value milti hai.

// Q65: Output kya hoga?
// add(2, 3) → a=2, b=3 → return 5
// console.log(5)
// ANSWER: 5

// Q66: Agar return na ho to kya hota hai?
function q66_noReturn(a, b) {
  let sum = a + b;
  // return nahi likha
}
let result66 = q66_noReturn(2, 3);
console.log("Return ke bina:", result66);
// ANSWER: undefined — function kuch return nahi karta

// Q67: Square return karne wala function
function q67_square(number) {
  return number * number;
}
let ans = q67_square(5);
console.log("5 ka square:", ans);
// Output: 5 ka square: 25

// Q68: return ke baad code chalega?
function q68_afterReturn() {
  return 10;
  console.log("Ye nahi chalega!"); // dead code
}
console.log(q68_afterReturn());
// ANSWER: return ke BAAD ka code NAHI chalta. Woh dead code hai.


// ============================================================
// SECTION 11: Default Parameters (Q69 - Q75)
// ============================================================

// Q69: Default parameter kya hota hai?
// ANSWER: Jab function call karte waqt argument na diya jaye,
//         tab default value use hoti hai.

// Q70: Syntax
// function name(param = "defaultValue") { }

// Q71: Output kya hoga?
// greet() — name argument nahi diya → name = "Guest"
// ANSWER: "Guest"

// Q72: Output kya hoga?
// greet("Ali") — name = "Ali"
// ANSWER: "Ali"

// Q73: Default params ka benefit kya hai?
// ANSWER: Function crash nahi hota agar argument bhool jaao.
//         Code zyada safe aur user-friendly banta hai.

// Q74: Function jisme default value ho
function q74_greetUser(name = "Student", subject = "JavaScript") {
  console.log("Hello " + name + "! Aap " + subject + " seekh rahe hain.");
}
q74_greetUser();
// Output: Hello Student! Aap JavaScript seekh rahe hain.

q74_greetUser("Ahmed", "Python");
// Output: Hello Ahmed! Aap Python seekh rahe hain.

// Q75: Kya multiple default params ho sakte hain?
// ANSWER: HAAN! Ek se zyada default parameters allowed hain.
function q75_multipleDefaults(city = "Lahore", country = "Pakistan", lang = "Urdu") {
  console.log("City:", city, "| Country:", country, "| Language:", lang);
}
q75_multipleDefaults();
// Output: City: Lahore | Country: Pakistan | Language: Urdu

q75_multipleDefaults("London", "UK", "English");
// Output: City: London | Country: UK | Language: English


// ============================================================
//   Assignment Complete! Open index.html in browser ya
//   Run: node assignment.js in VS Code terminal
// ============================================================