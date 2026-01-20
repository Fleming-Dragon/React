console.log("Welcome to my website")


var age = 0;

let Name = "Ved"

const birthCity = "Nashik"

Name = "Dev"

// birthCity = "Pune"

console.log(typeof Name)


//  0  null undefined


// +-*/ mod / %

// && || !

// < > <= >= == ===

// = += -= 


let num = 18;
let num2 = "18";

console.log( num == num2);

console.log(num === num2);


if(num >= 18)
{
    console.log("You are eligible to vote")
}
else if (num == 0) 
{
    console.log("Enter valid number")
}
else
{
    console.log("You are not eligible to vote")

}

let day = 2

switch(day)
{
    case 1 : console.log("Monday")
    break;

    case 2 : console.log("Tuesday")
    break;

    case 3 : console.log("Wednesday")
    break;

    default : console.log("Enter valid day")
    break;
}



// entry while for

for (let i = 5 ; i < 5 ; i++)
{
    console.log(i)
}

// let i = 0
// while (i < 5)
//     {
//     console.log(i)
//         i++;
//     } 




i = 5

do{
  console.log(i)
        i++;  
}while (i == 0)



function Hello()
{
    console.log("Hello There")
}


Hello()


function sum (a , b )
{
    console.log(a+b)
}





// const add =(a , b ) =>
// {
//     return a+b
// }


// print (add(13,5))

// print(add)


let arr = ["Mango" , "Banana" , "Grapes"]

arr.push(1)

arr.pop()

arr.unshift("Fruits")

arr.shift();

console.log(arr)

console.log(arr.length)


console.log(arr[3]);



let Student1 =
{
    Name : "Ved",
    Age : 18,
    Male : true
}


console.log(Student1.Name)

console.log(Student1["Age"])


// DOM

let heading = document.getElementsByClassName("heading1")

console.log(heading[0].textContent)

heading[0].style.color = "pink";

let heading2 = document.querySelectorAll("#subtitle")

heading2[0].style.color = "green"
// getElementById

