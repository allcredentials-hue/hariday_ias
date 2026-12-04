import React from "react";
import { Trophy } from "lucide-react";

const RoadMap = () => {
    return (
        <>
            <div className="w-full py-4 md:py-10 px-4 md:px-20 lg:px-32">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-xl md:text-[40px] font-bold text-[#6B0F0F] tracking-tight">
                        UPSC Civil Services <span className="text-[#6B0F0F]">Exam</span> Pattern
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-[#6B0F0F] to-amber-500 rounded-full mx-auto mt-2 mb-3" />
                </div>

                <div className="mt-3 md:mt-10 space-y-8">
                    {/* Stage 1 */}
                    <div className="bg-[#FDF6EC] rounded-[20px] overflow-hidden border border-[#d8cfc1] shadow-sm">
                        <div className="bg-[#8d4d4d] py-4 text-center">
                            <h3 className="text-white text-lg md:text-3xl font-bold uppercase">
                                Stage 1 : Prelims Examination
                            </h3>
                        </div>

                        <div className="overflow-x-auto px-4 md:px-6 py-4">
                            <table className="w-full min-w-[800px] text-center border-separate border-spacing-0">
                                <thead>
                                    <tr className="text-[#6B0F0F]">
                                        <th className="px-4 py-4 text-left text-lg md:text-xl font-bold w-[20%]">
                                            EXAM
                                        </th>
                                        <th className="px-4 py-4 text-left text-lg md:text-xl font-bold w-[40%]">
                                            EACH PAPER (200 MARKS)
                                        </th>
                                        <th className="px-4 py-4 text-left text-lg md:text-xl font-bold w-[40%]">
                                            DETAILS
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="text-[#332B26]">
                                    <tr>
                                        <td className="px-4 py-4 text-left text-base md:text-lg font-semibold align-middle">
                                            Paper 1
                                        </td>
                                        <td className="px-4 py-4 text-left text-base md:text-lg  align-middle">
                                            General Studies
                                        </td>
                                        <td className="px-4 py-4 text-left text-base md:text-lg align-middle">
                                            100 Qs. (Merit Based)
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-4 py-4 text-left text-lg font-semibold align-middle">
                                            Paper 2
                                        </td>
                                        <td className="px-4 py-4 text-left text-lg align-middle">
                                            CSAT
                                        </td>
                                        <td className="px-4 py-4 text-left text-lg align-middle">
                                            80 Qs. (Qualifying)
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mx-4 md:mx-6 border-t border-[#d8cfc1]/60" />

                        <div className="px-5 py-4 text-center text-[#2F4A8A] text-sm md:text-lg font-medium">
                            (EXAM TYPE : MCQ Based, Time : 2 Hours, 1/3rd Negative Marking)
                        </div>

                        <div className="px-5 pb-5 text-[#2F4A8A] font-medium text-sm md:text-lg">
                            Note : Marks scored in Prelims Exam are not counted in Final Selection.
                        </div>
                    </div>

                    {/* Stage 2 */}
                    <div className="bg-[#FDF6EC] rounded-[20px] overflow-hidden border border-[#d8cfc1] shadow-sm">
                        <div className="bg-[#8d4d4d] py-3 text-center">
                            <h3 className="text-white text-lg md:text-3xl font-bold uppercase">
                                Stage 2 : Mains Examination
                            </h3>
                        </div>

                        <div className="overflow-x-auto px-4 md:px-6 py-4">
                            <table className="w-full min-w-[1000px] text-center border-separate border-spacing-0">
                                <thead>
                                    <tr className="text-[#6B0F0F]">
                                        <th className="px-4 py-4 text-left text-lg md:text-xl font-bold w-[12%]">
                                            EXAM
                                        </th>
                                        <th className="px-4 py-4 text-left text-lg md:text-xl font-bold w-[48%]">
                                            SUBJECTS
                                        </th>
                                        <th className="px-4 py-4 text-lg md:text-xl font-bold w-[12%]">
                                            MARKS
                                        </th>
                                        <th className="px-4 py-4 text-lg md:text-xl font-bold w-[18%]">
                                            NOTE
                                        </th>
                                        <th className="px-4 py-4 text-lg md:text-xl font-bold w-[10%]">
                                            MIN %
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="text-[#332B26]">
                                    {/* Qualifying Papers */}
                                    <tr>
                                        <td className="px-4 py-3 text-left text-lg font-semibold align-middle">
                                            Paper A
                                        </td>
                                        <td className="px-4 py-3 text-left text-lg align-middle">
                                            Any one Language from Schedule - 8
                                        </td>
                                        <td className="px-4 py-3 text-lg font-medium align-middle">
                                            300
                                        </td>
                                        <td rowSpan="2" className="px-4 py-3 text-lg font-medium align-middle">
                                            Qualifying Paper
                                        </td>
                                        <td rowSpan="2" className="px-4 py-3 text-lg font-semibold align-middle whitespace-nowrap">
                                            25% Each
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-4 py-3 text-left text-lg font-semibold align-middle">
                                            Paper B
                                        </td>
                                        <td className="px-4 py-3 text-left text-lg align-middle">
                                            English Language
                                        </td>
                                        <td className="px-4 py-3 text-lg font-medium align-middle">
                                            300
                                        </td>
                                    </tr>

                                    {/* Merit Papers */}
                                    <tr>
                                        <td className="px-4 py-3 text-left text-lg font-semibold align-middle">
                                            Essay
                                        </td>
                                        <td className="px-4 py-3 text-left text-lg align-middle">
                                            Essay (125 marks each)
                                        </td>
                                        <td className="px-4 py-3 text-lg font-medium align-middle">
                                            250
                                        </td>
                                        <td rowSpan="6" className="px-4 py-3 text-lg font-medium align-middle">
                                            Paper Counted for Final Merit
                                        </td>
                                        <td rowSpan="6" className="px-4 py-3 text-lg font-semibold align-middle whitespace-nowrap">
                                            10% Each
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-4 py-3 text-left text-lg font-semibold align-middle">
                                            GS 1
                                        </td>
                                        <td className="px-4 py-3 text-left text-lg align-middle">
                                            Indian Heritage and Culture, History and Geography of the World and Society
                                        </td>
                                        <td className="px-4 py-3 text-lg font-medium align-middle">
                                            250
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-4 py-3 text-left text-lg font-semibold align-middle">
                                            GS 2
                                        </td>
                                        <td className="px-4 py-3 text-left text-lg align-middle">
                                            Governance, Constitution, Polity, Social Justice and International Relations
                                        </td>
                                        <td className="px-4 py-3 text-lg font-medium align-middle">
                                            250
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-4 py-3 text-left text-lg font-semibold align-middle">
                                            GS 3
                                        </td>
                                        <td className="px-4 py-3 text-left text-lg align-middle">
                                            Technology, Economic Development, Biodiversity, Environment, Security and Disaster Management
                                        </td>
                                        <td className="px-4 py-3 text-lg font-medium align-middle">
                                            250
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-4 py-3 text-left text-lg font-semibold align-middle">
                                            GS 4
                                        </td>
                                        <td className="px-4 py-3 text-left text-lg align-middle">
                                            Ethics, Integrity, and Aptitude
                                        </td>
                                        <td className="px-4 py-3 text-lg font-medium align-middle">
                                            250
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-4 py-3 text-left text-lg font-semibold align-middle">
                                            Optional
                                        </td>
                                        <td className="px-4 py-3 text-left text-lg align-middle">
                                            2 Papers of Same Subject (250 × 2)
                                        </td>
                                        <td className="px-4 py-3 text-lg font-medium align-middle">
                                            500
                                        </td>
                                    </tr>

                                    {/* Total */}
                                    <tr>
                                        <td></td>
                                        <td className="px-4 pt-5 text-right text-lg font-bold text-[#6B0F0F]">
                                            TOTAL
                                        </td>
                                        <td className="px-4 pt-5 text-lg font-bold text-[#6B0F0F]">
                                            1750
                                        </td>
                                        <td></td>
                                        <td></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Stage 3 */}
                    <div className="bg-[#FDF6EC] rounded-[20px] overflow-hidden border border-[#d8cfc1] shadow-sm">
                        <div className="bg-[#8d4d4d] py-3 text-center">
                            <h3 className="text-white text-lg md:text-3xl font-bold uppercase">
                                Stage 3 : Interview
                            </h3>
                        </div>

                        <div className="p-8 text-center">
                            <h4 className="text-xl md:text-4xl font-bold text-[#5B1E1E]">
                                (Personality Test of 275 Marks)
                            </h4>
                            <p className="mt-5 text-base md:text-2xl text-[#3f3f3f] leading-relaxed max-w-4xl mx-auto">
                                In Civil Services Interview, personality is tested on parameters like confidence,
                                empathy, balanced opinion, mature and independent thoughts.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Final Selection */}
                <div className="mt-10">
                    <div className="bg-[#FDF6EC] rounded-[20px] p-4 md:p-8 shadow-sm border border-amber-100">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-12 h-12 rounded-xl bg-[#6B0F0F] flex items-center justify-center">
                                        <Trophy size={24} className="text-white" />
                                    </div>
                                    <h3 className="text-xl md:text-3xl font-bold text-[#6B0F0F]">
                                        Final Selection & Merit
                                    </h3>
                                </div>

                                <p className="text-[#7C604F] leading-relaxed text-sm md:text-xl">
                                    The final merit list is prepared based on the marks obtained in the
                                    <span className="font-semibold text-[#6B0F0F]"> Mains Examination (1750 Marks) </span>
                                    and the
                                    <span className="font-semibold text-[#6B0F0F]"> Personality Test (275 Marks)</span>.
                                    The total score out of
                                    <span className="font-black text-amber-700"> 2025 marks </span>
                                    determines the final rank, service allocation, and cadre preference.
                                </p>
                            </div>

                            <div className="bg-amber-50 rounded-2xl p-4 text-center min-w-[140px]">
                                <span className="text-xl md:text-3xl font-black text-[#6B0F0F]">2025</span>
                                <span className="block text-sm text-amber-700 font-semibold">Total Marks</span>
                                <div className="w-full h-1.5 bg-amber-200 rounded-full mt-2">
                                    <div className="w-3/4 h-full bg-[#6B0F0F] rounded-full" />
                                </div>
                                <span className="text-xs text-[#7C604F] mt-2 block">Mains + Interview</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Eligibility */}
                <div className="bg-[#FDF6EC] rounded-[20px] overflow-hidden shadow-sm border border-amber-100 mt-7">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1200px] border-collapse">
                            <thead>
                                <tr className="bg-[#8d4d4d] text-white">
                                    <th className="p-5 text-lg border-r border-white/20 whitespace-nowrap">Category</th>
                                    <th className="p-5 text-lg border-r border-white/20 whitespace-nowrap">Age Limit</th>
                                    <th className="p-5 text-lg border-r border-white/20 whitespace-nowrap">Attempts</th>
                                    <th className="p-5 text-lg whitespace-nowrap w-[420px]">Qualification</th>
                                </tr>
                            </thead>

                            <tbody className="text-[#5a4a3a]">
                                <tr className="border-b border-amber-100 hover:bg-amber-50/50">
                                    <td className="p-4 text-lg font-semibold text-[#6B0F0F] text-center whitespace-nowrap">
                                        General / EWS
                                    </td>
                                    <td className="p-5 text-lg text-center whitespace-nowrap">21 - 32 Years</td>
                                    <td className="p-5 text-center">
                                        <span className="inline-flex items-center justify-center bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-lg font-bold">
                                            6
                                        </span>
                                    </td>
                                    <td className="p-5 text-lg whitespace-nowrap">
                                        Graduation from a recognized university
                                    </td>
                                </tr>

                                <tr className="border-b border-amber-100 hover:bg-amber-50/50">
                                    <td className="p-5 text-lg font-semibold text-[#6B0F0F] text-center whitespace-nowrap">
                                        OBC
                                    </td>
                                    <td className="p-5 text-lg text-center whitespace-nowrap">21 - 35 Years</td>
                                    <td className="p-5 text-center">
                                        <span className="inline-flex items-center justify-center bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-lg font-bold">
                                            9
                                        </span>
                                    </td>
                                    <td className="p-5 text-lg whitespace-nowrap">
                                        Graduation from a recognized university
                                    </td>
                                </tr>

                                <tr className="hover:bg-amber-50/50">
                                    <td className="p-5 text-lg font-semibold text-[#6B0F0F] text-center whitespace-nowrap">
                                        SC / ST
                                    </td>
                                    <td className="p-5 text-lg text-center whitespace-nowrap">21 - 37 Years</td>
                                    <td className="p-5 text-center">
                                        <span className="inline-flex items-center justify-center bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-lg font-bold">
                                            Unlimited
                                        </span>
                                    </td>
                                    <td className="p-5 text-lg whitespace-nowrap">
                                        Graduation from a recognized university
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RoadMap;