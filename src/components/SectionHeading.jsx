export default function SectionHeading({ title, intro }) {
  return (
    <header className="section-head reveal">
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </header>
  )
}
