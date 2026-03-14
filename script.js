let amount = document.getElementById("amount")
let months = document.getElementById("months")
let payment = document.getElementById("payment")

function calculate(){

let loan = amount.value
let term = months.value

let interest = 0.1

let total = loan * (1 + interest)

let monthly = total / term

payment.innerHTML="$"+monthly.toFixed(2)

}

amount.oninput=calculate
months.oninput=calculate

function apply(){

window.location="apply.html"

}