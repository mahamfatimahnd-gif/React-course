function sayhi(){
    console.log("hyyyyyyyyyyyyyyy")
}

function oky(){
    alert("its another one")
}
function nam(username ,age){
    console.log(`hy how are you ${username} you are ${age} years old `)
}


// function example(a,b){
//      return(a + b)
     

// }
// let ss = example(6 , 9);
// console.log(ss);
// function sqauare (q){
//      return(q*q);
// }
// let w = sqauare(3);
// console.log(w);

function checkage(age){
    if (  age >= 18)
        { return ("you are eligible for the vote")

    }
    else{
        return("you are not eligible for the vote")
    }

}
let realage = checkage(18);
console.log(realage);


// to check the vowels in str

function checkvowels(str){
    let count = 0;
    for (const char of str){
    if(char === 'a' || char === "e" || char === "i" || char === "o" || char === "u")
        {
        count ++;
    }
    }
    return count;
}

let num = [2,4,5,6]
num.forEach((numb) =>{
    console.log(numb * numb)
})
let city= ["Lahore","Karachi"]
city.forEach((name) =>{
     console.log(name.toUpperCase());
})
let her = ["maham","maheen","hamna","marium"]
her.forEach((okk) =>{
     console.log(okk.toUpperCase());
})
let arr = [22,44,55]
let sum = 0;
arr.forEach((num)=>{
    sum = sum + num
}
)
console.log(sum)

let grater = [22,33,44,1]
grater.forEach((lee) =>{
    if(lee<=10){
        console.log(lee)
    }

});

let result =[44,66,77]
let fail =0;
let pass = 0;
result.forEach((stu)=>{
    if(stu>=50){
        pass++;
    }
    else {
    fail++;
    }  
 
    

});
   console.log(pass);
    console.log(fail);