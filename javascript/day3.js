// async function getData() {

//     let res = await fetch("https://jsonplaceholder.typicode.com/users")
//     let data = await res.json()
    
//     console.log(data)
//     let list = document.querySelector(".list")

//     data.forEach( user => 
//     {
//         let entity = document.createElement("li")
//         entity.textContent = user.name 
//         list.appendChild(entity)
//     }
//     )
    
// }

// getData()


// let Form = document.getElementById("form")

// Form.addEventListener("submit" ,function(e) {
//     e.preventDefault()
//     let Name = document.getElementById("Name")
//     let Error = document.getElementById("para")
//     if( Name.value === "")
//     {
//         Error.textContent = "Name field is Mandatory"
//         Error.style.color = "red"
//     }



//     console.log(Name.value)
// })



// let TaskForm = document.getElementById("TaskForm")
// let Tasks = []

// TaskForm.addEventListener("submit" , function(e)
// {
//     e.preventDefault()
//     let Task  = document.getElementById("inputTask").value
//     Tasks.push(Task)

//     console.log(Tasks)

//     let TasksList = document.getElementById("TasksList")

  

//         let li = document.createElement("li")
//         li.textContent = Task
//         TasksList.appendChild(li)




    
// })


async function getData() {

    let res = await fetch("https://jsonplaceholder.typicode.com/users")
    let Data = await res.json()

    console.log(Data)

    let List = document.getElementById("users")

    Data.forEach( user=> {

        let li = document.createElement("li")
        li.textContent = user
        List.appendChild(li)

    })

    
}

getData()