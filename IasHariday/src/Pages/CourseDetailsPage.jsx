import React, { useEffect } from "react";
import {
    useDispatch,
    useSelector
} from "react-redux";
import {
    useParams
} from "react-router-dom";

import {
    getSingleCourse
} from "../Redux/Slicer/courseSlice";

import {
    Clock3,
    Globe,
    CalendarDays,
    BookOpen,
    CheckCircle2,
    PlayCircle,
    Users,
    Award,
    IndianRupee,
    Sparkles
} from "lucide-react";

const CourseDetailsPage = () => {

    const dispatch = useDispatch();

    const { singleCourse, loading } = useSelector(
        (state) => state.course
    );

    const { id } = useParams();

    useEffect(() => {
        dispatch(getSingleCourse(id));
    }, [dispatch, id]);

    const course = singleCourse;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FFF9F5]">
                <div className="text-center">
                    <div className="w-14 h-14 border-4 border-[#6B0F0F] border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="mt-5 text-[#6B0F0F] font-semibold text-lg">
                        Loading Course...
                    </p>
                </div>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="flex items-center justify-center bg-[#FFF9F5]">
                <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
                    <h2 className="text-3xl font-bold text-[#6B0F0F]">
                        Course Not Found
                    </h2>
                </div>
            </div>
        );
    }

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";

        return new Date(dateString).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const discountPercentage =
        course.price > 0 &&
            course.discount_price > 0 &&
            course.discount_price < course.price
            ? Math.round(
                ((course.price - course.discount_price) /
                    course.price) *
                100
            )
            : 0;

    return (
        <div className="bg-[#FDF6EC] ">

            {/* HERO SECTION */}
            <div className="relative overflow-hidden">

                <div className="absolute inset-0]" />
                <div className="relative mx-auto px-5 md:px-8 lg:px-12 py-7 lg:py-8">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                        {/* LEFT CONTENT */}
                        <div className="text-white">
                            {/* CATEGORY */}
                            {/* {course.category_id && (
                                <div className="mb-5">
                                    <span className=" backdrop-blur-md px-3 py-1.5 bg-[#F5E6D3]  text-[#7C5A4F] border-[#F1DED0] rounded-full text-sm font-semibold border border-white/20">
                                        {course.category_id.name}
                                    </span>
                                </div>
                            )} */}

                            {/* TITLE */}
                            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-[#6B0F0F]">
                                {course.title}
                            </h1>

                            {/* SHORT DESC */}
                            <p className="mt-3 text-[#7C5A4F] text-lg leading-8 max-w-2xl">
                                {course.short_description}
                            </p>

                            {/* TAGS */}
                            {/* <div className="flex flex-wrap gap-4 mt-5">

                                <div className="px-4 py-2 rounded-lg  flex items-center gap-2 bg-[#F5E6D3] text-[#7C5A4F] border-[#F1DED0]">
                                    <Globe size={16} />
                                    <span className="font-medium text-sm">
                                        {course.language}
                                    </span>
                                </div>

                                <div className="px-4 py-2 rounded-lg  flex items-center gap-2 bg-[#F5E6D3]  text-[#7C5A4F] border-[#F1DED0]">
                                    <Clock3 size={16} />
                                    <span className="font-medium text-sm">
                                        {course.course_duration || "N/A"}
                                    </span>
                                </div>

                                {course.batch_start && (
                                    <div className="px-4 py-1.5 rounded-lg  flex items-center gap-2 bg-[#F5E6D3]  text-[#7C5A4F] border-[#F1DED0] ">
                                        <CalendarDays size={16} />
                                        <span className="font-medium text-sm">
                                            {formatDate(course.batch_start)}
                                        </span>
                                    </div>
                                )}

                            </div> */}

                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="relative -mt-2">

                            <div className="absolute -inset-5 bg-white/10 rounded-[40px] blur-2xl"></div>

                            <div className="relative bg-white/10 backdrop-blur-xl p-1 rounded-[35px] border border-white/10">

                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full md:h-[420px] h-[320px] object-cover rounded-[20px]"
                                />
                                {/* PREMIUM BADGE */}
                                {/* {course.premium && (
                                    <div className="absolute -top-3.5 -left-3 md:-left-7 bg-[#d7c7b2] text-[#835b4d] px-4 py-2 rounded-xl shadow-2xl flex items-center gap-2 font-bold">
                                        <Sparkles size={20} />
                                        Premium Course
                                    </div>
                                )} */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* MAIN CONTENT */}
            <div className=" mx-auto px-4 sm:px-6 lg:px-8 antialiased selection:bg-[#6B0F0F]/10 mb-5">
                {/* DESCRIPTION SECTION */}
                {course.description && (
                    <div className=" border-[#F1E4D8]/50 pt-8">
                        <h2 className="text-lg font-bold tracking-tight text-[#6B0F0F] mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-5 rounded-sm bg-[#6B0F0F]"></span>
                            Course Description
                        </h2>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#F1E4D8]/60">
                            <div
                                className="prose prose-sm max-w-none prose-headings:text-[#6B0F0F] prose-headings:font-bold prose-p:text-[#555] prose-p:leading-relaxed prose-strong:text-[#1E1E1E]"
                                dangerouslySetInnerHTML={{
                                    __html: course.description,
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
};

export default CourseDetailsPage;