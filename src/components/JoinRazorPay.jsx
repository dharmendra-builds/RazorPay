function JoinRazorPay(){
    return (
        <section className="bg-[#f5f8fe] relative pt-40 pb-12 -mt-[200px] -z-10">
            <div className="flex flex-row w-11/12 max-w-[1080px] mx-auto relative">
                <div className="flex flex-col relative justify-center max-w-[calc(100%-500px)]">
                    <h2 className="font-bold text-2xl text-deepBlueHead">
                        Join the 50,00,000+ businesses using RazorPay
                    </h2>
                    <div className="w-6 h-1 bg-greenLight mb-10 my-4"></div>

                    <p className="font-mullish opacity-80">
                        We make it easier for you to focus on building great products while we work on simplifying your payments. 
                       Became one of us by joining thousands of our happy users and simplify the online payment experience for your customers.
                    </p>

                    <p className="font-mullish mt-6 opacity-80">
                        Focus on your business while we handle the complexities of payments for you.
                    </p>
                </div>

                <div className="h-[500px] w-[500px] relative overflow-y-hidden">
                    <div style={{ background: "linear-gradient(180deg, #f4f8ff, #fff0)" }}
                    className="absolute w-full h-[150px] top-0 z-50"></div>

                    <img src="./Images/comanies.png" alt="" class="absolute companiesList " />

                    <div style={{ background: "linear-gradient(0deg, #f4f8ff, #fff0)" }}
                    className="absolute w-full h-[150px] bottom-0 z-50"></div>

                </div>
            </div>
        </section>
    )
}

export default JoinRazorPay;