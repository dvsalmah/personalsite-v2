"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    Users,
    Target,
    CheckCircle2,
    TrendingUp,
    Lightbulb,
    ExternalLink,
    CalendarMinus2,
} from "lucide-react";
import { ProjectCarousel } from "@/components/ui/carousel";
import { detailHeader, scaleIn, detailCard, viewportOnce } from "@/lib/animations";
import type { SanityProject } from "@/types/sanity";

// ─── Shared sub-components ────────────────────────────────────────────────────

function MetaRow({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
    return (
        <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-primary" />
            <span>{text}</span>
        </div>
    );
}

function InfoCard({ children }: { children: React.ReactNode }) {
    return (
        <motion.div variants={detailCard} initial="initial" whileInView="whileInView" viewport={viewportOnce}>
            <div className="bg-surface-hover border border-slate-700 rounded-xl">
                <div className="p-6 md:p-8">{children}</div>
            </div>
        </motion.div>
    );
}

function CardTitle({ children }: { children: React.ReactNode }) {
    return <h3 className="text-xl font-bold text-text mt-6 md:mt-2 lg:mt-0 mb-4">{children}</h3>;
}

function SideCard({ children }: { children: React.ReactNode }) {
    return (
        <motion.div variants={detailCard} initial="initial" whileInView="whileInView" viewport={viewportOnce}>
            <div className="bg-surface-hover border border-slate-700 rounded-xl">
                <div className="p-6">{children}</div>
            </div>
        </motion.div>
    );
}

function FeatureList({ items }: { items: string[] }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-sm">{item}</span>
                </div>
            ))}
        </div>
    );
}

function ProjectHeader({ title, tagline, teamSize, year }: {
    title: string; tagline?: string; teamSize?: string; year?: string;
}) {
    return (
        <motion.div variants={detailHeader} initial="initial" animate="animate">
            <h1 className="text-3xl md:text-5xl font-bold text-text mb-2">{title}</h1>
            {tagline && <p className="text-lg md:text-xl text-slate-400 mb-4">{tagline}</p>}
            <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                {teamSize && <MetaRow icon={Users} text={teamSize} />}
                {year && <MetaRow icon={CalendarMinus2} text={year} />}
            </div>
        </motion.div>
    );
}

function ExternalLinkButton({ href, icon: Icon, label }: {
    href: string; icon: React.ElementType; label: string;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 hover:border-primary/50 font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 text-sm"
        >
            <Icon className="h-4 w-4" /> {label}
        </a>
    );
}

// ─── Image list: merge uploaded (Sanity CDN) + external URLs ──────────────────

function resolveImages(project: SanityProject): string[] {
    return [
        ...(project.imageUrls ?? []),
        ...(project.externalImageUrls ?? []),
    ];
}

// ─── FE Layout ────────────────────────────────────────────────────────────────

function FEProjectLayout({ project }: { project: SanityProject }) {
    const images = resolveImages(project);
    return (
        <div className="space-y-8">
            <ProjectHeader title={project.title} tagline={project.tagline} teamSize={project.teamSize} year={project.year} />

            <motion.div className="w-full" variants={scaleIn} initial="initial" animate="animate">
                {images.length > 0 ? (
                    <ProjectCarousel images={images} title={project.title} />
                ) : project.bannerImageUrl ? (
                    <div className="rounded-xl overflow-hidden border border-slate-800 aspect-video w-full">
                        <img src={project.bannerImageUrl} alt={project.title} className="w-full h-full object-cover" />
                    </div>
                ) : null}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {project.overview && (
                        <InfoCard>
                            <CardTitle>About the Project</CardTitle>
                            <div className="text-slate-300 leading-relaxed whitespace-pre-line text-sm">{project.overview}</div>
                        </InfoCard>
                    )}
                    {project.features && project.features.length > 0 && (
                        <InfoCard>
                            <CardTitle>Key Features</CardTitle>
                            <FeatureList items={project.features} />
                        </InfoCard>
                    )}
                </div>

                <div className="space-y-6">
                    {project.technologies && project.technologies.length > 0 && (
                        <SideCard>
                            <h3 className="text-lg font-semibold text-text mt-4 mb-1">Technologies</h3>
                            <p className="text-xs text-slate-400 mb-3">Built with</p>
                            <div className="flex flex-wrap gap-1.5">
                                {project.technologies.map((tech, idx) => (
                                    <span key={idx} className="bg-slate-900/60 border border-slate-600 text-slate-300 px-2 py-1 text-xs rounded-full">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </SideCard>
                    )}
                    {(project.liveUrl || project.repoUrl) && (
                        <SideCard>
                            <h3 className="text-lg font-semibold text-text mt-4 mb-3">Links</h3>
                            <div className="flex flex-col gap-3">
                                {project.liveUrl && <ExternalLinkButton href={project.liveUrl} icon={ExternalLink} label="View Live Demo" />}
                                {project.repoUrl && <ExternalLinkButton href={project.repoUrl} icon={ExternalLink} label="View Source Code" />}
                            </div>
                        </SideCard>
                    )}
                </div>
            </div>
        </div>
    );
}
// ─── Modal Wrapper ────────────────────────────────────────────────────────────

interface ProjectModalProps {
    project: SanityProject | null;
    onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (project && scrollRef.current) scrollRef.current.scrollTop = 0;
    }, [project]);

    useEffect(() => {
        document.body.style.overflow = project ? "hidden" : "auto";
        return () => { document.body.style.overflow = "auto"; };
    }, [project]);

    return (
        <AnimatePresence>
            {project && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-5xl bg-background border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
                        style={{ maxHeight: "85vh" }}
                    >
                        <div className="absolute top-4 right-4 z-20">
                            <button
                                onClick={onClose}
                                className="cursor-pointer p-2 bg-surface-hover/80 hover:bg-surface-hover text-slate-400 hover:text-white rounded-full transition-colors backdrop-blur-md"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div ref={scrollRef} className="overflow-y-auto p-6 md:p-10 hide-scrollbar">
                            <FEProjectLayout project={project} />
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
