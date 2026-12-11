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

