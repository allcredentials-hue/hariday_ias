import React, { useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    X,
    Maximize2
} from "lucide-react";

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const galleryItems = [
        {
            id: 1,
            title: "Focused Classroom Learning",
            image: "https://vetriias.com/storage/uploads/gallery_image/1645439749.jpg"
        },
        {
            id: 2,
            title: "Aspirants in Deep Preparation",
            image: "https://images.indianexpress.com/2014/08/upsc3_700.jpg"
        },
        {
            id: 3,
            title: "Interactive Learning Session",
            image: "https://verandaias.com/assets/Marketing/UPSC_residential_lp/studyroom.webp"
        },
        {
            id: 4,
            title: "Collaborative Study",
            image: "https://vignan.ac.in/newvignan/departments/dep_assets/images/journeyofinsights_cse_3.webp"
        },
        {
            id: 5,
            title: "Dedicated Study Environment",
            image: "https://www.vajiraoinstitute.com/images/library/5.webp"
        },
        {
            id: 6,
            title: "The Discipline of Preparation",
            image: "https://image-static.collegedunia.com/public/image/institute/album_17132678337.jpg"
        },
        {
            id: 7,
            title: "Learning With Purpose",
            image: "https://www.pw.live/offline-centres/_next/image?q=75&url=https%3A%2F%2Fstatic.pw.live%2F5eb393ee95fab7468a79d189%2FADMIN%2F83eb95a5-a7be-4e54-a4e7-15d60b6348f9.jpg&w=640"
        },
        {
            id: 8,
            title: "Building the Right Foundation",
            image: "https://www.prabhatkhabar.com/_next/image?q=75&url=https%3A%2F%2Fdy3rma73kowlp.cloudfront.net%2Fuploads%2F2026%2F07%2FRRB-Group-D-Exam-2026.jpg&w=1920"
        }
    ];

    const currentIndex = selectedImage
        ? galleryItems.findIndex((item) => item.id === selectedImage.id)
        : -1;

    const showPrevious = () => {
        const index =
            currentIndex <= 0
                ? galleryItems.length - 1
                : currentIndex - 1;

        setSelectedImage(galleryItems[index]);
    };

    const showNext = () => {
        const index =
            currentIndex >= galleryItems.length - 1
                ? 0
                : currentIndex + 1;

        setSelectedImage(galleryItems[index]);
    };

    return (
        <div className="min-h-screen bg-[#FDF6EC] text-[#3F302B]">

            {/* Heading */}
            <section className="px-5 md:px-10 lg:px-16 pt-14 md:pt-20 pb-10">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-[#6B0F0F]">
                        Moments From Our Journey
                    </h2>

                    <p className="mt-4 text-[#7C5A4F] text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
                        Every classroom, discussion and moment of preparation contributes to the larger dream.
                    </p>
                </div>
            </section>

            {/* Gallery */}
            <section className="px-4 md:px-8 lg:px-12 pb-16 md:pb-24">
                <div className="max-w-[1500px] mx-auto">

                    {/* Main Composition */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">

                        {/* Main Image */}
                        <div
                            onClick={() => setSelectedImage(galleryItems[0])}
                            className="lg:col-span-7 relative h-[420px] md:h-[550px] lg:h-[650px] overflow-hidden rounded-[32px] cursor-pointer group"
                        >
                            <img
                                src={galleryItems[0].image}
                                alt={galleryItems[0].title}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                            <div className="absolute top-6 left-6 w-12 h-12 rounded-full bg-[#FDF6EC] flex items-center justify-center text-[#6B0F0F] font-semibold">
                                01
                            </div>

                            <div className="absolute left-6 md:left-8 bottom-7 md:bottom-9 right-6">
                                <p className="text-white/75 text-sm mb-2">
                                    Hriday IAS
                                </p>
                                <h3 className="text-white text-2xl md:text-3xl lg:text-4xl font-serif">
                                    {galleryItems[0].title}
                                </h3>
                            </div>

                            <div className="absolute right-6 top-6 w-11 h-11 rounded-full bg-white/90 text-[#6B0F0F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                                <Maximize2 size={18} />
                            </div>
                        </div>

                        {/* Right Images */}
                        <div className="lg:col-span-5 grid grid-cols-2 gap-4 md:gap-5">

                            <div
                                onClick={() => setSelectedImage(galleryItems[1])}
                                className="col-span-2 relative h-[260px] md:h-[330px] overflow-hidden rounded-[30px] cursor-pointer group"
                            >
                                <img
                                    src={galleryItems[1].image}
                                    alt={galleryItems[1].title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />

                                <div className="absolute bottom-5 left-5 right-5">
                                    <span className="text-white/70 text-xs">
                                        02
                                    </span>
                                    <h3 className="text-white text-xl md:text-2xl font-serif mt-1">
                                        {galleryItems[1].title}
                                    </h3>
                                </div>
                            </div>

                            <div
                                onClick={() => setSelectedImage(galleryItems[2])}
                                className="relative h-[240px] md:h-[295px] overflow-hidden rounded-[30px] cursor-pointer group"
                            >
                                <img
                                    src={galleryItems[2].image}
                                    alt={galleryItems[2].title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                                <div className="absolute bottom-5 left-5 right-4">
                                    <span className="text-white/70 text-xs">
                                        03
                                    </span>
                                    <h3 className="text-white text-lg md:text-xl font-serif mt-1">
                                        {galleryItems[2].title}
                                    </h3>
                                </div>
                            </div>

                            <div
                                onClick={() => setSelectedImage(galleryItems[3])}
                                className="relative h-[240px] md:h-[295px] overflow-hidden rounded-[30px] cursor-pointer group"
                            >
                                <img
                                    src={galleryItems[3].image}
                                    alt={galleryItems[3].title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                                <div className="absolute bottom-5 left-5 right-4">
                                    <span className="text-white/70 text-xs">
                                        04
                                    </span>
                                    <h3 className="text-white text-lg md:text-xl font-serif mt-1">
                                        {galleryItems[3].title}
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Second Composition */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 mt-4 md:mt-5">

                        <div
                            onClick={() => setSelectedImage(galleryItems[4])}
                            className="lg:col-span-5 relative h-[380px] md:h-[450px] overflow-hidden rounded-[30px] cursor-pointer group"
                        >
                            <img
                                src={galleryItems[4].image}
                                alt={galleryItems[4].title}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                            <div className="absolute top-5 left-5 px-4 py-2 rounded-full bg-[#FDF6EC] text-[#6B0F0F] text-sm font-semibold">
                                05
                            </div>

                            <div className="absolute bottom-6 left-6 right-6">
                                <h3 className="text-white text-2xl md:text-3xl font-serif">
                                    {galleryItems[4].title}
                                </h3>
                            </div>
                        </div>

                        <div
                            onClick={() => setSelectedImage(galleryItems[5])}
                            className="lg:col-span-7 relative h-[380px] md:h-[450px] overflow-hidden rounded-[30px] cursor-pointer group"
                        >
                            <img
                                src={galleryItems[5].image}
                                alt={galleryItems[5].title}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                            <div className="absolute bottom-6 left-6 right-6">
                                <span className="text-white/70 text-sm">
                                    06
                                </span>
                                <h3 className="text-white text-2xl md:text-3xl font-serif mt-1">
                                    {galleryItems[5].title}
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* Final Three */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mt-4 md:mt-5">

                        {[galleryItems[6], galleryItems[7]].map((item) => (
                            <div
                                key={item.id}
                                onClick={() => setSelectedImage(item)}
                                className="relative h-[330px] md:h-[390px] overflow-hidden rounded-[30px] cursor-pointer group"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                                <div className="absolute bottom-5 left-5 right-5">
                                    <span className="text-white/70 text-sm">
                                        {String(item.id).padStart(2, "0")}
                                    </span>
                                    <h3 className="text-white text-xl font-serif mt-1">
                                        {item.title}
                                    </h3>
                                </div>
                            </div>
                        ))}

                        <div className="hidden md:flex h-[390px] rounded-[30px] bg-[#6B0F0F] items-center justify-center p-8 text-center">
                            <div>
                                <div className="w-14 h-14 mx-auto rounded-full border border-[#FDF6EC]/40 flex items-center justify-center mb-5">
                                    <span className="text-[#FDF6EC] text-lg">
                                        08
                                    </span>
                                </div>
                                <p className="text-[#FDF6EC]/70 text-sm mb-2">
                                    Every day counts
                                </p>
                                <h3 className="text-[#FDF6EC] text-2xl lg:text-3xl font-serif leading-tight">
                                    The discipline behind every dream.
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {selectedImage && (
                <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4">
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center z-20"
                    >
                        <X size={23} />
                    </button>

                    <button
                        onClick={showPrevious}
                        className="absolute left-3 md:left-7 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center z-20"
                    >
                        <ChevronLeft size={25} />
                    </button>

                    <div className="max-w-6xl w-full flex flex-col items-center">
                        <img
                            src={selectedImage.image}
                            alt={selectedImage.title}
                            className="max-h-[78vh] max-w-full object-contain rounded-2xl"
                        />

                        <h3 className="text-white text-xl md:text-2xl font-semibold mt-5 text-center">
                            {selectedImage.title}
                        </h3>
                    </div>

                    <button
                        onClick={showNext}
                        className="absolute right-3 md:right-7 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center z-20"
                    >
                        <ChevronRight size={25} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default Gallery;