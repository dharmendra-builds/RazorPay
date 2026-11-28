const listItems = [
    "Quick Onboarding",
    "Access to entire Product Suite",
    "API Access",
    "24x7 Support"
]

function CTA(){
    return (
        <section className="relative w-full bg-[linear-gradient(120deg,#0a3da3,#1f6fd6_55%,#3f93ec)] lg:bg-[url(/Images/CTABg.svg)] bg-no-repeat bg-[length:100%_100%]">
            <div className="w-11/12 max-w-[1080px] relative flex flex-col lg:flex-row items-center justify-between gap-8 mx-auto">
                <div className="my-12 lg:my-16 py-8 lg:py-16 space-y-6 max-w-[600px] text-center lg:text-left">
                    <h2 className="font-mullish font-bold text-2xl text-white">Supercharge your Business with RazorPay</h2>
                    <div className="w-6 h-1 bg-greenLight mx-auto lg:mx-0"></div>
                    <p className="font-mullish text-white">Sign up now to experience the future of payments and offer your customers the best checkout experiences</p>

                    <ul className="flex flex-row flex-wrap justify-center lg:justify-start gap-x-8 lg:gap-x-11 gap-y-3 text-white">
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
                        Sign Up <i className="fa-solid fa-arrow-right"></i>
                    </button>
                    {/* <button
                    className="py-3 px-4 font-mullish text-lightBlue300 font-bold text-sm
                        hover:text-lightBlue500 border
                        bg-white transition-all duration-200">
                        Sign Up <i className="fa-solid fa-arrow-right"></i>
                    </button> */}
                     {/* <button
                    className="py-3 px-4 font-mullish text-lightBlue300 font-bold text-sm
                        hover:text-lightBlue500 border
                        bg-white transition-all duration-200">
                        Sign Up <i className="fa-solid fa-arrow-right"></i>
                    </button> */}
                </div>

                <img src="./Images/ctaImg.svg" alt="CTA images" width="220px" height="282px" className="w-44 sm:w-[220px] mb-8 lg:mb-0" />
            </div>
        </section>
    )
}

export default CTA;