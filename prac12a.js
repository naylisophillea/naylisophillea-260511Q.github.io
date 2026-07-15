const aField = document.querySelector("#aField");
const bField = document.querySelector("#bField");
const sumBox = document.querySelector("#sum-box");
const sumButton = document.querySelector("#sum");
sumButton.addEventListener("click", doSum);
function doSum() {
	//.value is property to get data from input element
	//parseInt to convert into number
	let a = parseInt(aField.value);
	let b = parseInt(bField.value);
	let sum = a+b;
	sumBox.innerHTML = "Sum of "+a+" and "+b+" is " + sum +".";
}

const minusBox = document.querySelector("#sum-box");
const minusButton = document.querySelector("#minus");
minusButton.addEventListener("click", doMinus);
function doMinus(){
	let a = parseInt(aField.value);
	let b = parseInt(bField.value);
	let minus = a-b;
	sumBox.innerHTML = "Difference of "+a+" and "+b+" is " + minus +".";
}

const multiplyBox = document.querySelector("#sum-box");
const multiplyButton = document.querySelector("#multiply");
multiplyButton.addEventListener("click", doMultiply);
function doMultiply(){
	let a = parseInt(aField.value);
	let b = parseInt(bField.value);
	let multiply = a*b;
	sumBox.innerHTML = "Multiplication of "+a+" and "+b+" is " + multiply +".";
}

const divideBox = document.querySelector("#sum-box");
const divideButton = document.querySelector("#divide");
divideButton.addEventListener("click", doDivide);
function doDivide(){
	let a = parseInt(aField.value);
	let b = parseInt(bField.value);
	let divide = a/b;
	sumBox.innerHTML = "Divide of "+a+" and "+b+" is " + divide +".";
}

