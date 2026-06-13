document.addEventListener('DOMContentLoaded', () => {
    let exp = "";          
    let io = "0";          
    let isSolved = false;  
    const operators = ["/", "*", "+", "-"];
    
    
    const display = document.getElementById('display');
    const clearBtn = document.getElementById('clear');
    const equalsBtn = document.getElementById('equals');
    const decimalBtn = document.getElementById('decimal');
    
    const addBtn = document.getElementById('add');
    const subtractBtn = document.getElementById('subtract');
    const multiplyBtn = document.getElementById('multiply');
    const divideBtn = document.getElementById('divide');
    
    const zeroBtn = document.getElementById('zero');
    const oneBtn = document.getElementById('one');
    const twoBtn = document.getElementById('two');
    const threeBtn = document.getElementById('three');
    const fourBtn = document.getElementById('four');
    const fiveBtn = document.getElementById('five');
    const sixBtn = document.getElementById('six');
    const sevenBtn = document.getElementById('seven');
    const eightBtn = document.getElementById('eight');
    const nineBtn = document.getElementById('nine');
    
    
    
    const updateDisplay = (value) => {
        if (!value) value = "0";
        if (value.toString().length > 15) {
            value = value.toString().substring(0, 15);
        }
        display.innerText = value;
    };
    
   
    const clear = () => {
        exp = "";
        io = "0";
        isSolved = false;
        updateDisplay(io);
    };
    
    
    const operator = (o) => {
        let tempExp = exp;
        
        
        if (isSolved) {
            tempExp = io;
            isSolved = false;
        }
        
        
        if (o !== "-") {
            tempExp = tempExp.replace(/[*\/+-]+$/, "");
        }
        
        else if (o === "-" && tempExp.endsWith("-")) {
            return;
        }
        
        else if (o === "-" && /[*\/+]$/.test(tempExp)) {
            
        }
        
        exp = tempExp + o;
        io = o;
        updateDisplay(io);
    };
    
    
    const input = (i) => {
        let tempExp = exp;
        let tempIO = io;
        
        
        if (i === "0" && tempExp === "0") {
            return;
        }
        
        
        if (isSolved) {
            tempExp = "";
            tempIO = "";
            isSolved = false;
        }
        
        
        if (operators.includes(tempIO)) {
            tempIO = "";
        }
        
        
        if (tempIO === "0") {
            tempIO = "";
        }
        
        
        if (i === ".") {
            if (tempIO.includes(".")) {
                return; 
            }
            if (tempIO === "") {
                tempIO = "0";
            }
            if (tempExp === "" || /[*\/+-]$/.test(tempExp)) {
                tempExp += "0";
            }
        }
        
        exp = tempExp + i;
        tempIO += i;
        io = tempIO;
        updateDisplay(io);
    };
    
    
    const solve = () => {
        let tempExp = exp;
        
        
        tempExp = tempExp.replace(/[*\/+-]+$/, "");
        
        if (!isSolved && tempExp !== "") {
            
            const result = eval(tempExp);
            
            const answer = Math.round((result + Number.EPSILON) * 10000) / 10000;
            const answerStr = answer.toString();
            
            exp = tempExp + "=" + answerStr;
            io = answerStr;
            isSolved = true;
            updateDisplay(io);
        }
    };
    
    clearBtn.addEventListener('click', clear);
    
    equalsBtn.addEventListener('click', solve);
    
    decimalBtn.addEventListener('click', () => input("."));
    
    addBtn.addEventListener('click', () => operator("+"));
    subtractBtn.addEventListener('click', () => operator("-"));
    multiplyBtn.addEventListener('click', () => operator("*"));
    divideBtn.addEventListener('click', () => operator("/"));
    
    zeroBtn.addEventListener('click', () => input("0"));
    oneBtn.addEventListener('click', () => input("1"));
    twoBtn.addEventListener('click', () => input("2"));
    threeBtn.addEventListener('click', () => input("3"));
    fourBtn.addEventListener('click', () => input("4"));
    fiveBtn.addEventListener('click', () => input("5"));
    sixBtn.addEventListener('click', () => input("6"));
    sevenBtn.addEventListener('click', () => input("7"));
    eightBtn.addEventListener('click', () => input("8"));
    nineBtn.addEventListener('click', () => input("9"));
    
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        
        if (key >= '0' && key <= '9') input(key);
        if (key === '.') input('.');
        if (key === '+' || key === '-') operator(key);
        if (key === '*') operator('*');
        if (key === '/') operator('/');
        if (key === 'Enter' || key === '=') {
            e.preventDefault();
            solve();
        }
        if (key === 'Escape') clear();
    });
    
    console.log('✅ Calculator Ready!');
});