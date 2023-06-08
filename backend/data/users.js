import bcrypt from "bcryptjs";

const users = [
    {
        name: 'Admin',
        email: 'admin@gmail.com',
        password: bcrypt.hashSync('12345678', 10),
        phone: '123456789',
        isAdmin: true
    },
    {
        name: 'Hamza',
        email: 'hamza@gmail.com',
        password: bcrypt.hashSync('12345678', 10),
        phone: '123456789'
    },
    {
        name: 'Talha',
        email: 'talha@gmail.com',
        password: bcrypt.hashSync('12345678', 10),
        phone: '123456789'
    },
];

export default users;