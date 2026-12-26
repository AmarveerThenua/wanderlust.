import {
    MapPin,
    CalendarDays,
    Users,
    Search,
} from "lucide-react";

const Form1 = () => {
    return (
        <form
            onSubmit={(e) => e.preventDefault()}
            className="hidden md:block mt-8 w-full max-w-5xl bg-[#FFFDF9] rounded-full p-2 shadow-2xl"
        >
            <div className="flex items-center">

                <div className="flex items-center gap-3 px-3 py-3 flex-[1.4] border-r border-[#E8DED3] min-w-0">
                    <MapPin className="text-[#B96F50] shrink-0" size={21} />
                    <div className="flex flex-col flex-1 min-w-0">
                        <label htmlFor="destination" className="text-xs font-bold text-[#292824]">
                            Where
                        </label>
                        <input
                            id="destination"
                            type="text"
                            placeholder="Search destinations"
                            className="w-full bg-transparent outline-none text-sm text-[#292824] placeholder:text-[#9B948B] mt-1"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3 px-3 py-3 flex-1 border-r border-[#E8DED3] min-w-0">
                    <CalendarDays className="text-[#B96F50] shrink-0" size={20} />
                    <div className="flex flex-col flex-1 min-w-0">
                        <label htmlFor="checkin" className="text-xs font-bold text-[#292824]">
                            Check in
                        </label>
                        <input
                            id="checkin"
                            type="date"
                            className="w-full min-w-0 bg-transparent outline-none text-xs text-[#756D64] mt-1"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3 px-3 py-3 flex-1 border-r border-[#E8DED3] min-w-0">
                    <CalendarDays className="text-[#B96F50] shrink-0" size={20} />
                    <div className="flex flex-col flex-1 min-w-0">
                        <label htmlFor="checkout" className="text-xs font-bold text-[#292824]">
                            Check out
                        </label>
                        <input
                            id="checkout"
                            type="date"
                            className="w-full min-w-0 bg-transparent outline-none text-xs text-[#756D64] mt-1"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3 px-3 py-3 flex-1 min-w-0">
                    <Users className="text-[#B96F50] shrink-0" size={21} />
                    <div className="flex flex-col flex-1 min-w-0">
                        <label htmlFor="guests" className="text-xs font-bold text-[#292824]">
                            Guests
                        </label>
                        <select
                            id="guests"
                            defaultValue="2"
                            className="w-full bg-transparent outline-none text-sm text-[#756D64] mt-1"
                        >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5">5+ Guests</option>
                        </select>
                    </div>
                </div>

                <div className="px-1">
                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B96F50] hover:bg-[#a45d40] text-white font-body font-semibold transition active:scale-95"
                    >
                        <Search size={18} />
                        Search
                    </button>
                </div>

            </div>
        </form>
    )
}

export default Form1