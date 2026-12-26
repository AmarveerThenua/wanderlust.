
import { motion } from "motion/react";
import { IoLocationOutline, IoStar } from "react-icons/io5";

const Section3 = () => {
    const listings = [
        {
            img: "/images/homepage/listing1.jpg",
            title: "Tropical Villa",
            location: "Goa",
            rate: "8500",
            review: "4.8 (124 reviews)"
        },
        {
            img: "/images/homepage/listing2.jpg",
            title: "Mountain Retreat",
            location: "Manali",
            rate: "6500",
            review: "4.9 (98 reviews)"
        },
        {
            img: "/images/homepage/listing3.jpg",
            title: "Luxury Pool Villa",
            location: "Lonavala",
            rate: "12000",
            review: "4.9 (156 reviews)"
        }
    ];

    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8 lg:gap-10 "
        >
            <div className="w-full text-center md:w-[20%] md:shrink-0 md:text-left">
                <h1 className="font-heading font-semibold text-3xl lg:text-4xl">
                    Featured <br className="hidden md:block" />
                    properties
                </h1>

                <p className="font-poppins pt-2 text-sm text-gray-600">
                    Handpicked stays <br className="hidden md:block" />
                    for you
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 flex-1 min-w-0">
                {listings.map((list) => (
                    <motion.div
                        key={list.img}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0px_4px_16px_rgba(17,17,26,0.1),0px_8px_24px_rgba(17,17,26,0.1)]"
                    >
                        <img
                            className="w-full h-52 sm:h-44 lg:h-48 xl:h-52 object-cover"
                            src={list.img}
                            alt={list.title}
                        />

                        <div className="flex flex-col gap-2 p-3">
                            <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                    <h2 className="font-poppins font-semibold text-sm sm:text-base truncate">
                                        {list.title}
                                    </h2>

                                    <div className="flex items-center gap-1 mt-1 text-gray-600">
                                        <IoLocationOutline className="shrink-0" />
                                        <p className="font-body text-sm">
                                            {list.location}
                                        </p>
                                    </div>
                                </div>

                                <div className="shrink-0 text-right">
                                    <h2 className="text-sm font-bold whitespace-nowrap">
                                        ₹{list.rate}
                                        <span className="font-medium text-xs text-gray-600">
                                            /night
                                        </span>
                                    </h2>

                                    <div className="flex items-center justify-end gap-1 mt-1">
                                        <IoStar className="shrink-0 text-[#ED8329]" />
                                        <p className="text-xs whitespace-nowrap text-gray-600">
                                            {list.review}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
};

export default Section3;
