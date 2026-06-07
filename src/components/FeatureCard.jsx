function FeatureCard({title, icon, description, fillColor = "#fff", titleColor = "text-deepBlueHead"}){
    return (
        <div className="featureCard w-full min-h-[15rem] relative">
            
            {/* icon */}
            <img 
                src={icon} 
                alt="" 
                className="featureCardIcon bg-lightBlue absolute right-3 top-3 w-12 h-12 rounded-full z-[5] transition-all duration-200"
            />

            <svg
                width="443"
                height="320"
                viewBox="0 0 443 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="featureCardSVG featureCardBox stroke-1 stroke-[#818597] h-full w-full absolute z-[10] transition-all duration-200"
                style={{ strokeOpacity: 0.15 }}>

                <path
                d="M3 0.5H308.417C308.904 0.500006 309.38 0.642345 309.787
                    0.90918L441.183 87.0293C441.888 87.4913 442.312 88.2783 442.312
                    89.1211V316.5C442.312 317.881 441.193 319 439.812 319H3C1.61929
                    319 0.5 317.881 0.5 316.5V3C0.500005 1.61929 1.61929 0.5 3 0.5Z"
                fill={fillColor} />
            </svg>

            {/* Card Content - title description link */}
            <div className="z-[100] absolute w-full h-full flex flex-col justify-between pl-5 py-6 pr-8">
                <div>
                    <h3 className ={`font-mullish ${titleColor} leading-[1.2] text-[1.37rem] font-extrabold`}>
                        {title}
                    </h3>
                    <p className="font-mullish text-grayText mt-6">{description}</p>
                </div>

                 <div className="space-x-2">
                    <a href="#" className="font-mullish text-lightBlue500 transition-all duration-200">
                        Know More
                    </a>
                    <i className="fa-solid fa-angle-right w-5 h-5 text-lightBlue500 transition-all duration-200"></i>
                </div>
            </div>
        </div>
    );
}

export default FeatureCard;