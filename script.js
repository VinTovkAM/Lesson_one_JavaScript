let form = document.getElementById('myForm');
let result = document.querySelector('.result');

function addition() {
    let value_one = Number(form.value_one.value);
    let value_two = Number(form.value_two.value);
    result.innerHTML = value_one + value_two;
}

function subtraction() {
    let value_one = Number(form.value_one.value);
    let value_two = Number(form.value_two.value);
    result.innerHTML = value_one - value_two;
}

function multiplication() {
    let value_one = Number(form.value_one.value);
    let value_two = Number(form.value_two.value);
    result.innerHTML = value_one * value_two;
}

function division() {
    let value_one = Number(form.value_one.value);
    let value_two = Number(form.value_two.value);
    result.innerHTML = value_one / value_two;
}