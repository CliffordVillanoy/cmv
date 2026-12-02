// Renders a trusted, local SVG string (src/lib/logos.ts). Never pass user input here.
export default function InlineSvg({ svg, className }: { svg: string; className?: string }) {
  return (
    <span aria-hidden="true" className={className} dangerouslySetInnerHTML={{ __html: svg }} />
  );
}
