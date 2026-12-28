import "./style.css"
import { Link } from "react-router-dom";

function SignUp(){
    return (
        <form id="sign-up">
            <div className='container'>
                <div className="text">
                    Sign Up
                </div>
                <div className="name">
                    <input type="text" id="name" placeholder="Your Name" name="name" required/>

                </div>
                <div className="Email">
                    <input type="email" id="email" placeholder="Emial adress" name="email" required/>

                </div>
                <div className="Password">
                    <input type="password" id="password" placeholder="Password" name="password" required/>
                </div>
                <label>
                    Register as :
                </label>
                <div className="role" >
                    <label>
                        <input type="radio" name="role" value="Attendee" required/>
                        Attendee
                    </label>
                    <label>
                        <input type="radio" name="role" value="Organizer" required/>
                        Organizer
                    </label>
                </div>
                <div className="signupButton">
                    <button id="signUp" type={"submit"}>Sign Up</button>
                </div>
                <div className="account">
                    Already have an account? <Link to="/signin" className="text-blue-600">Sign In</Link>
                </div>
            </div>
        </form>
    )
}

export default SignUp;