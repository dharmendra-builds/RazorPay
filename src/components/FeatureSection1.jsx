import FeatureCard from "./FeatureCard";

const cards = [
  {
    icon: "/Images/payment-link-icon.svg",
    title: "Payment Links",
    description:
      "Share Payment link via an email, SMS, Messenger, Chatbot etc. and get paid immediately.",
  },
  {
    icon: "/Images/payment-pages-icon.svg",
    title: "Payment Pages",
    description:
      "Take your store online instantly with zero coding. Accept International and Domestic payments.",
  },
  {
    icon: "/Images/payment-button.svg",
    title: "Payment Button",
    description:
      "Create, Copy & Collect With Payment Button. Collect one time or subscription payments & more.",
  },
  {
    icon: "/Images/subscriptions-icon.svg",
    title: "Subscriptions",
    description:
      "Automate recurring payments for subscriptions, memberships, and more with ease.",
  },
  {
    icon: "/Images/smart-collect-icon.svg",
    title: "Smart Collect",
    description:
      "Automate payment collection using virtual accounts, UPI IDs and more.",
  },
  {
    icon: "/Images/smart-collect-icon.svg",
    title: "Smart Collect",
    description:
      "Automatically reconcile incoming NEFT, RTGS, IMPS, UPI payments using Virtual Accounts & UPI-IDs.",
  },
];

const checkListItems = [
    "100+ Payment Methods",
    "Industry Leading Success Rate",
    "Superior Checkout Experience",
    "Easy to Integrate",
    "Instant Settlement from Day 1",
    "In-depth Reporting and Insights",
]

function FeatureSection1(){
    return (
        <section className="relative mt-16 lg:mt-[100px] overflow-hidden">
            {/* Dotted images (decorative - desktop only) */}
            <img
                src="./Images/feature-section1-dottedrows.png"
                alt=""
                loading="lazy"
                width="233"
                height="167"
                className="hidden lg:inline-block absolute -top-[8rem] left-[10rem]"
            />
            <img
                src="./Images/feature-section1-dottedrows.png"
                alt=""
                loading="lazy"
                width="233"
                height="167"
                className="hidden lg:inline-block absolute top-[3rem] right-0 rotate-180"
            />


            {/* Main Content */}

            <div className="relative w-11/12 max-w-[1080px] mx-auto pt-4">
                {/* Section Heading */}
                <h2 className="font-mullish text-center text-2xl leading-[1.2] font-extrabold">
                    Accept Payments with RazorPay Suite
                </h2>
                <div className="w-6 h-1 bg-greenLight mx-auto mt-4 mb-6"></div>
            </div>

            {/* Feature Box 1 */}
            <div className="w-11/12 mx-auto max-w-[1080px] lg:min-h-[520px] bg-white flex rounded-md relative p-6 sm:p-10 py-10 lg:py-12 border overflow-hidden">
                <div className="flex flex-col justify-between gap-8 w-full lg:max-w-[55%]">
                    <h3 className="font-mullish text-2xl lg:text-[28px] leading-9 lg:leading-10 font-extrabold max-w-[500px]">
                        Supercharge your business with the all-powerful{" "}
                        <span className="text-lightBlue">Payment Gateway</span>
                    </h3>


                    <ul className="space-y-2">
                        {checkListItems.map((item,index) =>(
                        <li key={index} className="font-mullish flex items-center space-x-2">
                            <i className="fa-solid fa-check text-greenLight"></i>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-row flex-wrap items-center gap-4">
                        <button className="bg-lightBlue w-fit text-white py-[14px] px-[18px] rounded-md font-mullish font-bold hover:bg-lightBlue500 transition-all duration-200">
                            Sign Up Now <i className="fa-solid fa-arrow-right"></i>
                        </button>

                        <div className="space-x-2">
                            <a href="#" className="font-mullish text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                            <i className="fa-solid fa-angle-right w-5 h-5 text-lightBlue500 group-hover:text-grayBlue transition-all duration-200" />
                        </div>
                    </div>
                </div>

                <img src="/Images/payment-suite.png" alt="" className="hidden lg:block w-[52%] max-w-[600px] absolute right-0 bottom-0"/>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative w-11/12 max-w-[1080px] mx-auto pt-6">
                {cards.map((card, index) =>(
                    <FeatureCard key={index} {...card} />
                ))}
            </div>
        </section>
    );
}

export default FeatureSection1;
