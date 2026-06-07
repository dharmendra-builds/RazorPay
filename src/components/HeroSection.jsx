function HeroSection(){
    return (
        <section className="relative bg-deepBlue">
            <div className="w-[1080px] mx-auto flex flex-row justify-between items-center">

                {/* left side text */}
                <div className="space-y-8">
                    <h1 className="font-mullish text-white font-bold text-[40px] leading-[1.2] ">
                        Power Your Finance, Grow Your Business
                    </h1>
                    <div className="w-6 h-1 bg-greenLight"></div>
                    <p className="font-mullish text-[18px] leading-7 text-white opacity-70">
                        Accept Payments from the Customers. Automate payouts to the vendor
                        & employees. Never run out of working Capital
                    </p>

                    <button className="bg-lightBlue text-white rounded-md font-mullish font-bold hover:bg-lightBlue500 py-[14px] px-[18px] transition-all duration-200">
                        Sign Up Now <i className="fa-solid fa-arrow-right" />
                    </button>
                </div>

                {/* Right side image */}
                <div>
                    <img src="/Images/hero-illustration.jpg" className="w-full max-w-[580px]" alt="Hero" />
                </div>
            </div>
            <div className="absolute w-[100.07%]">
                <img src="/Images/hero-shape.svg"  className="w-full"/>
            </div>
        </section>
    )
}

export default HeroSection