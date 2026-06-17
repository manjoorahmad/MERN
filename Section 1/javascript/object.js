const smartphoneList = [
   {
     brand : 'Apple',
     model : 'Iphone 7',
     price : 130000,
     colors : ['blue', 'black', 'orange']
   },
   {
     brand : 'Oppo',
     model : 'Reno 6',
     price : 76000,
     colors : ['green', 'red']
   },
   {
     brand : 'Vivo',
     model : 'v9',
     price : 35000,
     colors : ['black', 'blue']
   },
   {
     brand : 'Sumsang',
     model : 'Galaxy 24',
     price : 145000,
     colors : ['white', 'blue']
   },
   {
     brand : 'Motorola',
     model : 'g45',
     price : 23000,
     colors : ['blue', 'green']
   },
   {
     brand : 'Sumsang',
     model : 'Galaxy 25',
     price : 155000,
     colors : ['white', 'blue']
   }
];

// make an array of only brands

console.log( smartphoneList.length )
console.log( smartphoneList[1].colors[0])
const brand = smartphoneList.map((smartphone) => { return smartphone.brand;
}); 

console.log(brand);

// filter phone with price>50000

const budgetphone = smartphoneList.filter(phone => phone.price < 50000);
console.log(budgetphone); 

// filter only sumsang phone

const Sumsangphone = smartphoneList.filter(phone => phone.brand=='Sumsang');
console.log(Sumsangphone);

//check for substring

const keyword = 'sam';

const matches = smartphoneList.filter(phone => {
    return phone.brand.toLowerCase().includes(keyword.toLowerCase())
});

console.log(matches);

//filter all phone with black color

const blackphones = smartphoneList.filter(phone => {
    return phone.colors.includes( 'black' );
});

console.log(blackphones);  
   