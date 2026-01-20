

let Form = document.querySelector(".Myform")

let Email = document.querySelector(".Email")

let Name = document.querySelector(".Name")

let Error = document.querySelector(".err")


Form.addEventListener("submit" , function(event){

    event.preventDefault();

    console.log(Email.value)

    console.log(Name.value)


    if(Email.value == "" || Name.value == "")
    {
        Error.style.color = "Red"
        Error.textContent = ("All Fields Are required")
    }




})