import { contact, earliestExperienceStart, getSummary } from '../data/resume'
import { yearsOfExperience } from '../lib/date'
import { GitHubIcon, LinkedInIcon, LocationIcon, MailIcon, PhoneIcon } from './icons'

export default function Hero() {
  const summary = getSummary(yearsOfExperience(earliestExperienceStart))

  return (
    <section id="top" className="mx-auto max-w-3xl px-6 pb-16 pt-14 sm:pt-20">
      <div className="flex flex-col-reverse items-center gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full">
          <p className="fade-up font-mono text-xs uppercase tracking-widest text-gray-500 dark:text-gray-500">
            {contact.title}
          </p>
          <h1
            className="fade-up mt-3 text-4xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-5xl"
            style={{ animationDelay: '80ms' }}
          >
            {contact.name}
          </h1>
          <p
            className="fade-up mt-6 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-400"
            style={{ animationDelay: '160ms' }}
          >
            {summary}
          </p>
        </div>

        <div className="fade-up relative shrink-0" style={{ animationDelay: '240ms' }}>
          <div
            aria-hidden
            className="absolute inset-x-0 top-5 mx-auto h-44 w-44 rounded-full bg-gray-200 dark:bg-gray-800 sm:h-56 sm:w-56"
          />
          <img
            src="/profile.png"
            alt={contact.name}
            width={460}
            height={900}
            className="relative h-72 w-auto object-contain sm:h-96"
          />
        </div>
      </div>

      <div
        className="fade-up mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600 dark:text-gray-400"
        style={{ animationDelay: '320ms' }}
      >
        <span className="flex items-center gap-2">
          <LocationIcon /> {contact.location}
        </span>
        <a
          href={`mailto:${contact.email}`}
          className="flex items-center gap-2 transition-colors hover:text-gray-900 dark:hover:text-white"
        >
          <MailIcon /> {contact.email}
        </a>
        <a
          href={`tel:${contact.phone.replace(/\s/g, '')}`}
          className="flex items-center gap-2 transition-colors hover:text-gray-900 dark:hover:text-white"
        >
          <PhoneIcon /> {contact.phone}
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 transition-colors hover:text-gray-900 dark:hover:text-white"
        >
          <LinkedInIcon /> LinkedIn
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 transition-colors hover:text-gray-900 dark:hover:text-white"
        >
          <GitHubIcon /> GitHub
        </a>
      </div>
    </section>
  )
}