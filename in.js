const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");

let expression = "";
let lastAnswer = 0;

function updateDisplay() {
    expressionDisplay.textContent = expression;
}

function getLabel(button) {
    return [...button.childNodes]
        .filter(node => node.nodeType === Node.TEXT_NODE)
        .map(node => node.textContent.trim())
        .filter(Boolean)
        .join("");
}

// Factorial function
function factorial(n) {
    if (!Number.isInteger(n) || n < 0 || n > 170) {
        throw new Error("Invalid factorial");
    }

    let answer = 1;

    for (let i = 1; i <= n; i++) {
        answer *= i;
    }

    return answer;
}

// Button click handling
document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        const value = getLabel(button);

        if (!value) return;

        // Clear All
        if (value === "AC") {
            expression = "";
            resultDisplay.textContent = "0";
            updateDisplay();
            return;
        }

        // Delete
        if (value === "DEL") {
            expression = expression.slice(0, -1);
            updateDisplay();
            return;
        }

        // Calculate
        if (value === "=") {
            calculate();
            return;
        }

        // Scientific Functions
        const functions = {
            "sin": "sin(",
            "cos": "cos(",
            "tan": "tan(",
            "log": "log(",
            "ln": "ln(",
            "√": "sqrt(",
            "x²": "**2",
            "xʸ": "**",
            "n!": "!",
            "Pol(": "Pol(",
            "Rec(": "Rec("
        };

        if (functions[value]) {
            expression += functions[value];
        }

        // Constants
        else if (value === "π") {
            expression += "pi";
        }

        else if (value === "e") {
            expression += "e";
        }

        else if (value === "Ans") {
            expression += String(lastAnswer);
        }

        // Operators
        else if (value === "×") {
            expression += "*";
        }

        else if (value === "÷") {
            expression += "/";
        }

        else if (value === "−") {
            expression += "-";
        }

        // Other buttons
        else if (
            /^[0-9.]$/.test(value) ||
            ["+", "(", ")", "%"].includes(value)
        ) {
            expression += value;
        }

        else if (value === "×10ˣ") {
            expression += "*10**";
        }

        updateDisplay();
    });

});

// Calculation function
function calculate() {

    try {

        let exp = expression;

        // Trigonometry in Degree mode
        // Trigonometry in Degree mode
exp = exp.replace(/sin\(([^)]+)\)/g, "Math.sin(($1) * Math.PI / 180)");
exp = exp.replace(/cos\(([^)]+)\)/g, "Math.cos(($1) * Math.PI / 180)");
exp = exp.replace(/tan\(([^)]+)\)/g, "Math.tan(($1) * Math.PI / 180)");

        // Other mathematical functions
        exp = exp.replace(/sqrt\(/g, "Math.sqrt(");
        exp = exp.replace(/log\(/g, "Math.log10(");
        exp = exp.replace(/ln\(/g, "Math.log(");

        // Constants
        exp = exp.replace(/pi/g, "Math.PI");
        exp = exp.replace(/\be\b/g, "Math.E");

        // Factorial
        exp = exp.replace(
            /(\d+(?:\.\d+)?)!/g,
            "factorial($1)"
        );

        // Percentage
        exp = exp.replace(
            /(\d+(?:\.\d+)?)%/g,
            "($1/100)"
        );

        // Safety check
        if (!/^[0-9+\-*/().,\sA-Za-z]*$/.test(exp)) {
            throw new Error("Invalid Expression");
        }

        const answer = Function(
            "factorial",
            `"use strict"; return (${exp})`
        )(factorial);

        if (!Number.isFinite(answer)) {
            throw new Error("Math Error");
        }

        lastAnswer = answer;

        resultDisplay.textContent =
            Number(answer.toPrecision(10)).toString();

    }

    catch (error) {

        resultDisplay.textContent = "Math ERROR";

    }
}