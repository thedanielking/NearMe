import { useEffect, useState } from "react";


function Form({inputs, onSubmit, content}) {

    const [formData, setFormData] = useState(
        inputs.reduce((acc, input)=> {
            acc[input.label] = input.type === "checkbox" ? false 
            : input.type === "select" ? "user"  
           : ""; 
            return acc;
        }, {})
    )
    const [errors, setErrors] = useState({});

    useEffect(()=>{
        if(content){
           setFormData(
            inputs.reduce((acc, input)=> {
            acc[input.label] = input.type === "checkbox" ? false 
            : input.type === "select" ? "user"  
            : content ? content[input.label] : ""; 
            return acc;
        }, {})
           )
        }
    },[content, inputs])

    const handleChange = (e, input)=>{
        const {value, type, checked } = e.target;

        let newValue;
        switch(type){
            case "checkbox":
                newValue = checked;
                break;
            case "number":
                newValue = value === ""? "": Number(value);  
                break;
            default:
                newValue = value;  
        }

        setFormData((prev)=>({
            ...prev,
            [input.label]: newValue
        }))


    }

    const validateForm = ()=>{
        const newErrors = {};
        inputs.forEach((input)=> {
            const value = formData[input.label];

            if(value === ""){
                newErrors[input.name] = "Field cannot be empty!"
            }

            if(input.name === "Email" && value){
                const emailRegex = /.+@.+\..+/;
                if(!emailRegex.test(value)){
                    newErrors[input.name] = "Please enter a valid email address"
                }
            }

            if(input.label === "password" && value.length < 8){
                newErrors[input.name] = "Password should contain 8 or more characters";
            }

        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = (e)=> {
        e.preventDefault();
        if(!validateForm()) return;
        onSubmit(formData);
        setFormData({
            ...formData,
        })
    }

    return (
        <form className="flex flex-wrap gap-8  p-3 lg:flex-6">
            {inputs.map((input)=> (
                <div key={input.id} className="flex flex-col gap-2 w-full lg:w-2/5">
                    <label className="font-bold" htmlFor={input.label}>
                        {input.name}
                        <span className="text-[var(--clr--primary--200)]">*</span>
                    </label>
                    {input.type === "checkbox" ? (
                        <div className="flex items-center gap-2">
                            <span>{input.title}</span>
                            <input type={input.type} checked={formData[input.label]} onChange={(e)=> handleChange(e, input)} className="w-4 h-4 cursor-pointer" />
                        </div>
                    ) : input.type === "textarea" ? (
                        <>
                        <textarea name={input.name} value={formData[input.label]} onChange={(e)=> handleChange(e, input)} placeholder={input.placeholder} className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400 outline-0" />
                        </>
                    ) : input.type === "number" ? (
                        <>
                        <input name={input.name} type={input.type} value={formData[input.label]} max={input.maxRating} min={input.minRating} onChange={(e)=> handleChange(e, input)} placeholder={input.placeholder} className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400 outline-0" />
                        </>
                    ) : input.type === "select" ?(
                        <>
                        <select value={formData[input.label]}className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400 outline-0 cursor-pointer" onChange={(e)=> handleChange(e, input)}>
                            {input.options.map((option,i)=>(
                                <option className="capitalize" key={i} value={option}>{option}</option>
                            ))}
                        </select>
                        </>
                    ) :(
                        <>
                        <input type={input.type} className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400 outline-0" 
                        placeholder={input.placeholder} 
                        value={ formData[input.label]} 
                        onChange={(e)=>handleChange(e, input)} />
                        </>
                    )}
                    {errors[input.name] && <span className="italic text-[var(--clr--primary--200)]">{errors[input.name]}</span>}
                </div>
           ))}
                                                 
            <button type="submit" className="bg-[var(--clr--secondary--100)]  p-3 rounded text-white text-lg shadow-lg hover:opacity-90 cursor-pointer w-full  transition-all" onClick={handleSubmit} >
                Submit
            </button>
        </form>
    )
}

export default Form
