let myName: string = "Lucas";
console.log(myName);

//working with numbers.

let myAge: number = 27;

//it's also possible to not use type annotation. Typescrpt can infer what it is.

let myAge2 = 27;

myAge;


//let hero;
let hero: string;
function getHero() {
    return "Batman";
}

hero = getHero();

//esse não seria o cenário ideal, o ideal seria colocar o tipo de dado que a variável irá receber, para evitar erros futuros.
//Utilizar any é como dizer que a variável pode receber qualquer tipo de dado, o que pode levar a erros se não for usado com cuidado.
//Por isso o any não é recomendado.
//o que devemos fazer é colocar o tipo de dado que a variável irá receber, para evitar erros futuros.

export {};