const amount = document.getElementById("amount");
const usd = document.getElementById("usd");
const zar = document.getElementById("zar");
const amountResult = document.getElementById("amountResult");
const text = document.getElementById("Text");
let result;

function convert(){

if(usd.checked){
    result = Number(amount.value) * 0.057;
    amountResult.textContent = `$${result}`;
}else if(zar.checked){
    result = Number(amount.value) * 17.66;
    amountResult.textContent = `R${result}`;
}else{
    amountResult.textContent = `Pick A Currency`;
};

};

function textLable(){
    if(usd.checked){
        text.textContent = "R";
    }else if(zar.checked){
        text.textContent = "$";
    };
};

