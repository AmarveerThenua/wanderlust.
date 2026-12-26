import {
    MapPin,
    CalendarDays,
    Users,
    Search,
} from "lucide-react";
const Form2 = () => {
    return (
        <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-[#FFFDF9] rounded-2xl p-5 shadow-xl border border-[#E9DFD1]"
        >
            <h2 className="font-heading text-2xl font-semibold text-[#292824] mb-5">
                Find your stay
            </h2>

            <div className="space-y-4">
                <div>
                    <label htmlFor="mobile-destination" className="block text-sm font-semibold text-[#292824] mb-2">
                        Where are you going?
                    </label>

                    <div className="flex items-center gap-3 border border-[#E8DED3] rounded-xl px-3 py-3">
                        <MapPin size={19} className="text-[#B96F50] shrink-0" />
                        <input
                            id="mobile-destination"
                            type="text"
                            placeholder="Search destinations"
                            className="w-full min-w-0 bg-transparent outline-none text-sm text-[#292824]"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="min-w-0">
                        <label htmlFor="mobile-checkin" className="block text-sm font-semibold text-[#292824] mb-2">
                            Check in
                        </label>

                        <div className="flex items-center gap-2 border border-[#E8DED3] rounded-xl px-2 py-3 min-w-0">
                            <CalendarDays size={17} className="text-[#B96F50] shrink-0" />
                            <input
                                id="mobile-checkin"
                                type="date"
                                className="w-full min-w-0 max-w-full bg-transparent outline-none text-xs text-[#756D64]"
                            />
                        </div>
                    </div>

                    <div className="min-w-0">
                        <label htmlFor="mobile-checkout" className="block text-sm font-semibold text-[#292824] mb-2">
                            Check out
                        </label>

                        <div className="flex items-center gap-2 border border-[#E8DED3] rounded-xl px-2 py-3 min-w-0">
                            <CalendarDays size={17} className="text-[#B96F50] shrink-0" />
                            <input
                                id="mobile-checkout"
                                type="date"
                                className="w-full min-w-0 max-w-full bg-transparent outline-none text-xs text-[#756D64]"
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <label htmlFor="mobile-guests" className="block text-sm font-semibold text-[#292824] mb-2">
                        Guests
                    </label>

                    <div className="flex items-center gap-3 border border-[#E8DED3] rounded-xl px-3 py-3">
                        <Users size={19} className="text-[#B96F50] shrink-0" />

                        <select
                            id="mobile-guests"
                            defaultValue="2"
                            className="w-full bg-transparent outline-none text-sm text-[#756D64]"
                        >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5">5+ Guests</option>
                        </select>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#B96F50] hover:bg-[#a45d40] text-white font-body font-semibold transition active:scale-95"
                >
                    <Search size={19} />
                    Search Stays
                </button>
            </div>
        </form>
    )
}

export default Form2