import "@/components/studio/studio.css"

/** Page change: the four bars of the logo lift away. CSS only, so the content is in the page from the first byte. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="w27-lift" aria-hidden="true"><i /><i /><i /><i /></div>
      {children}
    </>
  )
}
