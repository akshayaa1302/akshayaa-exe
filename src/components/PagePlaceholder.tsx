interface PagePlaceholderProps {
  title: string
  subtitle: string
}

export default function PagePlaceholder({ title, subtitle }: PagePlaceholderProps) {
  return (
    <section className="py-12 sm:py-20">
      <h1 className="font-editorial text-6xl font-medium leading-none sm:text-8xl">{title}</h1>
      <p className="mt-6 max-w-xl font-handwritten text-3xl">{subtitle}</p>
      <div className="my-10 h-px w-full bg-sage/60" />
      <div className="max-w-xl border border-dashed border-sage p-8">
        <p className="font-pixel text-sm">WORK IN PROGRESS</p>
        <p className="mt-4 text-sm leading-relaxed">
          This little corner of my digital world is still being put together.
        </p>
      </div>
    </section>
  )
}
