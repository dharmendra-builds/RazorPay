function HeroSection(){
    return (
        <section className="relative bg-deepBlue overflow-hidden">
            <div className="relative z-10 w-11/12 max-w-[1080px] mx-auto flex flex-col-reverse lg:flex-row justify-between items-center gap-10 py-12 lg:py-16">

                {/* left side text */}
                <div className="space-y-6 lg:space-y-8 text-center lg:text-left max-w-[520px]">
                    <h1 className="font-mullish text-white font-bold text-3xl sm:text-4xl lg:text-[40px] leading-[1.2]">
                        Power Your Finance, Grow Your Business
                    </h1>
                    <div className="w-6 h-1 bg-greenLight mx-auto lg:mx-0"></div>
                    <p className="font-mullish text-base lg:text-[18px] leading-7 text-white opacity-70">
                        Accept Payments from the Customers. Automate payouts to the vendor
                        & employees. Never run out of working Capital
                    </p>

                    <button className="bg-lightBlue text-white rounded-md font-mullish font-bold hover:bg-lightBlue500 py-[14px] px-[18px] transition-all duration-200">
                        Sign Up Now <i className="fa-solid fa-arrow-right" />
                    </button>
                </div>

                {/* Right side image */}
                <div className="w-full max-w-[420px] lg:max-w-[580px]">
                    <img src="/Images/hero-illustration.jpg" className="w-full" alt="Hero" />
                </div>
            </div>
            <div className="absolute left-0 bottom-[-1px] w-full pointer-events-none">
                <img src="/Images/hero-shape.svg" className="w-full" alt="" />
            </div>
        </section>
    )
}

export default HeroSection
