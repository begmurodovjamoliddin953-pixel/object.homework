function cardObj() {

    let rand = randomNumbers(1, 2)

    const priceList = {
        1: {
            'Lavash': {
                info: 'big cheese',
                price: 35000
            },
            'Hot-dog': {
                info: 'mini',
                price: 25000
            },
            'Cola': {
                info: '1.5 L',
                price: 10000
            },
        },
        2: {
            'Sushi': {
                info: 'max-roll',
                price: 35000
            },
            'Soya': {
                info: '200ml',
                price: 5000
            },
        }
    }
    return priceList[rand]
}

let ofshiy = cardObj()

function randomNumbers(min, max) {

    return Math.floor(Math.random() * (max - min + 1) + min);

}
let total = 0
let delivery = 9000

console.log(ofshiy);

for (const key in ofshiy) {

    console.log(`${key} ${ofshiy[key].info} ${ofshiy[key].price}`);
    total += ofshiy[key].price


}
let overall = total + delivery

console.log(`Mahsulotlar narxi: ${total} so'm, 
dastavka ${delivery} so'm, 
Umumiy summa ${overall} so'm.`);


