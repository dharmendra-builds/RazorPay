import { useState } from "react";

const navLinks = [
    {label: "Payments", href: "#"},
    {label: "Banking", href: "#"},
    {label: "Corporate Card", href: "#"},
    {label: "Payroll", href: "#"},
    {label: "Resources", href: "#"},
    {label: "Support", href: "#"},
    {label: "Pricing", href: "#"},
];

function Navbar(){
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-deepBlue relative z-50">
        <div className="w-11/12 max-w-[1080px] mx-auto flex items-center justify-between">
            {/* logo */}
            <a href="/" className="py-5 xl:py-7 xl:pr-7">
                <img src="/Images/logo.svg" width="125" height="30" alt="Razorpay" />
            </a>

            {/* Desktop navlinks */}
            <ul className="hidden xl:flex items-center gap-5">
                {navLinks.map((link, index) =>(
                    <li key={index} className="text-white font-mullish text-sm py-7 hover:text-lightBlue cursor-pointer whitespace-nowrap">
                        <a href={link.href}>{link.label}</a>
                    </li>
                ))}

                {/* Buttons */}
                <li className="flex gap-4 items-center">
                    <img src="/Images/india-flag.svg" alt="India" width="28px" height="20px"/>
                    <button className="py-3 px-5 text-white border border-lightBlue rounded-md text-sm font-bold font-mullish">
                        Log in
                    </button>
                    <button className="py-3 px-4 text-lightBlue300 font-bold rounded-md text-sm border bg-white font-mullish">
                        Sign Up <i className="fa-solid fa-arrow-right"></i>
                    </button>
                </li>
            </ul>

            {/* Mobile hamburger */}
            <button
                className="xl:hidden text-white text-2xl py-5 px-2"
                onClick={() => setOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={open}>
                <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`}></i>
            </button>
        </div>

        {/* Mobile menu panel */}
        {open && (
            <div className="xl:hidden border-t border-white/10">
                <ul className="w-11/12 max-w-[1080px] mx-auto flex flex-col py-2">
                    {navLinks.map((link, index) =>(
                        <li key={index} className="text-white font-mullish py-3 hover:text-lightBlue cursor-pointer border-b border-white/5">
                            <a href={link.href} className="block">{link.label}</a>
                        </li>
                    ))}

                    <li className="flex flex-wrap gap-4 items-center pt-5 pb-3">
                        <img src="/Images/india-flag.svg" alt="India" width="28px" height="20px"/>
                        <button className="py-3 px-5 text-white border border-lightBlue rounded-md text-sm font-bold font-mullish">
                            Log in
                        </button>
                        <button className="py-3 px-4 text-lightBlue300 font-bold rounded-md text-sm border bg-white font-mullish">
                            Sign Up <i className="fa-solid fa-arrow-right"></i>
                        </button>
                    </li>
                </ul>
            </div>
        )}
    </nav>
  )
}

export default Navbar;
