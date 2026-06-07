import FooterLinks from "./FooterLinks";

function Footer(){
    return (
        <section style={{background: "linear-gradient(to right, #eef9fe, #edf7ff)"}} className="-mt-[300px] font-mullish">
            <div className="pb-10 pt-[350px] w-11/12 max-w-[1080px] mx-auto flex space-x-4 flex-row justify-between">

                <div className="flex flex-col max-w-[260px]">
                    <img src="/Images/logo-dark.svg" loading="lazy" width="120px" height="24px" />
                    <p className="text-sm text-grayText my-3">
                        Razorpay is the only payments solution in India that allows
                        businesses to accept, process and disburse payments with its product
                        suite. It gives you access to all payment modes including credit
                        card, debit card, netbanking, UPI and popular wallets including
                        JioMoney, Mobikwik, Airtel Money, FreeCharge, Ola Money and PayZapp.
                    </p>

                    <p className="text-sm text-grayText my-3">
                        RazorpayX supercharges your business banking experience, bringing
                        effectiveness, efficiency, and excellence to all financial
                        processes. With RazorpayX, businesses can get access to
                        fully-functional current accounts, supercharge their payouts and
                        automate payroll compliance.
                    </p>

                    <p className="text-sm text-grayText my-3">
                        Manage your marketplace, automate bank transfers, collect recurring
                        payments, share invoices with customers and avail working capital
                        loans - all from a single platform. Fast forward your business with
                        Razorpay.
                    </p>

                    <p className="text-[0.625rem] text-grayText my-3">
                        Disclaimer: The RazorpayX powered Current Account and VISA corporate
                        credit card are provided by RBI licensed banks. Your RazorpayX
                        powered account is provided by our partner bank, in accordance with
                        RBI regulations. RazorpayX itself is not a bank and doesn't hold or
                        claim to hold a banking license.
                    </p>

                    <p className="uppercase font-bold text-gray2">
                        Subscribe to our newsletter
                    </p>

                    <form className="relative bg-white w-[260px] mt-2 mb-4">
                        <input 
                            placeholder="Your email address"
                            className="pr-16 border-gray-300 outline-lightBlue focus:outline-lightBlue placeholder:text-sm py-2 px-4 border rounded-sm transition-all duration-200"
                        />

                        <button
                            className="h-[90%] bg-white absolute right-[1.5px] top-1/2 -translate-y-1/2 z-10 text-sm font-bold text-lightBlue300 flex rounded-sm items-center hover:text-lightBlue500 transition-all duration-200">
                            Subscribe {" "} <i className="fa-solid fa-arrow-right ml-3 text-[14px] gap-2" />
                        </button>
                    </form>

                    <div className="flex items-start space-x-4">
                        <img src="/Images/footer-certificate-1.png" loading="lazy" width="92" height="40" class="cursor-pointer"/>
                        <img src="/Images/footer-certificate-2.jpg" loading="lazy" width="122" height="80" class="cursor-pointer"/>
                    </div>
                </div>

                <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:space-x-4 justify-between">
                    <div className="flex flex-row gap-8">
                        {FooterLinks.map((column,colIndex) => (
                            <div key={colIndex} className="flex flex-col space-y-6">
                                {column.sections.map((section, secIndex) =>(
                                    <div key={secIndex}>
                                        <p className="uppercase font-bold text-gray2 mb-1">{section.Heading}</p>
                                        <ul className="space-y-2">
                                            {section.Items.map((item,index) =>(
                                               <li key={index}>
                                                    <a href="#"
                                                    className="font-medium text-lightBlue500 hover:text-grayBlue transition-all duration-200">
                                                        {item.label}
                                                        {item.badge && (
                                                            <span
                                                                className="text-white uppercase bg-green-500 rounded-sm text-xs font-bold p-1">
                                                                {item.badge}
                                                            </span>
                                                        )}
                                                    </a>
                                                </li> 
                                            ))} 
                                        </ul>
                                    </div>
                                ))}
                                {colIndex ===2 && (
                                    <div>
                                        <p className="uppercase font-bold text-gray2 mb-1 mt-6">FIND US ONLINE</p>
                                        <ul className="flex space-x-4 items-center mt-4">
                                            <li className="flex flex-row cursor-pointer gap-6">
                                                <li><a href="#"><img src="/Images/facebook-icon.svg" width="24" height="24" loading="lazy"/></a></li>
                                                <li><a href="#"><img src="/Images/twitter-icon.svg" width="24" height="24" loading="lazy"/></a></li>
                                                <li><a href="#"><img src="/Images/instagram-icon.svg" width="24" height="24" loading="lazy"/></a></li>
                                                <li><a href="#"><img src="/Images/github-icon.svg" width="24" height="24" loading="lazy"/></a></li>
                                                <li><a href="#"><img src="/Images/linkedin-icon.svg" width="24" height="24" loading="lazy"/></a></li>
                                            </li>
                                        </ul>

                                        <div className="flex flex-col gap-3">
                                            <p className="uppercase font-bold text-gray2 mb-1 mt-4">REGD. OFFICE ADDRESS</p>
                                            <p class="text-sm">
                                                Razorpay Software Private Limited, <br />
                                                1st Floor, SJR Cyber,<br />
                                                22 Laskar Hosur Road, Adugodi, <br />
                                                Bengaluru, 560030,<br />
                                                Karnataka, India <br />
                                                CIN: U72200KA2013PTC097389
                                            </p>

                                            <div className="flex flex-col">
                                                <p className="text-sm">© Razorpay 2022</p>
                                                <p className="text-sm">All Rights Reserved</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer;