import { certifications } from '../data/resume'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-3xl px-6 py-16">
      <SectionHeading title="Certifications" />
      <ul className="mt-10 space-y-4">
        {certifications.map((cert) => (
          <li key={cert.title} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-sm text-gray-800 dark:text-gray-300">
              {cert.title} <span className="text-gray-500 dark:text-gray-500">· {cert.issuer}</span>
            </p>
            <p className="font-mono text-xs text-gray-500 dark:text-gray-500">{cert.date}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
