"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { DATA } from "@/lib/data";
import { GraduationCap, Briefcase } from "lucide-react";
import { spotlightMove } from "@/lib/utils";

export default function Experience() {
    return (
        <section id="experience" className="py-20 relative bg-white border-t border-slate-100">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
                        Experience & <span className="text-blue-600">Education</span>
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Work */}
                    <div className="lg:col-span-2">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-2 text-slate-900">
                            <Briefcase className="text-red-500" /> Work Experience
                        </h3>
                        <div className="relative space-y-8 ml-3 pl-8 py-2">
                            <TimelineLine base="bg-red-100" color="bg-red-300" />
                            {DATA.experience.map((exp, index) => (
                                <ExperienceItem
                                    key={index}
                                    title={exp.role}
                                    subtitle={exp.company}
                                    logo={exp.logo}
                                    date={exp.period}
                                    description={exp.description}
                                    delay={index * 0.1}
                                    accent="red"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Education */}
                    <div className="lg:sticky lg:top-28 self-start">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-2 text-slate-900">
                            <GraduationCap className="text-blue-600" /> Education
                        </h3>
                        <div className="relative space-y-8 ml-3 pl-8 py-2">
                            <TimelineLine base="bg-blue-100" color="bg-blue-300" />
                            {DATA.education.map((edu, index) => (
                                <ExperienceItem
                                    key={index}
                                    title={edu.degree}
                                    subtitle={edu.institution}
                                    date={edu.year}
                                    description={edu.coursework || (edu.score ? `Score: ${edu.score}` : "")}
                                    delay={index * 0.1}
                                    accent="blue"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ExperienceItem({ title, subtitle, logo, date, description, delay, accent = "blue" }) {
    const dotColor = accent === "red" ? "bg-red-500 border-red-200" : "bg-blue-600 border-blue-200";
    const cardBorder = accent === "red" ? "border-red-200 hover:border-red-500" : "border-blue-200 hover:border-blue-600";
    const dateColor = accent === "red" ? "text-red-500" : "text-blue-600";

    return (
        <motion.div
            initial={{ opacity: 0, x: -24, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay, duration: 0.5, ease: "easeOut" }}
            className="relative"
        >
            <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: delay + 0.2, type: "spring", stiffness: 300, damping: 15 }}
                className={`absolute -left-[41px] top-0 w-5 h-5 rounded-full ${dotColor} border-2`}
            />
            <div
                onMouseMove={spotlightMove}
                className={`spotlight group bg-white p-6 rounded-xl border-2 ${cardBorder} transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1`}
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <span className={`text-sm ${dateColor} mb-2 block font-mono font-bold`}>{date}</span>
                        <h4 className="text-lg font-black mb-1 text-slate-900">{title}</h4>
                        <p className="text-slate-600 font-bold text-sm mb-2">{subtitle}</p>
                    </div>
                    {logo && (
                        <div className="relative w-16 h-16 flex-shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                            <Image src={logo} alt={`${subtitle} logo`} fill sizes="64px" className="object-contain p-1.5" />
                        </div>
                    )}
                </div>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{description}</p>
            </div>
        </motion.div>
    );
}

// Vertical timeline rail that draws itself top-to-bottom when scrolled into view.
function TimelineLine({ base, color }) {
    return (
        <>
            {/* Static rail so the line is always visible, even before/without animation */}
            <div aria-hidden="true" className={`absolute -left-px top-0 bottom-0 w-0.5 ${base}`} />
            <motion.div
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0 }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                className={`absolute -left-px top-0 bottom-0 w-0.5 origin-top ${color}`}
            />
        </>
    );
}
