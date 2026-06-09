const features = [
    {
    icon: "/Images/razorpayXicon.svg",
    title: "Corporate Cards",
    description: "Simplify your recurring, International and team expenses with savings on every spends. Save upto 10 lacs every month",
    },
    {
    icon: "/Images/autopay-icon.svg",
    title: "UPI AutoPay",
    description: "Allow customers to set up recurring payments using UPI Apps.",
    },
    {
    icon: "/Images/magic-checkout.svg",
    title: "Magic Checkout",
    description: "Improve your order conversion rates & reduce return-to-origins. Boost your business by 20%",
    },
    {
    icon: "/Images/payment-buttons-icon.svg",
    title: "Payment Button",
    description: "Accept payments on your website, in less than 5 minutes. No developer needed.",
    },
    {
    icon: "/Images/instant-settlement-icon.svg",
    title: "Instant Settlements",
    description: "Settle your customer payments within 10 seconds as soon your account is activated, even during holidays.",
    },
];

function AdditionalFeature(){
    return (
        <section className="bg-white relative overflow-hidden">
            <div className="relative w-11/12 max-w-[1080px] mx-auto pt-4">
                <img src="/Images/feature-section1-dottedrows.png" className="hidden lg:block absolute w-[233px] left-[300px] -top-[6rem] z-10" />
                <img src="/Images/feature-section1-dottedrows.png" className="hidden lg:block absolute w-[233px] -right-[3.5rem] -top-[6rem] z-10" />

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-4 relative z-[100]">
                    <div className="relative flex items-center z-0">
                        <h2 className="text-deepBlueHead font-mullish font-extrabold text-3xl lg:text-4xl leading-[2.75rem] lg:leading-[3.375rem]">New in the <br />
                            <span className="text-lightBlue500">RazorPay {" "}</span>
                            Product Suite
                        </h2>
                    </div>

                    {features.map((feature, index) =>(
                        <div key={index}
                        className="flex flex-col space-y-3 p-8 lg:p-10 bg-[url(/Images/magic-checkout-bg.svg)] bg-no-repeat w-full min-h-[280px] cursor-pointer
                                hover:scale-105 transition-all duration-200
                                hover:bg-[url(/Images/magic-checkout-hoverbg.svg)] bg-white">
                            <img src={feature.icon} alt={feature.title} width="48" height="48" className="w-10 h-10 bg-lightBlue500 rounded-full" />
                            <h3 className="font-mullish font-bold text-xl pt-4">
                                {feature.title}
                            </h3>
                            <p className="font-mullish py-3 text-grayText leading-normal">
                                {feature.description}
                            </p>

                            <div className="flex flex-row items-center cursor-pointer group space-y-1 gap-1">
                                <a href="#" className="font-mullish font-bold text-lightBlue500 hover:text-lightBlue transition-all duration-200">
                                    Know More
                                </a>
                                <i className="fa-solid fa-angle-right w-5 h-5 text-lightBlue500 group-hover:text-grayBlue transition-all duration-200" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AdditionalFeature
