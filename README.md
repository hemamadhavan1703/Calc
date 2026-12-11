# Ex.06 Design of a Standard Calculator
## Date:11/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html
<html>
<head>
    <title>calculator</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

<div class="calculator">

    <h1>CALCULATOR</h1>

    <div id="display">0</div>

    <br>

    <button onclick="appendNumber('7')">7</button>
    <button onclick="appendNumber('8')">8</button>
    <button onclick="appendNumber('9')">9</button>
    <button onclick="appendOperator('/')">/</button>

    <br>

    <button onclick="appendNumber('4')">4</button>
    <button onclick="appendNumber('5')">5</button>
    <button onclick="appendNumber('6')">6</button>
    <button onclick="appendOperator('*')">*</button>

    <br>

    <button onclick="appendNumber('1')">1</button>
    <button onclick="appendNumber('2')">2</button>
    <button onclick="appendNumber('3')">3</button>
    <button onclick="appendOperator('-')">-</button>

    <br>

    <button onclick="clearDisplay()">C</button>
    <button onclick="appendNumber('0')">0</button>
    <button onclick="appendNumber('.')">.</button>
    <button onclick="appendOperator('+')">+</button>

    <br>

    <button onclick="calculate()">=</button>

</div>

<script src="index.js"></script>

</body>
</html>
```
```
index.js
let display = document.getElementById("display");

function appendNumber(number) {
    if (display.innerHTML === "0" ||
        display.innerHTML === "Error") {
        display.innerHTML = number;
    }
    else {
        display.innerHTML += number;
    }
}

function appendOperator(operator) {
    display.innerHTML += operator;
}

function clearDisplay() {
    display.innerHTML = "0";
}

function calculate() {
    try {
        display.innerHTML = eval(display.innerHTML);
    }
    catch {
        display.innerHTML = "Error";
    }
}

```
```
style.css
body {
    background-color:pink;
    text-align: center;
    font-family: Arial;
}

.calculator {
    background-color:deeppink;
    width: 280px;
    padding: 20px;
    border-radius: 12px;
    margin: 50px auto;
}

#display {
    background-color:pink;
    color:darkmagenta;
    padding: 15px;
    margin-bottom: 15px;
    text-align: right;
    border-radius: 5px;
}

button {
    width: 55px;
    height: 45px;
    margin: 5px;
    border: none;
    border-radius: 6px;
    background-color:palevioletred;
    font-size: 18px;
}

button:hover {
    background-color:purple;
}
```
## OUTPUT:
![alt text](<Screenshot (52).png>)
![alt text](<Screenshot (53).png>)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
