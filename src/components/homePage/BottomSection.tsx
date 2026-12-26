
const BottomSection = () => {
    return (
        <div className="flex flex-col-reverse overflow-hidden rounded-2xl w-full bg-white shadow-[0px_4px_16px_rgba(17,17,26,0.1),0px_8px_24px_rgba(17,17,26,0.1)] md:flex-row">
            <div className="w-full p-6 sm:p-8 md:w-[45%] lg:w-[35%] lg:p-10 flex flex-col justify-center">
                <h1 className="font-bold font-heading text-3xl sm:text-4xl lg:text-5xl text-[#41281A]">
                    Share your space with the world.
                </h1>

                <p className="text-[#41281A] opacity-90 font-medium pt-4 text-sm sm:text-base">
                    Turn your property into income and host travelers from around the globe.
                </p>

                <button className="mt-5 w-fit px-8 sm:px-10 py-3 rounded-3xl font-bold bg-[#f64e11] text-white font-body cursor-pointer hover:bg-[#d9430d] active:scale-95 transition">
                    Become a host
                </button>
            </div>

            <div className="w-full h-56 sm:h-72 md:w-[55%] md:h-auto lg:w-[65%]">
                <img
                    className="h-full w-full object-cover  rounded-tl-full rounded-tr-2xl rounded-bl-2xl md:rounded-tl-full md:rounded-tr-none md:rounded-bl-2xl"
                    src="/images/homepage/bottom.png"
                    alt="Beautiful property for hosting"
                />
            </div>
        </div>
    );
};

export default BottomSection;
