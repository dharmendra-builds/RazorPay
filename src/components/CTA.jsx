const listItems = [
    "Quick Onboarding",
    "Access to entire Product Suite",
    "API Access",
    "24x7 Support"
]

function CTA(){
    return (
        <section className="relative bg-[url(/Images/CTABg.svg)] w-full h-full bg-no-repeat bg-[length:100%_100%]">
            <div className="w-11/12 max-w-[1080px] relative flex flex-row items-center justify-between space-x-2 mx-auto">
                <div className="my-16 py-16 space-y-6 max-w-[600px]">
                    <h2 className="font-mullish font-bold text-2xl text-white">Supercharge your Business with RazorPay</h2>
                    <div className="w-6 h-1 bg-greenLight -space-y-6"></div>
                    <p className="font-mullish text-white">Sign up now to experience the future of payments and offer <br/> your customers the best checkout experiences</p>

                    <ul className="flex flex-row flex-wrap gap-x-11 gap-y-3 text-white">
                        {listItems.map((item,index) => (
                            <li key={index}>
                                <i className="fa-solid fa-check text-greenLight" />{" "}
                                {" "}<span>{item}</span>
                            </li>
                        ))}
                    </ul>
                    
                    <button 
                    className="py-3 px-4 font-mullish text-lightBlue300 font-bold text-sm
                        hover:text-lightBlue500 border
                        bg-white transition-all duration-200">
                        Sign Up <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>

                <img src="./Images/ctaImg.svg" alt="CTA images" width="220px" height="282px" className="mt-1/2" />
            </div>
        </section>
    )
}

export default CTA;