import Accordion from "./Accordion"

const faq = [
    {
    Question: "Frequently asked Questions about NearMe",
    Answer: "Possimus, dignissimos, est neque sint ipsum illum? Quibusdam voluptas fuga aut facere! Dolorum, quidem!"
    },
    {
    Question: "Frequently asked Questions about NearMe",
    Answer: "Possimus, dignissimos, est neque sint ipsum illum? Quibusdam voluptas fuga aut facere! Dolorum, quidem!"
    },
    {
    Question: "Frequently asked Questions about NearMe",
    Answer: "Possimus, dignissimos, est neque sint ipsum illum? Quibusdam voluptas fuga aut facere! Dolorum, quidem!"
    },
    {
    Question: "Frequently asked Questions about NearMe",
    Answer: "Possimus, dignissimos, est neque sint ipsum illum? Quibusdam voluptas fuga aut facere! Dolorum, quidem!"
    },
    {
    Question: "Frequently asked Questions about NearMe",
    Answer: "Possimus, dignissimos, est neque sint ipsum illum? Quibusdam voluptas fuga aut facere! Dolorum, quidem!"
    },
    {
    Question: "Frequently asked Questions about NearMe",
    Answer: "Possimus, dignissimos, est neque sint ipsum illum? Quibusdam voluptas fuga aut facere! Dolorum, quidem!"
    },
]



function Faq() {
    return (
        <div className=" flex flex-col items-center justify-center gap-2">
            <h2 className="text-3xl font-semibold">NearMe FAQ</h2>
            <p className="italic text-center text-md lg:text-lg">Frequently Asked Questions about business added on NearMe</p>
            <div className="flex flex-col gap-3 lg:gap-6 w-full lg:w-2/6">
                {faq.map((accordion, i)=> (
                    <Accordion key={i} accordion={accordion}  />
                ))}
            </div>
        </div>
        
    )
}

export default Faq
