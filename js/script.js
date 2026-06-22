//function = função ou procdure do pascal
//{ = ao begin
//} = ao End
//let= var
function calcular(){
     let resultado = document.getElementById('resultado');
    let num1 = document.getElementById('edtnum1').value;
    let num2 = document.getElementById('edtnum2').value;
    let soma = Number(num1)+Number(num2);
    console.log('Soma '+soma);   
    resultado.innerHTML='<span>Soma '+soma+'</span>'   
    let sub =  Number(num1)- Number(num2);
    console.log('Subtração '+sub);
     resultado.innerHTML+='<span>Subtração '+sub+'</span>'
    let div =  Number(num1)/ Number(num2);
    console.log('Divisão '+div);
     resultado.innerHTML+='<span>Divisão '+div+'</span>'
    let mult = Number(num1)* Number(num2);
    console.log('Multiplicação '+mult);
     resultado.innerHTML+='<span>Multiplicação '+mult+'</span>'
}

function exibirTabuada(){
    let i = 0;
    let tabuada = document.getElementById('tabuada');
    let entrada = document.getElementById('entrada').value;
    tabuada.innerHTML=' '
    while(i <= 10){
        
        tabuada.innerHTML +='<h3>'+entrada+' x ' +i+ ' = '+(entrada*i)+'</h3>';
        i++;
    }
}
function verificar(){
    let exibirmaior = document.getElementById('exibirmaior');
    let n1 = document.getElementById('edtn1');
    let n2 = document.getElementById('edtn2');
    exibirmaior.innerHTML='';
    if (n1 < n2) {
        exibirmaior.innerHTML+='<h1> o numero '+ n1 + ' é maior que ' + n2 +'</h1>'
    } else {
        exibirmaior.innerHTML+='<h1> o numero '+ n2 + ' é maior que ' + n1 +'</h1>'
    }
    
}