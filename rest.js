// function 

function add(...numbers){
    let total = 0;
    for(const num of numbers){
        total+=num
    }
    return total;
}
// console.log(add(1, 2, 3, 4, 5, 100));

const obj = {
    name:"Tanmoi",
    age:27,
    address:"Dhaka",
    occupation:"Developer",
}

const {name, ...remaining}=obj;
// console.log(remaining,name);

const arr=[1,2,3,4,5,100,200]

// const [, , , , , ...rest] = arr;
// console.log(rest);

const arr2 = ["Alu", "Potol", "peyaj", "Rashun"]
const [, , , ...rest]=arr2

// console.log(rest)

function somthing(one, ...remaining){
    console.log(one, remaining)
}

console.log(somthing("Arpi", 1, 2, 3, 4))