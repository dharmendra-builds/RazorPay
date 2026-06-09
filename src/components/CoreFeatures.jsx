const features = [
    {
    icon: "/Images/instant-activation-icon.svg",
    title: "Instant Activation",
    description: "Get activated and transact within 2 minutes. Completely online onboarding with minimum documentation",
    },
    {
    icon: "/Images/easy-integration.svg",
    title: "Easy Integration",
    description: "With plugins for all major platforms and languages, integrate and go live with Razorpay in less than an hour.",
    },
    {
    icon: "/Images/api-driven-icon.svg",
    title: "API Driven",
    description: "Build your business for scale with our complete API-driven automation that requires zero manual intervention.",
    },
    {
    icon: "/Images/payment-modes.svg",
    title: "100+ payment modes",
    description: "Offer your customers the luxury of all payment modes including Credit/Debit cards, Netbanking, UPI, Wallets etc.",
    },
    {
    icon: "/Images/simple-pricing.svg",
    title: "Simple Pricing",
    description: "Our innovative payment solutions with competitive pricing make payments simpler.",
    },
    {
    icon: "/Images/industry-support-icon.svg",
    title: "Best in Industry Support",
    description: "Always available email, phone and chat based support to help you in your every step.",
    },
    {
    icon: "/Images/dashboard-reporting-icon.svg",
    title: "Dashboard Reporting",
    description: "Real-time data and insights on your Razorpay Dashboard to make informed business decisions.",
    },
  {
    icon: "/Images/secure-icon.svg",
    title: "Secure",
    description: "PCI DSS Level 1 compliant solution which removes your burden of regulatory compliance.",
  },
];

function CoreFeatures(){
    return (
        <section className="w-full relative bg-[url(/Images/core-features-sectionBg.svg)] bg-cover lg:bg-[length:100%_100%] bg-no-repeat pt-28 lg:pt-48 pb-28 lg:pb-48 mt-14 z-10 overflow-hidden">
            <div className="relative w-11/12 max-w-[1080px] mx-auto pt-4">
                <h2 className="font-mullish font-bold text-3xl text-center text-deepBlueHead lg:text-white">Features</h2>
                <div className="w-6 h-1 bg-greenLight mx-auto mt-4 mb-6"></div>
                <p className="font-mullish text-center max-w-[450px] text-grayBlue lg:text-white mx-auto">
                    Empower your business with all the right tools to accept online payment and provide the best customer Experience
                </p>
            </div>

            <div className="relative mt-8 bg-[#0f5ebd] py-8 lg:bg-transparent lg:py-0">
                <div className="w-11/12 max-w-[1080px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2rem]">
                    {features.map((feature, index) =>(
                        <div key={index}>
                            <img src ={feature.icon} alt={feature.title} width="56" height="56" />
                            <h3 className="font-mullish font-bold text-white text-lg">{feature.title}</h3>
                            <p className="font-mullish text-white opacity-80">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CoreFeatures;
