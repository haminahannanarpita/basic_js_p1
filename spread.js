// spread Operator - three dot
// let newArr = [... oldArr]
//let newObj = {...oldObj}

let cart = ["friuts", "rice"];
// cart.push("egg");
let newCart =[...cart,"egg"]
newCart.push("juice")
console.log(cart, newCart)


const parsonalInfo={
    name:"salman",
    age:60,
    address:"mumbai"
}

const contactInfo={
    email:"salman@sal.com",
    phone:"00123456789"

};

const fullProfile = {
    ...parsonalInfo,
    ...contactInfo,
    zip:'1234'
}

console.log(fullProfile)


