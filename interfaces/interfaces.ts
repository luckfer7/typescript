interface User {
    readonly dbid: number,
    email: string,
    userId: number,
    googleId?: string,
}

const lucasUser: User = { db1d: 1, email: "lucas@lucas.com", userId: 12345}