import Footer from "../components/common/Footer";
import BottomSection from "../components/homePage/BottomSection";
import Form1 from "../components/homePage/Form1";
import Form2 from "../components/homePage/Form2";
import Navbar from "../components/homePage/Navbar";
import Section3 from "../components/homePage/Section3";
import { motion } from "motion/react"


const HomePage = () => {

    const categoris = [
        {
            name: "Mountains",
            src: "https://www.svgrepo.com/show/476991/mountain-1.svg"
        },
        {
            name: "Beach",
            src: "https://static.vecteezy.com/system/resources/previews/011/442/832/large_2x/hand-lettering-summer-with-illustration-beach-free-vector.jpg"
        },
        {
            name: "Cabins",
            src: "https://img.magnific.com/free-vector/camping-travel-vacations_24877-52284.jpg?t=st=1798221704~exp=1798225304~hmac=3b8b00a8427b4f28c75f1f6349c07896bdcfb072d6fa28f35e18e32ecbcc4e4b&w=1480"
        }, {
            name: "Cities",
            src: "https://img.magnific.com/free-vector/dark-skyline-metropolis-building-silhouette-with-reflection-effect_1017-56187.jpg?semt=ais_hybrid&w=740&q=80"
        }, {
            name: "Luxury",
            src: "https://cdn.iconscout.com/icon/premium/png-256-thumb/luxury-home-icon-svg-download-png-11003041.png?f=webp&w=128"
        }, {
            name: "Unique Stays",
            src: "https://pariscorp.com/wp-content/uploads/2020/08/00602-Craft.jpg"
        }
    ]
    return (
        <div className="min-h-screen bg-[#F9ECE2]  ">

            <Navbar />

            <main className="px-3 sm:px-5 md:px-8 lg:px-12 pb-10 ">
                <section className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-white shadow-[0px_4px_16px_rgba(17,17,26,0.1),0px_8px_24px_rgba(17,17,26,0.1)]">
                    <img
                        className="w-full h-130 sm:h-145 md:h-155 lg:h-170 object-cover pointer-events-none"
                        src="/images/homepage/hero.jpg"
                        alt="Beautiful travel destination"
                    />

                    <div className="absolute inset-0 bg-linear-to-r from-black/45 via-black/10 to-transparent" />

                    <div className="absolute inset-0 flex flex-col justify-start pt-14 sm:pt-20 md:pt-24 lg:pt-28 px-5 sm:px-8 md:px-12 lg:px-16">
                        <div>
                            <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-white leading-tight">
                                Find your place
                                <br />
                                in the world.
                            </h1>

                            <p className="font-body font-medium text-sm sm:text-base md:text-xl text-white/90 mt-4">
                                Discover unique stays and
                                <br />
                                unforgettable experiences.
                            </p>
                        </div>

                        <Form1 />
                    </div>
                </section>

                <div className="md:hidden px-1 mt-3 relative z-10">
                    <Form2 />
                </div>
            </main>
            <section className="section2 px-3  pb-10">
                <div className="md:flex ">
                    <div className="md:border-r md:border-[#b96f50bd] w-full md:w-[20%]">
                        <h1 className="font-heading font-bold text-4xl text-center md:text-3xl md:text-start md:pl-3">Explore <br />by category</h1>
                        <p className="font-poppins text-gray-700 pt-3 text-center pb-3 md:text-start md:pl-3">Find the perfct stay <br /> for you next adventure.</p>
                    </div>

                    <div className="grid grid-cols-3 gap-5 md:flex md:justify-evenly md:pl-2 w-full">

                        {categoris.map((data) => (

                            <motion.div

                                initial={{ opacity: 0, x: 100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{
                                    duration: 0.7,
                                    ease: "easeOut"
                                }}
                                key={data.src} className="flex flex-col items-center gap-2 whitespace-nowrap">
                                <img className="h-20 rounded-full"
                                    src={data.src} alt={data.name} />
                                <p>{data.name}</p>
                            </motion.div>
                        ))}


                    </div>
                </div>
            </section>
            <section className="section3 px-3 lg:px-10 pb-10">
                <Section3 />
            </section>

            <motion.section

                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="section4 p-10">
                <BottomSection />
            </motion.section>

            <Footer/>
        </div>
    );
};

export default HomePage;
