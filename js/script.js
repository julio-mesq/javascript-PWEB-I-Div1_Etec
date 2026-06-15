//function = função ou procdure do pascal
//{ = ao begin
//} = ao End
//let= var
function calcular(){
    let num1 = document.getElementById('edtnum1').value;
    let num2 = document.getElementById('edtnum2').value;
    //console.log (num1);
    //console.log (num2);
    let soma = num1+num2;
    console.log('soma '+soma);
    let sub = num1-num2;
    console.log('subtração ' +sub);
    let div = num1/num2;
    console.log('divisao ' +div);
    let mult = num1*num2;
    console.log('multiplicação '+mult);
}