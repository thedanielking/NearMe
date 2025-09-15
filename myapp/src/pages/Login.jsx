import { Link } from "react-router-dom"
import { useHandleButton } from "../hooks/useHandleButton";

function Login() {
    const {uname, setName, email, setEmail, handleLogin, errors} = useHandleButton();

    return (
        <div className=" flex flex-col justify-center h-screen ">
            <div className="space-y-3 p-4 ">
                <h1 className="text-4xl font-semibold text-center">Welcome Back!</h1>
                <form className="grid gap-8 ring p-5 ring-[var(--clr--neutral--200)] lg:max-w-2/5 lg:m-auto">
                    <div className="flex flex-col gap-2 w-full">
                        <label className="font-bold" htmlFor="name">
                            Name
                            <span className="text-[var(--clr--primary--200)]">*</span>
                        </label>
                        <input type="text" placeholder="John Doe" className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400" value={uname} onChange={(e)=>setName(e.target.value)} />
                        {errors && <span className="italic text-[var(--clr--primary--200)]">{errors.uname}</span>}
                    </div>
                    
                    <div className="flex flex-col gap-2 w-full">
                        <label className="font-bold" htmlFor="email">
                            Email
                            <span className="text-[var(--clr--primary--200)]">*</span>
                        </label>
                        <input type="text" placeholder="JohnDoe@gmail.com" className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400" value={email} onChange={(e)=>setEmail(e.target.value)} />
                        {errors && <span className="italic text-[var(--clr--primary--200)]">{errors.uname}</span>}
                    </div>                     
                <button type="submit" className="bg-[var(--clr--secondary--100)]  p-3 rounded text-white text-lg shadow-md cursor-pointer hover:shadow-lg transition-all" onClick={handleLogin} >
                    Sign in
                </button>
            </form>
            <p className="italic text-center">
                Don't have an account?
                <Link to="/register" className="underline">Sign Up</Link>
            </p>
            </div>
        </div>
    )
}

export default Login
