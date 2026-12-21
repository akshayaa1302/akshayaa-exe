// A CSS paper-cut botanical accent: deliberately decorative, no external images.
export default function PaperBotanical({ className = '' }: { className?: string }) {
  return (
    <div className={`paper-botanical ${className}`} aria-hidden="true">
      <span className="botanical-stem"/>
      {Array.from({ length: 8 }, (_, i) => <span key={i} className={`botanical-leaf leaf-${i + 1}`}/>)}
    </div>
  )
}
