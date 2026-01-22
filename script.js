const display =document.getElementById("display");
const buttons =document.querySelectorAll(".btn[data-value]");
const equalsBtn = document.getElementById("equals");
const backspaceBtn = document.getElementById("backspace");
const clearBtn =document.getElementById("clear");

let currentInput ="";

//Handle button clicks
buttons.forEach(button=> {
    button.addEventListener("click", () =>{
        const value =button.dataset.value;

        //convert ^ to javascript exponent **
        if (value === "^") {
            currentInput += "**"
            display.value += "^"
        } else {
            currentInput +=value;
            display.value +=value;
        }
    });
});

//Evaluate expression
equalsBtn.addEventListener("click", ()=>{
    try{
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
    } catch {
        display.value = "Error";
        currentInput ="";
    }
});

//Backspace (←)
backspaceBtn.addEventListener("click", () =>{
    if (display.value.endsWith("^")) {
        currentInput =currentInput.slice(0, -2); //remove **
        display.value =display.value.slice(0, -1);
    } else {
        currentInput =currentInput.slice(0, -1);
        display.value=display.value.slice(0, -1);
    }
});

//Clear (C)
clearBtn.addEventListener("click", () => {
    currentInput = "";
    display.value= "";
});