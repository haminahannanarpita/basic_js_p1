let price = 100;
let quantity = 2;

// console.log(
//     `Total price: ${price * quantity} taka \n pay the price to get it as your own`
// )

const mango = 50;
const onePice = 10;
// console.log(`Mango Price : ${mango * onePice} taka \n pay the price to get the delicious mango`);


function takaNai( mango, onePice){

    //   const mangoBuy = price * quantity;
    //   return mangoBuy;
      const onkKinbo = mango * onePice
      return onkKinbo;

    // if(mangoBuy>=350 && mangoBuy<=550){
    //    console.log("oreeee baba! onk dam")
    // }
     if(mango<=40){
       
        console.log(onkKinbo + "ehhhh! 10 kg deeeee")
    }
    else{
        console.log("mango is a couse of my allaergy")
    }
}
// console.log(`you buy : ${takaNai(mango, onePice)}`)

function getDiscount(price){
    return price*0.1;
}
// console.log(
//     `You saved: ${getDiscount(price)}taka \n your total bill is now ${price * quantity} taka`
// );

let stock = 3;
console.log(`Status: ${stock>0? "in stock " + " " + stock: "out of stock"}`)