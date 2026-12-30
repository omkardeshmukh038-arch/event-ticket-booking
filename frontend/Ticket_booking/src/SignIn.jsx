import { useNavigate } from "react-router-dom";

function SignIn(){

    const navigate = useNavigate();

    async function handleData(e){
        e.preventDefault();
        const singindata = new FormData(e.target);

        const data ={
            email : singindata.get("email"),
            password : singindata.get("password")
        }

        try{
            const response = await fetch("http://localhost:8080/api/user/signin",{
                method:"POST",
                credentials:"include",
                headers:{
                    "Content-Type": "application/json"
                },
                body : JSON.stringify(data)
            })

            if(response.ok){
                navigate("/dashboard");
            }else{
                alert("try Again")
            }
        }catch (e){
            console.log(e);
        }
    }


    return (
        <form id="sign-in" onSubmit={handleData}>
            <div className='container2'>
                <div className="text">
                    Sign In
                </div>

                <div className="Email">
                    <input type="email" id="email" name="email" placeholder="Emial adress" required/>

                </div>
                <div className="Password">
                    <input type="password" id="password" name="password" placeholder="Password" required/>
                </div>
                <div className="signInButton">
                    <button id="signIn1" type="submit">Sign In</button>
                </div>
            </div>
        </form>
    )
}

export default SignIn;