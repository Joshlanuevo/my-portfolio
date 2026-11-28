import { experience } from '../data/resume'
import { formatDuration, formatPeriod } from '../lib/date'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-3xl px-6 py-16">
      <SectionHeading title="Work Experience" />
      <ol className="mt-10 space-y-10 border-l border-gray-200 dark:border-gray-800">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.role}-${job.start.year}-${job.start.month}`} className="relative pl-8">
            <span className="absolute -left-[5px] top-1.5 flex h-2.5 w-2.5">
              <span
                aria-hidden
                className="animate-slow-ping absolute inline-flex h-full w-full rounded-full bg-gray-400 dark:bg-gray-600"
                style={{ animationDelay: `${i * 600}ms` }}
              />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-white bg-gray-400 dark:border-gray-950 dark:bg-gray-600" />
            </span>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                {job.role}{' '}
                <span className="font-normal text-gray-500 dark:text-gray-500">· {job.company}</span>
              </h3>
              <p className="font-mono text-xs text-gray-500 dark:text-gray-500">
                {formatPeriod(job.start, job.end)} · {formatDuration(job.start, job.end)}
              </p>
            </div>
            {job.companyDetail && (
              <p className="mt-0.5 text-sm italic text-gray-500 dark:text-gray-500">{job.companyDetail}</p>
            )}
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-gray-400 dark:bg-gray-600" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}