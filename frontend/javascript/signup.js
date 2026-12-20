console.log("Executed")
const form = document.getElementById("sign-up")

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.querySelector('input[name="role"]:checked').value;

    const data = {
        name : name,
        email : email,
        password : password,
        role : role
    }

    fetch("http://localhost:8080/api/user/signup",{
        method : "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body : JSON.stringify(data)
    })
        .then(response=>{
            if(response.ok){
                window.location.href = "../static/homepage.html"
            }else{
                alert("registration failed")
            }
        })
})