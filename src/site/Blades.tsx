// One hundred blades of grass; the lit ones are the percentage.
const H = Array.from({ length: 100 }, (_, i) => [34 + ((i * 37) % 23), ((i * 53) % 9) - 4]);

export default function Blades({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <figure className="bl">
      <svg viewBox="0 0 600 62" preserveAspectRatio="none" aria-hidden="true">
        {H.map(([h, lean], i) => (
          <path key={i} className={i < n ? 'is-lit' : ''} d={`M${i * 6 + 0.8} 62Q${i * 6 + 1} ${62 - h * 0.6} ${i * 6 + 3 + lean} ${62 - h}Q${i * 6 + 4.4} ${62 - h * 0.5} ${i * 6 + 5.2} 62z`} />
        ))}
      </svg>
      <figcaption><strong>{n}%</strong><span>{children}</span></figcaption>
    </figure>
  );
}
