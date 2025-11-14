
let display = document.getElementById('display');
function appendValue(val) {
    if (display.innerText === "0") display.innerText = val;
    else display.innerText += val;
}

function clearDisplay() {
    display.innerText = "0";
}

function calculate() {
    try {
        // Replace x with * for multiplication
        let expression = display.innerText.replace(/x/g, '*');
        display.innerText = eval(expression);
    } catch (e) {
        display.innerText = "Error";
    }
}
