import { useState, lazy, Suspense } from 'react';
import { ExternalLink, Code2, Eye, FolderGit2, ZoomIn, Download } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { m } from 'framer-motion';
import { getFeaturedProjects, getCommunityProjects } from '../../data/projects';
import { siteConfig } from '../../config/site';
import { trackClarityEvent } from '../../utils/clarity';
import ErrorBoundary from '../common/ErrorBoundary';
import SectionHeader from '../common/SectionHeader';
import PhotoLightbox from '../modals/PhotoLightbox';

const ProjectPreviewModal = lazy(() => import('../modals/ProjectPreviewModal'));

export default function Projects() {
  const [previewProject, setPreviewProject] = useState(null);
  const [hasMountedPreview, setHasMountedPreview] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  const featuredProjects = getFeaturedProjects();
  const communityProjects = getCommunityProjects();

  const openPreview = (project) => {
    setHasMountedPreview(true);
    setPreviewProject(project);
    trackClarityEvent('project_preview_opened');
  };

  const openShowcase = (project) => {
    setLightboxItem({
      src: project.image,
      alt: project.imageAlt || project.title,
      title: project.title
    });
    trackClarityEvent('project_showcase_opened');
  };

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <m.section
      id="projects"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="space-y-12 relative scroll-mt-24"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-cyan-500/8 blur-[120px] -z-10 rounded-full pointer-events-none" />

      <m.div variants={item}>
        <SectionHeader
          title="Project Highlights"
          subtitle="Production platforms, edge AI workflows, and open-source apps for the community"
          badge={
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Live Demos &amp; Open Source</span>
            </div>
          }
        />
      </m.div>

      {/* Tier 1: Featured Production Spotlight (Split Top + Contributions Row) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
        {featuredProjects.map((project) => (
          <m.div
            variants={item}
            key={project.title}
            className={`${project.spotlight ? 'lg:col-span-2' : 'lg:col-span-1'} h-full bg-gradient-to-br from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 hover:border-cyan-500/50 rounded-2xl p-6 md:p-8 flex flex-col group transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.12)] relative overflow-hidden`}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-30 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Top Split: Info & CTAs (Left) + Visual Mockup (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-7">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Live
                  </span>
                  {project.badge && (
                    <span className="inline-block px-3 py-0.5 text-xs font-medium rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl md:text-2xl lg:text-[26px] font-bold bg-gradient-to-r from-white to-slate-200 group-hover:from-cyan-300 group-hover:to-blue-400 bg-clip-text text-transparent transition-all duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {project.liveDemoUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => openPreview(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-400/50 hover:border-cyan-300 transition-all hover:scale-105 shadow-sm cursor-pointer"
                        title="Interactive Live Preview"
                      >
                        <Eye className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Preview</span>
                      </button>
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 transition-all hover:scale-105 shadow-sm"
                        title="Open live website in new tab"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
                        <span>Live site</span>
                      </a>
                    </>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 transition-all hover:scale-105 shadow-sm"
                    >
                      <FaGithub className="w-3.5 h-3.5 text-slate-300" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>

              {project.image && (
                <div className="lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => openShowcase(project)}
                    aria-label={`View ${project.title} showcase graphic`}
                    className="relative w-full aspect-video rounded-xl overflow-hidden border border-cyan-500/25 hover:border-cyan-400/70 transition-all duration-300 shadow-xl bg-[#0d1117] group/thumb cursor-pointer block"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      width="1024"
                      height="576"
                      className="w-full h-full object-cover group-hover/thumb:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-slate-950/85 text-cyan-200 border border-cyan-400/40 backdrop-blur-md">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Enlarge</span>
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Contributions */}
            <div className="mb-6 flex-1">
              <h4 className="text-xs font-semibold text-slate-400 mb-3.5 uppercase tracking-wider flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>Key Engineering Contributions</span>
              </h4>

              <div className={project.spotlight ? 'grid grid-cols-1 md:grid-cols-3 gap-4' : 'space-y-3.5'}>
                {project.contributions.map((contrib) => (
                  <div
                    key={contrib.label}
                    className={`${
                      project.spotlight
                        ? 'bg-[#111620]/70 border border-slate-800/80 rounded-xl p-4 hover:border-cyan-500/30 transition-colors flex flex-col justify-between'
                        : 'border-l-2 border-slate-700 group-hover:border-cyan-500/50 transition-colors pl-4'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-semibold text-cyan-300 text-sm">{contrib.label}</span>
                        {contrib.metric && (
                          <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                            {contrib.metric}
                          </span>
                        )}
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{contrib.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-slate-800/70">
              {project.tech.map((techItem) => (
                <span
                  key={techItem}
                  className="px-3 py-1 text-xs font-mono font-medium bg-[#111620] text-cyan-300 rounded-lg border border-slate-800 group-hover:border-cyan-500/30 transition-colors shadow-inner"
                >
                  {techItem}
                </span>
              ))}
            </div>
          </m.div>
        ))}
      </div>

      {/* Tier 2: Free & Open-Source Apps for the Community (16:9 Visual Cards) */}
      <m.div variants={item} className="pt-4 space-y-5 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-cyan-400" />
            <span>Free &amp; Open-Source Apps for the Community</span>
          </h3>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-cyan-300 hover:text-cyan-200 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 hover:border-cyan-500/40 inline-flex items-center gap-1.5 transition-colors"
          >
            <FaGithub className="w-3.5 h-3.5" />
            <span>github.com/deshan-h</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {communityProjects.map((project) => (
            <div
              key={project.title}
              className="h-full bg-gradient-to-b from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 hover:border-cyan-500/45 transition-all duration-300 rounded-2xl p-4 sm:p-5 flex flex-col justify-between group shadow-lg hover:shadow-[0_0_25px_rgba(34,211,238,0.1)]"
            >
              <div>
                {/* 16:9 Showcase Image Header */}
                {project.image && (
                  <button
                    type="button"
                    onClick={() => openShowcase(project)}
                    aria-label={`View ${project.title} showcase graphic`}
                    className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-800/90 group-hover:border-cyan-500/35 bg-[#0d1117] mb-4 cursor-pointer block group/thumb"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      width="1000"
                      height="563"
                      className="w-full h-full object-cover group-hover/thumb:scale-[1.04] transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0f141e]/80 to-transparent pointer-events-none" />
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-950/85 text-emerald-300 border border-emerald-500/35 backdrop-blur-md">
                      {project.statusLabel}
                    </span>
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-950/85 text-cyan-200 border border-cyan-400/40 backdrop-blur-md">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </span>
                    </div>
                  </button>
                )}

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-block px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-[#111620] text-cyan-300 border border-cyan-500/25">
                    {project.badge}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2">
                  {project.title}
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <div className="space-y-4 mt-auto">
                {/* Action Buttons Row */}
                <div className="flex flex-wrap items-center gap-2">
                  {project.liveDemoUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => openPreview(project)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-400/45 hover:border-cyan-300 transition-colors cursor-pointer"
                        title="Interactive Live Preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 transition-colors"
                        aria-label={`Open ${project.title} live site`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live site</span>
                      </a>
                    </>
                  )}
                  {project.releaseUrl && (
                    <a
                      href={project.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-400/45 hover:border-cyan-300 transition-colors"
                      aria-label={`Download ${project.title} ${project.releaseLabel || project.statusLabel} release`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{project.releaseLabel || project.statusLabel}</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/70">
                  {project.tech.map((techItem) => (
                    <span
                      key={techItem}
                      className="px-2.5 py-1 text-[11px] font-mono font-medium bg-[#111620] text-slate-300 rounded-md border border-slate-800"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </m.div>

      {hasMountedPreview && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <ProjectPreviewModal project={previewProject} onClose={() => setPreviewProject(null)} />
          </Suspense>
        </ErrorBoundary>
      )}

      <PhotoLightbox
        isOpen={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        src={lightboxItem?.src}
        alt={lightboxItem?.alt}
        label={lightboxItem?.title}
        caption={lightboxItem?.title}
        maxWidthClass="max-w-4xl"
      />
    </m.section>
  );
}
