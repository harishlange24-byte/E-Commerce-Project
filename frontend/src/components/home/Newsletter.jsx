import { useState } from "react";

const Newsletter = () => {

    const [email, setEmail] = useState("");

    const subscribeHandler = (e) => {
        e.preventDefault();

        alert(`Subscribed with ${email}`);

        setEmail("");
    };

    return (
        <section className="py-24 bg-gradient-to-r from-[#440101] via-[#6C0102] to-[#E22227]">

            <div className="max-w-5xl mx-auto px-6">

                <div className="bg-white rounded-[40px] shadow-2xl p-12">

                    <div className="text-center">

                        <p className="uppercase tracking-[5px] text-[#E22227] font-semibold">
                            Join Our Community
                        </p>

                        <h2 className="text-5xl font-black text-[#222B31] mt-4">
                            Get Exclusive Offers
                        </h2>

                        <p className="text-gray-500 mt-6 text-lg max-w-2xl mx-auto">
                            Subscribe to receive exclusive collections,
                            premium fashion updates and members-only offers.
                        </p>

                    </div>

                    <form
                        onSubmit={subscribeHandler}
                        className="mt-12 flex flex-col md:flex-row gap-5"
                    >

                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="
                            flex-1
                            px-7
                            py-5
                            rounded-full
                            border
                            border-gray-300
                            outline-none
                            focus:border-[#E22227]
                            text-lg
                            "
                        />

                        <button
                            className="
                            px-12
                            py-5
                            rounded-full
                            bg-[#E22227]
                            text-white
                            font-bold
                            hover:bg-[#C7080C]
                            transition
                            duration-300
                            hover:scale-105
                            "
                        >
                            Subscribe
                        </button>

                    </form>

                </div>

            </div>

        </section>
    );
};

export default Newsletter;