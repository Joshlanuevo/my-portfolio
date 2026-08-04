import { education } from '../data/resume'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-3xl px-6 py-16">
      <SectionHeading title="Education" />
      <div className="mt-10 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{education.degree}</h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{education.school}</p>
        </div>
        <p className="font-mono text-xs text-gray-500 dark:text-gray-500">{education.period}</p>
      </div>
    </section>
  )
}
