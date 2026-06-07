const navLinks = [
    {label: "Payments", href: "#"},
    {label: "Banking", href: "#"},
    {label: "Corporate Card", href: "#"},
    {label: "Payroll", href: "#"},
    {label: "Resources", href: "#"},
    {label: "Supoort", href: "#"},
    {label: "Pricing", href: "#"},
];

function Navbar(){
  return (
    <nav className="bg-deepBlue">
        <div className="w-[1080px] mx-auto flex items-center justify-between">
            {/* logo */}
            <a href="/" className="py-7 pr-7">
                <img src="/Images/logo.svg" width="125" height="30" alt="Razorpay" />
            </a>

            {/* navlinks */}
            <ul className="flex space-x-6">
                {navLinks.map((link, index) =>(
                    <li key={index} className="text-white font-mullish py-7 hover:text-lightBlue cursor-pointer">
                        <a href={link.href}>{link.label}</a>
                    </li>
                ))}

                {/* Buttons */}
                <div className="flex space-x-4 items-center">
                    <img src="/Images/india-flag.svg" alt="India" width="28px" height="20px"/>
                    <button className="py-3 px-5 text-white border border-lightBlue rounded-md text-sm font-bold font-mullish">
                        Log in
                    </button>
                    <button className="py-3 px-4 text-lightBlue300 font-bold rounded-md text-sm border bg-white font-mullish">
                        Sign Up <i className="fa-solid fa-arrow-right"></i>
                    </button>
                </div>

                
            </ul>
        </div>

    </nav>
  )
}


export default Navbar;