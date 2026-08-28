const student = {
    name: "karim",
    age:20,
    address:"Dhaka"
}

// old
// const oldName = student.name

// new

const {age, name, address} = student



// console.log(name , age);


const student1 = {
    name: "larim",
    Age:40,
    address: {
        city:"Dhaka",
        zip: 1234,
        thana: "mugda"
    }
}

// const {name:stuName, Age, address:{city, thana}}= student1;
// console.log(stuName, city, thana)


// array distructuring
const array = ["Red", "Green", "Blue"]

// const [first, second, third]= array; first, second , third hocche key word
// const [first, second, third]= array;
// console.log(first);

// nested array
const student2 = {
    name: "Jarim",
    Age:40,
    address: {
        city:"Dhaka",
        zip: 1234,
        thana: "mugda"
    },
    hobbies:["gardening", "painting", "cooking"]

};

const {name:studName2, address : {city:studcity2, zip}, hobbies:[firstHobby]} = student2;
console.log( studcity2, zip,studName2,firstHobby)
