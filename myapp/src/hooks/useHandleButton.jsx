import { useState } from "react"
import { useNavigate } from "react-router-dom";
import useApi from "./useApi";


const isValidEmail = /.+@.+\..+/;
export function useHandleButton(){

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [uname, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [onRating, setOnRating] = useState(0);
    const [errors, setErrors] = useState({})

    const navigate = useNavigate();

    //adding new user to the database
    const { addUser, loginUser } = useApi("/businessUsers");

    //updating review to the database
    const {updateReview} = useApi("/businesses")
    const {updateReviewArray} = useApi("/businesses")


    function handleSubmit(e){
        e.preventDefault();
        let newErrors = {};
        if(uname === "") newErrors.uname = "Empty field!";
        if(email === "") newErrors.email = "Empty field!";
        if(message === "") newErrors.message = "Empty field!";
        if (!isValidEmail.test(email)) newErrors.email = "Incorrect email pattern!"
        setErrors(newErrors)
        if(Object.keys(newErrors).length === 0){
            setName("")
            setEmail("")
            setMessage("")
        }
    }

    function handleReview(e, oldRating, review, id){
        e.preventDefault();
        
        let newErrors = {};
        if(!onRating) newErrors.rating = "Empty field!";
        if(uname === "") newErrors.uname = "Empty field!";
        if(email === "") newErrors.email = "Empty field!";
        if(message === "") newErrors.message = "Empty field!";
        if (!isValidEmail.test(email)) newErrors.email = "Incorrect email pattern!"
        setErrors(newErrors)
        if(Object.keys(newErrors).length === 0){
            updateReview(id, {
                rating: (oldRating + onRating)/2,
                review: review + 1,
            })
            updateReviewArray(id, {
                OwnerName: uname,
                OwnerRating: onRating,
                OwnerReview: message,
            })


            setName("")
            setEmail("")
            setMessage("")

        }
    }

    function handleLogin(e){
        e.preventDefault();
        let newErrors = {};
        if(uname === "") newErrors.uname = "Empty field!";
        if(email === "") newErrors.email = "Empty field!";
        if (!isValidEmail.test(email)) newErrors.email = "Incorrect email pattern!"
        
        setErrors(newErrors)
        if(Object.keys(newErrors).length === 0){
            let user = {
                name: uname,
                email: email,                
            }
            loginUser(user)

        }
    }

    function handleRegister(e){
        e.preventDefault();
        let newErrors = {};
        if(firstName === "") newErrors.firstName = "Empty field!";
        if(lastName === "") newErrors.lastName = "Empty field!";
        if(email === "") newErrors.email = "Empty field!";
        if(password === "") newErrors.password = "Empty field!";
        if(confirmPassword === "") newErrors.confirmPassword = "Empty field!";
        
        //further validation
        if (!isValidEmail.test(email)) newErrors.email = "Incorrect email pattern!";
        if(password.length < 8) newErrors.password = "Must not be less than 8 characters!";
        if(confirmPassword !== password) newErrors.confirmPassword = "Does not match the password!"  
        
        setErrors(newErrors)



        //programmatically navigate to login page
        if(Object.keys(newErrors).length === 0){
            let newUser = {
                name: firstName + " " + lastName,
                email: email,
                password: password,
                suspended: false,
                isTop: false,
                followers: `${Math.floor((Math.random()*10)) + 1}k`,
                points: `${Math.floor((Math.random()*30)) + 1}k`,
                avatar: "/team1.jpg",
                score: (Math.floor(Math.random()*100)) + 1,
                role: "user"
            }
            
            addUser(newUser);
            navigate("/login", {replace: true}) 
        }
    }

    



    return {
        uname, setName, 
        email, setEmail, 
        message, setMessage, 
        password, setPassword, 
        firstName, setFirstName, 
        lastName, setLastName, 
        onRating, setOnRating,
        confirmPassword, setConfirmPassword, 
        handleSubmit, 
        errors, 
        handleLogin, 
        handleRegister,
        handleReview,
    }
}

