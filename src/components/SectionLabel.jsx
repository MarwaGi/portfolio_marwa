export default function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="w-8 h-px bg-[#183B2E]" />
      <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#183B2E]">
        {children}
      </span>
    </div>
  )
}
