// foreach , map

// foreach -> forEach can not return
let fruits = ["apple", "watermelon", "mango", "kiwi", "jackfriutre"]

let newFruits = fruits.forEach((f, idx)=>{
    // console.log(`${idx + 1} -> ${f}`);
})



// map
let newFruits2 = fruits.map((f)=> f.toUpperCase())
// console.log(newFruits2)
// console.log(newFruits2, "\n", fruits);


// filter -> condition manbe jara tader dekhabe
let customFruits = fruits.filter((f)=> f.length<5);
// console.log(customFruits)

// find -> condition onujai first e j ta milbe ta e dekhabe
let customFruit = fruits.find((f)=> f.length>5);
// console.log(customFruit)

// include ->true / false ta check kore

let findFr = fruits.includes("mango"); 
// console.log(findFr)

// some -> true/ false dey , jodi kischu element condition mane tyle true otherwise false
let student =[
    {name: "Rahim", marks:85},
    {name: "Karim", marks:55},
    {name: "Fahim", marks:15},
]

let studentCheck = student.some((s)=> s.marks>80)
console.log(studentCheck)

// every -> ture/ false -> but sobar marks checks korbe condition er sathe jodi sobar marks condition er sathe amtch kore ta hole e true otherwise false

let studentCheck2 = student.every((s)=> s.marks>80)
console.log(studentCheck2)
