function fazerCalc(){
    let numero1 = Number(document.getElementById('numeros').value);
    let numero2 = Number(document.getElementById('numeros2').value);
    let operadores = document.getElementById('operadores').value;
    let resultado;

    if (operadores === "+"){
        resultado = numero1 + numero2;
    }
    else if (operadores === "-"){
        resultado = numero1 - numero2;
    }
    else if ( operadores === "*"){
        resultado = numero1 * numero2;
    }
    else if (operadores === "/"){
        if(numero2 === 0){
            resultado = "Nao divide por zero, burro";
        }
        else{     
            resultado = numero1 / numero2;
        }
    }

    document.getElementById('resultado').innerText = "resultado " + resultado;
}