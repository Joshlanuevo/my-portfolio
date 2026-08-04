export default function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="whitespace-nowrap font-mono text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-500">
        {title}
      </h2>
      <span className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
    </div>
  )
}
