// function createUser({name: string, isPaid: boolean}) {}

// let newUser = { name: "Lucas", isPaid: true}

// createUser(newUser);

///tmabém podemos criar tipos

type User = {
    readonly _id: string; //readnly significa que o valor não pode ser alterado depois de atribuído
    name: string;
    age: number;
    email: string;
    isPaid: boolean;
    creditCardNumber?: number; //interrogação significa que a propriedade é opcional
}

function createUser(user: User): User {
    return {name: "Lucas", age: 27, email:"lucas@example.com", isPaid: true}
}

createUser({name: "Lucas", age: 27, email:"lucas@example.com", isPaid: true});

export {};