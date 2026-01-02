// console.log('helloWorld')
// console.error('Error !!!!!')
// console.warn('Warning!!')
// document.write('welcome to js')


// const pi=3.14
// console.log(typeof(pi))


// let v= 'Trainer'
// v='efjekjbfkef'
// console.log(v)

// let n1
// n1='hi'

// var n2
// n2='d34'
// console.log(n2)

// let a=2
// a+=3
// console.log(a)

// condition
let flag1=true
let flag2=!flag1

console.log(flag1==flag2)

console.log(flag1===flag2)


let c=10
let d='10'
console.log(c==d)

let time = new Date().getHours()
if(time < 12 ){
    console.log('morning')
}
else if(time < 15){
    console.log('afternoon')
}
else if(time < 20){
    console.log('evening')
}
else{
    console.log('night')
}


// for loop
let sum=0
for(let i=0;i<=10;i++){
    if(i%2==0)
    sum+=i
}
console.log(sum)


// objects
let o1={
    name:'jishnu',
    age:12,
    hobby:'singing',

}

console.log(o1.name)


// arrays

let seasons=[
    'winter','summer','monsoon'
]
console.log(seasons[1])

console.log(seasons.length)
seasons.push(23)
console.log(seasons)
seasons.pop()
console.log(seasons)

for(let i=0;i<=seasons.length;i++){
    console.log('this is ' +seasons[i]);
}


//functions



// eligibilty to vote
function eligible(age){
    if(age >= 18){
        return 'eligible'
    }
    else{
        return 'not eligible'
    }
}
console.log(eligible(2))

const employees =[
    {
        name:'jishnu',
        age:20,
        role:'sde'

    }
    ,
    {
        name:'sarasu',
        age:19,
        role:'data scientist'

    }
    ,
    {
        name:'devi',
        age:20,
        role:'cloud enggr'
    }
    ,
    {
        name:'jo',
        age:20,
        role:'full stack developer'
    }
]

// display arrow fn
const display=(val)=>{
    console.log(val+5)
}
employees.forEach(display)

// arrow functions
const add= (a,b)=> {
    return a+b
}

// shorhand of arrow fun
const add1=(a,b=5)=> console.log(a+b)
let numbers=[10,20,30,40,50]
numbers.forEach(add1)

// sum of even numbers
const sumOfEvenNos=(val)=>
{
    let sum=0
    for(let i=0;i<=val;i++)
    {
        if(i%2==0)
        sum+=i
    }
    return sum
}
console.log(sumOfEvenNos(10))




const displayDate=()=>{
    document.getElementById('demo').innerHTML= Date();
}


