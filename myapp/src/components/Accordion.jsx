import { useState } from "react"

function Accordion({accordion}) {


    const [showAnswer, setShowAnswer] = useState(false);


    return (
        <div className=" cursor-pointer flex flex-col flex-wrap p-3">
            <div className={`flex justify-between ${!showAnswer &&`border-b border-b-gray-100`} p-1  gap-8`} onClick={()=> setShowAnswer((a)=> !a)}>
                <h4 className="text-md font-semibold">{accordion.Question}</h4>
                {showAnswer ?
                <img src="./chevron-down.svg" alt="hello" width={15} className="rotate-180" /> :
                <img src="./chevron-down.svg" alt="hello" width={15} />
                }
            </div>
            {showAnswer && <p className="text-md p-1">{accordion.Answer}</p>}
        </div>
    )
}

export default Accordion
