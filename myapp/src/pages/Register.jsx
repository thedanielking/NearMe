import { Link } from "react-router-dom"
import { useHandleButton } from "../hooks/useHandleButton"

function Register() {
    const {firstName, setFirstName, lastName, setLastName, password, setPassword, confirmPassword, setConfirmPassword, email, setEmail, handleRegister, errors} = useHandleButton();
    return (
        <div className=" flex flex-col justify-center h-screen ">
          <div className="space-y-3 p-4">
            <h1 className="text-4xl font-semibold text-center">Create an Account with Us!</h1> 

            <form className="grid gap-8 lg:max-w-2/5 lg:m-auto">
                <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex flex-col gap-2 w-full">
                        <label className="font-bold" htmlFor="firstName">
                            FirstName
                            <span className="text-[var(--clr--primary--200)]">*</span>
                        </label>
                        <input type="text" placeholder="John" className="ring ring-[var(--clr--neutral--200)] p-2 rounded text-gray-400" value={firstName} onChange={(e)=>setFirstName(e.target.value)} />
                        {errors && <span className="italic text-[var(--clr--primary--200)]">{errors.firstName}</span>}
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                        <label className="font-bold" htmlFor="lastName">
                            LastName
                            <span className="text-[var(--clr--primary--200)]">*</span>
                        </label>
                        <input type="text" placeholder="Doe" className="ring ring-[var(--clr--neutral--200)] p-2 rounded text-gray-400" value={lastName} onChange={(e)=>setLastName(e.target.value)} />
                        {errors && <span className="italic text-[var(--clr--primary--200)]">{errors.lastName}</span>}
                    </div>
                </div>
                    
                <div className="flex flex-col gap-2 w-full">
                    <label className="font-bold" htmlFor="email">
                        Email
                        <span className="text-[var(--clr--primary--200)]">*</span>
                    </label>
                    <input type="text" placeholder="JohnDoe@gmail.com" className="ring ring-[var(--clr--neutral--200)] p-2 rounded text-gray-400" value={email} onChange={(e)=>setEmail(e.target.value)} />
                    {errors && <span className="italic text-[var(--clr--primary--200)]">{errors.email}</span>}
                </div>                     
                <div className="flex flex-col gap-2 w-full">
                    <label className="font-bold" htmlFor="password">
                        Password
                        <span className="text-[var(--clr--primary--200)]">*</span>
                    </label>
                    <input type="text" placeholder="*********" className="ring ring-[var(--clr--neutral--200)] p-2 rounded text-gray-400" value={password} onChange={(e)=>setPassword(e.target.value)} />
                    {errors && <span className="italic text-[var(--clr--primary--200)]">{errors.password}</span>}
                </div>                     
                <div className="flex flex-col gap-2 w-full">
                    <label className="font-bold" htmlFor="confirmPassword">
                        Confirm Password
                        <span className="text-[var(--clr--primary--200)]">*</span>
                    </label>
                    <input type="text" placeholder="*********" className="ring ring-[var(--clr--neutral--200)] p-2 rounded text-gray-400" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} />
                    {errors && <span className="italic text-[var(--clr--primary--200)]">{errors.confirmPassword}</span>}
                </div>                     
                <button type="submit" className="bg-[var(--clr--secondary--100)]  p-3 rounded text-white text-lg shadow-md cursor-pointer hover:shadow-lg transition-all" onClick={handleRegister} >
                    Sign Up
                </button>
            </form>
            
            <p className="italic text-center">
                Already have an account?
                <Link to="/login" className="underline">Sign In</Link>
            </p>
          </div>
        </div>
    )
}

export default Register
