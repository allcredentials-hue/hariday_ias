import React from 'react';
import founder from '../assets/Images/Founder.png';
import about1 from '../assets/Images/Budhha.jpg.jpeg'
import about2 from '../assets/Images/Osho.png'
import { HiOutlineLightBulb } from "react-icons/hi";
import { GoGoal } from "react-icons/go";




const About = () => {
  return (
    <div className="mt-2 max-w-6xl mx-auto px-5 md:px-6 mb-5 lg:px-[120px]">

      <div className="pt-1 md:pt-4">
        <h1 className="text-center text-lg sm:text-xl md:text-4xl font-bold text-black mb-8 md:mb-24">
          Leading with <span className='text-[#6B0F0F]'>INTEGRITY</span> :
          <span className="text-black">
            {" "}A Message from the Director
          </span>
        </h1>
      </div>

      {/* Card */}
      <div className="relative bg-[#FDF6EC] border-2 border-[#D4A44B] rounded-[30px] overflow-visible mt-4">

        {/* Mobile Image */}
        <div className="flex justify-center pt-3 lg:hidden">
          <img
            src={founder}
            alt="Founder"
            className="w-[500px] h-[500px]
           
            sm:w-[260px]
            sm:h-[280px]
             md:w-[320px]
             md:h-[320px]
             rounded-full
             object-cover
             "
          />
        </div>

        {/* Desktop Image */}
        <div className="hidden lg:block absolute top-0 right-0 translate-x-20 -translate-y-40 z-10">
          <img
            src={founder}
            alt="Founder"
            className="w-[550px] object-contain"
          />
        </div>

        {/* Content */}
        <div className="p-6 md:p-10 lg:p-16">
          <div className="w-full lg:w-[60%]">
            <h2 className="text-2xl md:text-4xl font-bold text-[#6B0F0F] mb-6">
              Founder's Vision
            </h2>

            <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-black font-serif">
              A technocrat by education and a spiritual seeker by soul,
              our Director embodies the
              <span className="text-[#6B0F0F] font-semibold">
                {" "}Karma Yoga{" "}
              </span>
              philosophy in education. With the strategic mindset of an
              NIT Kurukshetra graduate, she provides the roadmap for UPSC
              success, while her spiritual insights provide the resilience
              required to reach the finish line.
            </p>

            <div className="mt-5">
              <p className="md:text-lg lg:text-xl text-base font-serif text-[#6B0F0F]">
                <span className='text-black font-medium'>Her Vision is Simple : </span><span className='text-[#182769]'>Empowered Minds</span>,<span className='text-[#6B0F0F]'> Ethical Souls.</span>
              </p>

            </div>
          </div>
        </div>
        <div className="relative overflow-visible">

          {/* About Image */}
          <div className="
            flex justify-center
               lg:absolute lg:-left-24 lg:top-1/2 lg:-translate-y-1/2
               z-10
              ">
            <img
              src={about1}
              alt="Our Mindset"
              className="
           w-[300px]
             h-[300px]
            sm:w-[260px]
            sm:h-[280px]
             md:w-[320px]
             md:h-[320px]
             rounded-full
             object-cover
             shadow-xl
              border-4 border-[#D4A44B]
              "
            />
          </div>

          {/* Content Card */}
          <div className="bg-[#FFF8EF] rounded-[30px] p-6 md:p-10 lg:pl-[280px] pt-20">

            <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-black font-serif">
              <span className="text-[#182769]">
                "अप्प दीपो भवः" (“Be a light unto yourself”),
              </span>{" "}
              said the <span className="font-semibold text-[#6B0F0F]">Buddha</span>.
              At <span className="text-black text-xl font-medium">Hriday IAS,</span> we echo this call to awareness, encouraging each aspirant
              to become a source of light in a world filled with darkness. We believe
              that the journey of UPSC preparation is a journey of self-discovery,
              where one confronts one's fears, doubts, and limitations, and emerges
              stronger, wiser, and more compassionate.
            </p>

          </div>
        </div>

        <div className="relative mt-10 overflow-visible">
          {/* Content Card */}
          <div className="bg-[#FFF8EF] rounded-[30px] p-6 md:p-10 lg:pr-[280px]">

            <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-black font-serif">
              As <span className='font-semibold text-[#6B0F0F]'>Osho</span> taught,
              <span className="text-[#182769]">
                “Life is not a problem to be solved, but a mystery to be lived,”
              </span>{" "}
              We at this platform strive to create an environment where aspirants can live life fully, embracing it
              mysteries, complexities, and challenges. Our approach is holistic, focusing not just on intellectual
              growth but also on emotional intelligence, creativity, and spiritual
              awareness.
            </p>

          </div>

          {/* Desktop Image - Right Overlap */}
          <div className="hidden lg:flex absolute -right-24 top-1/3 -translate-y-1/2 z-10">
            <img
              src={about2}
              alt="Our Philosophy"
              className="w-[320px] h-[320px] rounded-full object-cover shadow-xl border-4 border-[#D4A44B]"
            />
          </div>

          {/* Mobile Image */}
          <div className="flex justify-center mt-8 lg:hidden mb-5">
            <img
              src={about2}
              alt="Our Philosophy"
              className="
        w-[300px]
        h-[300px]
        sm:w-[260px]
        sm:h-[280px]
        md:w-[320px]
        md:h-[320px]
        rounded-full
        object-cover
        shadow-xl
        border-4 border-[#D4A44B]
         "            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;