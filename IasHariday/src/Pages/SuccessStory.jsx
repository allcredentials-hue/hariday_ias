import React, { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { useDispatch, useSelector } from 'react-redux'
import { getAllReviews } from '../Redux/Slicer/reviewSlice'
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa"
import { ChevronLeft, ChevronRight } from "lucide-react"

const SuccessStory = () => {
    const dispatch = useDispatch()
    const swiperRef = useRef(null)

    const { reviews, loading, errors } = useSelector(
        (state) => state.review
    )

    useEffect(() => {
        dispatch(getAllReviews())
    }, [dispatch])

    return (
        <section className='py-3'>
            {/* Heading */}
            <div className='text-center px-5'>
                <h1 className='text-3xl md:text-4xl font-bold'>
                    What Our <span className='text-[#6B0F0F]'>Students Say</span>
                </h1>

                <p className='text-[#7C5A4F] mt-3 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed'>
                    Real feedback from UPSC aspirants who have experienced the guidance, mentorship, and learning environment at <span className='underline text-[#6B0F0F]'>HRIDAY IAS.</span>
                </p>
            </div>

            <div className="mt-8 px-5 md:px-10 lg:px-16">
                <Swiper
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper
                    }}
                    spaceBetween={30}
                    loop={true}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 4 },
                    }}
                >
                    {reviews?.map((story) => (
                        <SwiperSlide key={story.id}>
                            <ReviewCard story={story} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="flex justify-center items-center gap-3 mt-1">
                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-[#6B0F0F]/20 bg-[#FDF6EC] text-[#6B0F0F] flex items-center justify-center hover:bg-[#6B0F0F] hover:text-white transition-all duration-300"
                        aria-label="Previous reviews"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-[#6B0F0F]/20 bg-[#FDF6EC] text-[#6B0F0F] flex items-center justify-center hover:bg-[#6B0F0F] hover:text-white transition-all duration-300"
                        aria-label="Next reviews"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </section>
    )
}

// Separate component for each review card
const ReviewCard = ({ story }) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const [showButton, setShowButton] = useState(false)

    const CHAR_LIMIT = 120

    useEffect(() => {
        if (story.review && story.review.length > CHAR_LIMIT) {
            setShowButton(true)
        }
    }, [story.review])

    const toggleExpand = () => {
        setIsExpanded(!isExpanded)
    }

    return (
        <div
            className={`w-full bg-[#FFFAF3] border border-[#F1E2C7] rounded-xl p-3 transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#6B0F0F]/20 flex flex-col ${isExpanded ? "h-auto min-h-[225px]" : "h-[225px]"
                }`}
        >
            <div className='flex items-center gap-4'>
                <img
                    src={story.image}
                    alt={story.name}
                    className='w-14 h-14 rounded-full object-cover flex-shrink-0'
                />

                <div>
                    <h2 className='text-base font-bold text-[#7A120D]'>
                        {story.reviewer_name}
                    </h2>

                    <h3 className="text-xs text-[#846458] mt-1">
                        {story?.date
                            ? new Date(story.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                            })
                            : ""}
                    </h3>
                </div>
            </div>

            <div className='flex-1 flex flex-col'>
                <div className="flex items-center text-lg mt-2">
                    {[1, 2, 3, 4, 5].map((star) => {
                        const rating = Number(story?.rating || 0)

                        return (
                            <span key={star}>
                                {rating >= star ? (
                                    <FaStar className="text-[#D4A017] text-sm" />
                                ) : rating >= star - 0.5 ? (
                                    <FaStarHalfAlt className="text-[#D4A017] text-sm" />
                                ) : (
                                    <FaRegStar className="text-[#D9C7B8] text-sm" />
                                )}
                            </span>
                        )
                    })}
                </div>

                <p
                    className={`text-[#7C5A4F] italic text-[14px] mt-2 font-medium ${!isExpanded ? "line-clamp-4 min-h-[80px]" : ""
                        }`}
                >
                    "{story.review}"
                </p>

                {showButton && (
                    <button
                        onClick={toggleExpand}
                        className='text-[#7A120D] text-xs font-semibold mt-auto pt-2 hover:text-[#D1A328] transition-colors duration-200 focus:outline-none text-start'
                    >
                        {isExpanded ? 'View Less ↑' : 'View More ↓'}
                    </button>
                )}
            </div>
        </div>
    )
}

export default SuccessStory