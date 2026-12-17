// Para resolver este Reto, elegí improvisar
// usando una lógica que puse en papel primero.
var n1 = "";
var optype = null;
var n2 = "";
var current = 1;

// label
const label = document.getElementById("result");
// números
const b1 = document.getElementById("b1");
const b2 = document.getElementById("b2");
const b3 = document.getElementById("b3");
const b4 = document.getElementById("b4");
const b5 = document.getElementById("b5");
const b6 = document.getElementById("b6");
const b7 = document.getElementById("b7");
const b8 = document.getElementById("b8");
const b9 = document.getElementById("b9");
const b0 = document.getElementById("b0");
// operaciones
const bplus = document.getElementById("bplus");
const bmin = document.getElementById("bmin");
const bmul = document.getElementById("bmul");
const bdiv = document.getElementById("bdiv");
// limpiar / operar
const bc = document.getElementById("bc");
const beq = document.getElementById("beq");

// magia, esperemos :v
function operacion(oper) {
    if (n1 == "" && (n2 == "" && oper == null)) {
        return "";
    }
    let num1 = Number(n1);
    let num2 = Number(n2);

    if (oper == "+") {
        return num1 + num2;
    }
    else if (oper == "-") {
        return num1 - num2;
    }
    if (oper == "*") {
        return num1 * num2;
    }
    if (oper == "/") {
        return num1 / num2;
    }
}

function agregaOp(op) {
    if (current == 1) {
        optype = op;
        current = 2;
    }
    else {
        n1 = operacion(optype);
        optype = op;
        n2 = "";
    }
}

function agregaNum(num) {
    if (current == 1) {
        n1 = n1 + num;
    }
    else {
        n2 = n2 + num;
    }
}

function proyectaNum() {
    if (current == 1) {
        label.innerText = n1;
    }
    else {
        label.innerText = n2;
    }
}

// operaciones
b1.addEventListener("click", function() {
    agregaNum("1");
    proyectaNum();
});
b2.addEventListener("click", function() {
    agregaNum("2");
    proyectaNum();
});
b3.addEventListener("click", function() {
    agregaNum("3");
    proyectaNum();
});
b4.addEventListener("click", function() {
    agregaNum("4");
    proyectaNum();
});
b5.addEventListener("click", function() {
    agregaNum("5");
    proyectaNum();
});
b6.addEventListener("click", function() {
    agregaNum("6");
    proyectaNum();
});
b7.addEventListener("click", function() {
    agregaNum("7");
    proyectaNum();
});
b8.addEventListener("click", function() {
    agregaNum("8");
    proyectaNum();
});
b9.addEventListener("click", function() {
    agregaNum("9");
    proyectaNum();
});
b0.addEventListener("click", function() {
    agregaNum("0");
    proyectaNum();
});

bplus.addEventListener("click", function() {
    agregaOp("+");
    label.innerText = "+";
});
bmin.addEventListener("click", function() {
    agregaOp("-");
    label.innerText = "-";
});
bmul.addEventListener("click", function() {
    agregaOp("*");
    label.innerText = "*";
});
bdiv.addEventListener("click", function() {
    agregaOp("/");
    label.innerText = "/";
});
bc.addEventListener("click", function() {
    current = 1;
    n1 = "";
    optype = null;
    n2 = "";
    label.innerText = "";
});
beq.addEventListener("click", function() {
    label.innerText = operacion(optype);
    n1 = "";
    n2 = "";
    optype = null;
    current = 1;
});
