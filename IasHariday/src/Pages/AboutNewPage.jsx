import React from "react";
import aboutUsNewImage from "../assets/Images/AboutUs.jpg";


const coreValues = [
    {
        title: "Integrity",
        description:
            "We believe in honesty, ethical values, and responsible actions that build trust and shape strong character.",
    },
    {
        title: "Awareness",
        description:
            "We encourage conscious learning, self-reflection, and a deeper understanding of oneself and society.",
    },
    {
        title: "Consistency",
        description:
            "Small efforts repeated daily create extraordinary results. Consistency is the foundation of achievement.",
    },
    {
        title: "Excellence",
        description:
            "We strive for excellence in learning, thinking, and leadership to help aspirants realize their highest potential.",
    },
];

const highlights = [
    {
        title: "Expert Faculty & Personalized Mentorship",
        description:
            "Learn from experienced educators who guide you personally through every stage of your preparation.",
    },
    {
        title: "Comprehensive UPSC Preparation",
        description:
            "Structured courses covering Prelims, Mains, and Interview with integrated strategy for all exams.",
    },
    {
        title: "Daily Current Affairs & Answer Writing Practice",
        description:
            "Stay updated and sharpen your writing skills with daily practice sessions and expert feedback.",
    },
    {
        title: "Regular Mock Tests & Performance Analysis",
        description:
            "Evaluate your progress through frequent tests and detailed performance insights.",
    },
    {
        title: "Student-Centric Learning Environment",
        description:
            "A supportive atmosphere that encourages collaboration, discipline, and growth.",
    },
    {
        title: "Focus on Discipline, Consistency & Strategy",
        description:
            "Build habits and strategies that ensure long-term success in your civil services journey.",
    },
];




const AboutNewPage = () => {
    return (
        <div className="bg-[#FDF6EC] py-8 px-4 md:px-10 lg:px-16">

            <div className="mx-auto flex flex-col lg:flex-row-reverse items-center gap-12">
                {/* LEFT IMAGE */}
                <div className="w-full lg:w-1/2 relative">
                    <div className="rounded-2xl overflow-hidden shadow-md h-[350px] md:h-[400px] lg:h-[550px] xl:h-[570px]">
                        <img
                            src={aboutUsNewImage}
                            alt="About Hriday IAS"
                            className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                        />
                    </div>

                    {/* decorative glow */}
                    <div className="absolute -inset-2 bg-[#6B0F0F]/10 blur-3xl rounded-3xl -z-10"></div>
                </div>

                {/* RIGHT CONTENT */}
                <div className="w-full lg:w-1/2">

                    {/* TITLE */}
                    <h2 className="text-xl md:text-[33px] font-bold text-black leading-tight ">
                        Welcome to <span className="text-[#802426]">Hriday IAS</span>
                    </h2>

                    {/* ABOUT CONTENT */}

                    <div className="">
                        <div className=" text-black">
                            <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-black font-serif mt-2">
                                "In the garden of life, one flower blooms above all others - the flower of awareness". At Hriday IAS, we nurture this flower, cultivating awareness, intelligence and compassion in every aspirant. Inspired by the wisdom of <span className="text-[#6B0F31] font-bold underline">Osho</span> <span className="text-black font-bold">and</span> <span className="text-[#6B0F31] font-bold underline">Buddha</span>  , we recognize that 'the ultimate source of all anxiety is the fear of the unknown.' Our approach to UPSC preparation is not just about acquiring knowledge but about transforming ourselves, embracing the unknown and discovering our true potential.
                            </p>

                            <h3 className="text-xl md:text-2xl lg:text-[27px] leading-relaxed text-black font-serif font-semibold mt-3 mb-1">
                                Join us on this journey
                            </h3>

                            <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-black font-serif">
                                At Hriday IAS, we invite you to embark on a path of self-discovery, intellectual growth and civic responsibility. Together, let us explore the depths of human knowledge and emerge as leaders who will shape the future of our nation with awareness, compassion and courage.
                            </p>
                        </div>
                    </div>




                    {/* DIRECTOR CARD */}
                    <div className="mt-4 p-4 rounded-xl border-l-4 border-[#6B0F0F]">
                        <p className="text-base text-gray-900 mb-1">Warm Regards</p>
                        <p className="text-xl font-bold text-[#6B0F0F] mb-1">
                            Miss Ruksana Khatak
                        </p>
                        <p className="text-gray-900">
                            Founder & Director : Hriday IAS
                        </p>
                    </div>

                </div>
            </div>
            {/* OUR CORE VALUES */}
            <div className=" mx-auto mt-8">

                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-[#6B0F0F]">
                        Our Core Values
                    </h2>

                    <p className="text-[#7C5A4F] mt-1 max-w-2xl mx-auto">
                        The principles that guide every student, every mentor,
                        and every step of the Hriday IAS journey.
                    </p>

                    <div className="w-24 h-1 bg-[#6B0F0F] mx-auto mt-2 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    {coreValues.map((value, index) => (
                        <div
                            key={index}
                            className="bg-white border border-[#F1E2C7] rounded-2xl p-5 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                        >
                            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#F5E6D3] flex items-center justify-center">
                                <span className="text-[#6B0F0F] text-xl font-bold">
                                    {index + 1}
                                </span>
                            </div>

                            <h3 className="font-bold text-[#6B0F0F] mb-3 text-2xl">
                                {value.title}
                            </h3>

                            <p className="text-[#7C5A4F] leading-relaxed text-[16px]">
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default AboutNewPage;