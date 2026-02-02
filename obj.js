






let user = {

}
for (let i = 1; i < 6; i++) {
    let name = prompt('Ismingizni kiriting')
    let age = +prompt('Yoshingizni kiriting')

    let obj = {
        name: name,
        age: age
    }

    console.log(`Foydalanuvchi ${i}`);
    console.log(`Sizning ismingiz ${name}`);
    console.log(`Sizning yoshingiz ${age}`);

    user[`obj${i}`] = obj;
}

console.log(user);

