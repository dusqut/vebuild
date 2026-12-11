'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { CaseStudy } from '@/lib/data/projects';
import { SOLUTION_DIVISIONS } from '@/lib/data/solutions';
import ProjectVisual from './ProjectVisual';

interface WorkPortfolioClientProps {
  projects: CaseStudy[];
}

export default function WorkPortfolioClient({
  projects,
}: WorkPortfolioClientProps) {
  const [selectedDivision, setSelectedDivision] = useState<string>('all');

  const filtered =
    selectedDivision === 'all'
      ? projects
      : projects.filter((p) =>
          p.divisionSlugs.includes(
            selectedDivision as CaseStudy['divisionSlugs'][number]
          )
        );

  return (
    <div>
      {/* Filter Bar */}
      <div className="mb-10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedDivision('all')}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            selectedDivision === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          All Projects ({projects.length})
        </button>
        {SOLUTION_DIVISIONS.map((division) => {
          const count = projects.filter((p) =>
            p.divisionSlugs.includes(division.slug)
          ).length;
          if (count === 0) return null;
          const active = selectedDivision === division.slug;
          return (
            <button
              key={division.slug}
              type="button"
              onClick={() => setSelectedDivision(division.slug)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {division.shortTitle} ({count})
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <ProjectVisual project={project} compact />

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                  {project.industry}
                </span>
                <span className="rounded-md bg-teal-50 px-2.5 py-1 font-medium text-teal-800">
                  {project.projectKind} · {project.status}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-slate-900">
                <Link
                  href={`/work/${project.slug}`}
                  className="transition-colors hover:text-blue-700"
                >
                  {project.name}
                </Link>
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {project.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : project.internalRoute ? (
                  <Link
                    href={project.internalRoute}
                    className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:text-teal-900"
                  >
                    <span>Open Live Tool</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
