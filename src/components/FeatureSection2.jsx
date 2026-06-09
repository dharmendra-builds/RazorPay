import FeatureCard from "./FeatureCard";

const cards = [
    {
    icon: "/Images/current-icon.svg",
    title: "Current Account",
    description: "Current accounts for fast-growing businesses supported by the best in-class technology",
  },
  {
    icon: "/Images/capital-credit-icon.svg",
    title: "Capital and Credit",
    description: "Instant additional cash and Corporate cards designed for growing businesses",
  },
  {
    icon: "/Images/payouts-icon.svg",
    title: "Payouts",
    description: "Make simple, reliable & secure payouts to bank accounts, UPi IDs or Wallets",
  },
];

const checkListItems = [
    "Open a Fully Digital Current Account",
    "Automate Payables & compliment Payments",
    "Simply and track spends with Corporate Card",
    "View Financial insights at a glance",
];


function FeatureSection2(){
    return (
        <section className="bg-[url(/Images/feature-section-2BG.svg)] bg-no-repeat bg-cover pt-24 lg:pt-[10rem] pb-72 sm:pb-80 lg:pb-[500px] mt-14 overflow-hidden">
            <div className="relative w-11/12 max-w-[1080px] mx-auto pt-4">
                <h2 className="font-mullish text-center text-2xl leading-[1.2] text-white font-bold">Explore RazorPay Business Banking</h2>
                <div className="mx-auto w-6 h-1 bg-greenLight mt-4 mb-6 gap-10"></div>
            </div>

            {/* Feature Box */}
            <div className="w-11/12 max-w-[1080px] mx-auto lg:min-h-[440px] flex relative">
                <img src="./Images/x-flame-1.png" loading="lazy" className="hidden lg:block absolute -top-[142px] -left-[140px] w-[200px]" />
                <img src="./Images/x-flame-2.png" loading="lazy" className="hidden lg:block absolute top-[150px] -right-[180px] w-[270px]" />

                {/* Content Box */}
                <div className="w-full bg-[#181c2e] p-6 sm:p-10 py-10 lg:py-12 border border-slate-700 rounded-md z-10 relative">
                    <div className="flex flex-col justify-between items-start gap-8 h-full w-full lg:max-w-[55%]">
                         <h3 className="font-mullish text-2xl lg:text-[28px] text-white font-bold leading-9 lg:leading-10 max-w-[500px]">Manage Your Company's Finance with
                              <img src="./Images/razorpayX.svg" alt="" width="168px" height="32px" className="inline" />
                              <span className="text-greenLight">Business Banking</span>
                        </h3>

                        <ul className="space-y-2">
                            {checkListItems.map((item, index) =>(
                                <li key={index} className="font-mullish flex items-center space-x-2 text-white">
                                    <i className="fa-solid fa-check text-greenLight"></i>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-row flex-wrap w-full items-center gap-4">
                            <button className="relative bg-lightBlue flex items-center w-full sm:w-auto max-w-full
                                                justify-start text-white py-[14px] px-[18px] pr-[90px] rounded-md
                                                font-mullish font-bold hover:bg-lightBlue transition-all duration-200">
                                Sign Up
                                <div className="flex justify-center items-center w-12 h-[60px] bg-greenLight absolute right-6 skew-x-[20deg]">
                                    <i className="fa-solid fa-arrow-right -skew-x-[20deg]"></i>
                                </div>
                            </button>

                            <div className="space-x-2">
                                <a href="#" className="font-mullish text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                                <i className="fa-solid fa-angle-right w-5 h-5 text-lightBlue500 group-hover:text-grayBlue transition-all duration-200" />
                            </div>
                        </div>
                    </div>

                    <img src="/Images/buisness-banking.png" alt="" className="hidden lg:block w-[52%] max-w-[600px] absolute right-0 bottom-0"/>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative w-11/12 max-w-[1080px] mx-auto pt-6">
                {cards.map((card, index) =>(
                    <FeatureCard key={index} {...card} fillColor="#181c2e" titleColor="text-white"/>
                ))}
            </div>

            <div className="w-11/12 max-w-[1080px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-evenly gap-6 border border-slate-700 mb-24 mt-12 p-6 sm:p-8 relative rounded-md">
                <p className="font-mullish text-white text-lg lg:text-xl">Check out the live demo to learn how RazorpayX works. {" "}
                    <span className="font-bold">
                        No sign-up required!
                    </span>
                </p>

                <button className="relative bg-lightBlue flex items-center justify-start w-full sm:w-auto shrink-0 max-w-full
                                text-white py-[14px] px-[18px] pr-[90px] rounded-md font-mullish
                                font-bold hover:bg-lightBlue transition-all duration-200">
                    Check out the Demo
                    <div className="w-12 h-[60px] bg-greenLight absolute right-6 skew-x-[20deg] flex justify-center items-center">
                        <i className="fa-solid fa-angle-right -skew-x-[20deg]"></i>
                    </div>
                </button>
            </div>
        </section>
    )
}

export default FeatureSection2
