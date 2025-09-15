import { useEffect, useState } from "react"





function Banner({bannerData}) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(()=>{
        const timer = setInterval(()=>{
            setCurrentIndex(prevIndex => (prevIndex + 1) % bannerData.length);
        }, 5000)

        return ()=> clearInterval(timer);
    }, [bannerData.length])


    const currentBanner = bannerData[currentIndex]
    return (
        <div className="bg-[var(--clr--secondary--200)] bg-[url(../map1.jpeg)] bg-cover bg-blend-overlay p-6 h-[350px] flex flex-col justify-center gap-3 ">
            <h1 className="text-3xl lg:text-5xl font-semibold text-white text-shadow-lg ">{currentBanner.title}</h1>
            <p className="italic text-md md:text-lg text-gray-300">{currentBanner.subTitle} <span className="font-extrabold tracking-widest italic text-[var(--clr--primary--200)]">Near Me</span></p>
            <div className="flex gap-3 mt-8">
                {bannerData.map((_,i)=> (
                <div key={i} className={`ring ring-gray-300 w-[30px] h-[10px] rounded-full ${i === currentIndex ? "ring-0 bg-gray-50 transition-all duration-300 ease-in" : ""}`}>                    
                </div>
            ))}
            </div>
        </div>
    )
}

export default Banner
