import { MdCopyright } from "react-icons/md";
import { NavLink } from "react-router-dom";
import {
    BsTwitterX,
    BsInstagram,
    BsYoutube,
    BsGithub
} from "react-icons/bs";

const Footer = () => {
    const navlinkes = [
        { name: "About", to: "/" },
        { name: "Help Center", to: "/" },
        { name: "Privacy", to: "/" },
        { name: "Terms", to: "/" },
    ];

    const socialMedia = [
        { name: "Instagram", logo: <BsInstagram />, src: "https://www.instagram.com/" },
        { name: "YouTube", logo: <BsYoutube />, src: "https://www.youtube.com/" },
        { name: "GitHub", logo: <BsGithub />, src: "https://github.com/" },
        { name: "Twitter X", logo: <BsTwitterX />, src: "https://x.com/" },
    ];

    return (
        <footer className="bg-[#F9ECE2] py-10 px-3 sm:px-5 md:px-8 lg:px-12">
            <div className="flex flex-col gap-6 border-y border-gray-700/30 py-5 md:flex-row md:items-center md:justify-between">

                <div className="flex flex-col gap-2 text-center md:text-left">
                    <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#f64e11]">
                        Wanderlust
                    </h1>
                    <p className="text-gray-600 font-medium">
                        Explore. Book. Belong
                    </p>
                </div>

                <div className="hidden md:flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-5">
                    {navlinkes.map((link) => (
                        <div
                            key={link.name}
                            className="hover:text-[#f63e11] font-medium transition-all duration-200"
                        >
                            <NavLink
                                className="text-base md:text-xl whitespace-nowrap"
                                to={link.to}
                            >
                                {link.name}
                            </NavLink>
                        </div>
                    ))}
                </div>

                <div className="flex items-start justify-between px-5 sm:px-3 md:hidden">

                    <div className="flex flex-col items-start gap-3">
                        {navlinkes.map((link) => (
                            <NavLink
                                key={link.name}
                                className="text-base font-medium hover:text-[#f63e11] transition-all duration-200 whitespace-nowrap"
                                to={link.to}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    <div className="hidden sm:flex items-center justify-evenly h-35 w-40 shrink-0 border-x border-[#b96f50bd] px-3">
                        <p className="flex h-full flex-col justify-evenly font-heading font-semibold text-sm text-[#41281A] text-center">
                            <span>Discover places.</span>
                            <span>Create memories.</span>
                            <span>Travel freely.</span>
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-5">
                        {socialMedia.map((social) => (
                            <a
                                key={social.name}
                                href={social.src}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                className="text-2xl hover:text-[#f63e11] transition-all duration-200"
                            >
                                {social.logo}
                            </a>
                        ))}
                    </div>

                </div>

                <div className="hidden md:flex items-center gap-5">
                    {socialMedia.map((social) => (
                        <a
                            key={social.name}
                            href={social.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            className="text-3xl hover:text-[#f63e11] transition-all duration-200"
                        >
                            {social.logo}
                        </a>
                    ))}
                </div>

            </div>
            <div className="flex items-center gap-1 justify-center pt-2 md:text-xl font-body text-gray-600">
                <MdCopyright />
                <p>2026 Wanderlust. All rights reserved</p>
            </div>
        </footer >
    );
};

export default Footer;
