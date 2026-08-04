import { contact } from '../data/resume'
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-6 py-10 text-sm text-gray-500 dark:text-gray-500 sm:flex-row sm:justify-between">
        <p>
          © {year} {contact.name}
        </p>
        <div className="flex items-center gap-4">
          <a href={`mailto:${contact.email}`} aria-label="Email" className="transition-colors hover:text-gray-900 dark:hover:text-white">
            <MailIcon />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-gray-900 dark:hover:text-white"
          >
            <LinkedInIcon />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-gray-900 dark:hover:text-white"
          >
            <GitHubIcon />
          </a>
          <a href="#top" className="transition-colors hover:text-gray-900 dark:hover:text-white">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
