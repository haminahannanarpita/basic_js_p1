// foreach , map

// foreach -> forEach can not return
let fruits = ["apple", "watermelon", "mango", "kiwi", "jackfriutre"]

let newFruits = fruits.forEach((f, idx)=>{
    // console.log(`${idx + 1} -> ${f}`);
})




let newFruits2 = fruits.map((f)=> f.toUpperCase())
// console.log(newFruits2)
// console.log(newFruits2, "\n", fruits);


// filter
let customFruits = fruits.filter((f)=> f.length<5);
console.log(customFruits)