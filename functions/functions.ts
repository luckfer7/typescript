//outro problema com any pode ser em funções.

function addTwo(num) {
    return num + 2;
}

addTwo(5);

//aqui o problema é que a função addTwo pode receber qualquer tipo de dado, o que pode levar a erros se não for usado com cuidado.
//o ideal seria colocar o tipo de dado que a função irá receber, para evitar erros futuros, assim como na funão abaixo.

function addFive(num: number) {
    return num + 5;
}

addFive(10);

//aqui a função addFive só pode receber números, o que evita erros futuros.


function toUpperCase(word: string) {
   return word.toUpperCase();
}

toUpperCase("lucas");

export {};