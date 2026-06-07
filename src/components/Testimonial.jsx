import { useState } from "react";

const dots = [0,1,2,3,4,5];
function Testimonial(){
    const [activeDot, setActiveDot] = useState(0)
    return (
        <section className="relative">
            <div className="w-11/12 max-w-[1300px] mx-auto relative py-20">
                <img src="/Images/feature-section1-dottedrows.png" alt="" className="absolute w-[200px] top-[8rem] left-[2rem] -z-10" />
                <h2 className="font-extrabold text-2xl text-deepBlueHead text-center my-4">An Experience <br /> People Love to Talk About</h2>
                <div className="w-6 h-1 bg-greenLight mx-auto" />

                <button className="absolute w-[100px] h-[100px] bg-[#f4f8ff] rounded-full left-0 top-1/2 flex justify-center items-center">
                    <div className="absolute w-[65%] h-[65%] bg-[#f4f8ff] rounded-full flex justify-center items-center mix-blend-multiply">
                        <i class="fa-solid fa-angle-right stroke-[5px] w-6 text-gray-400 rotate-180" />
                    </div>
                </button>

                <button className="absolute w-[100px] h-[100px] bg-[#f4f8ff] rounded-full right-0 top-1/2 flex justify-center items-center">
                    <div className="absolute w-[65%] h-[65%] bg-[#f4f8ff] rounded-full flex justify-center items-center mix-blend-multiply">
                        <i class="fa-solid fa-angle-right stroke-[5px] w-6 text-gray-400" />
                    </div>
                </button>

                <div className="flex flex-row max-w-[960px] items-center mx-auto my-20 space-x-[10rem]">
                    <img src="/Images/testimonial.jpg" alt="testimonial" width="320px" height="320px" className="rounded-xl" />
                    <div className="max-w-[400px]">
                        <p className="font-mullish text-3xl font-extralight opacity-50">Readymade Closed Wallet Solution for Quick Refunds</p>
                        <a href="#" class="text-grayText italic underline">Learn More</a>
                        <h3 className="font-mullish font-extrabold text-2xl">Lorem Ipsum</h3>
                        <p className="font-mullish font-medium">CEO, XYZ Engineering Company</p>
                        <img src="./Images/fake-company-logo.png" alt="testimonial" width="80px" height="40px" />
                    </div>
                </div>

                <div className="flex flex-row justify-center mx-auto space-x-2">
                    {dots.map((dot, index) =>(
                        <div 
                        key={index}
                        onClick={() => setActiveDot(index)}
                        className={`h-[10px] w-[10px] rounded-full cursor-pointer 
                        ${activeDot === index ? "bg-lightBlue300" : "bg-gray-300"} `}>
                        </div> 
                    ))}
                </div>
            </div> 
        </section>
    )
}

export default Testimonial;