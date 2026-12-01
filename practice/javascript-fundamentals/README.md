# JavaScript Fundamentals — Week 2

## Exercise 01 — Variables

Creating variables and displaying their values.

### Code
```javascript
const name = "Daniel";
const age = 20;
const city = "Addis Ababa";

console.log(name);
console.log(age);
console.log(city);
```

I practiced creating variables with `const` and displaying their values.

---

## Exercise 02 — Basic Math

Using basic arithmetic operators.

### Code
```javascript
const a = 10;
const b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
```

I practiced addition, subtraction, multiplication, and division in JavaScript.

---

## Exercise 03 — If / Else

Using conditions.

### Code
```javascript
const age = 20;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

I practiced using `if` and `else` to make decisions.


## Exercise 04 — Function

Creating and calling a function.

### Code
```javascript
function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet("Daniel"));
```

I practiced creating a function with a parameter and returning a value.

---

## Exercise 05 — Array

Creating and accessing an array.

### Code
```javascript
const languages = ["JavaScript", "Java", "Python", "HTML", "CSS"];

console.log(languages[0]);
console.log(languages[1]);
console.log(languages[2]);
console.log(languages[3]);
console.log(languages[4]);
```

I practiced storing multiple values in an array and accessing them by index.

---

## Exercise 06 — Array Map

Using the `map()` method.

### Code
```javascript
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(number => number * 2);

console.log(doubled);
```

I practiced using `map()` to create a new array from existing values.

---

## Exercise 07 — Object

Creating and accessing an object.

### Code
```javascript
const student = {
    name: "Daniel",
    age: 20,
    course: "Computer Science"
};

console.log(student.name);
console.log(student.age);
console.log(student.course);
```

I practiced storing related information inside an object and accessing its properties.

---

## Exercise 08 — Loop

Using a `for` loop.

### Code
```javascript
for (let number = 1; number <= 10; number++) {
    console.log(number);
}
```

I practiced repeating code using a `for` loop.

---

## Exercise 09 — DOM and Event

Selecting an HTML element and responding to a button click.

### HTML
```html
<p id="message">Original message</p>
<button id="button">Click me</button>
```

### JavaScript
```javascript
const button = document.querySelector("#button");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
    message.textContent = "Button clicked!";
});
```

I practiced selecting elements from the DOM and using an event listener to change content.

---

## Exercise 10 — LocalStorage

Saving and retrieving data with `localStorage`.

### Code
```javascript
localStorage.setItem("name", "Daniel");

const name = localStorage.getItem("name");

console.log(name);
```

I practiced storing data in the browser and retrieving it later.

