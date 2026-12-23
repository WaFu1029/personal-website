/** Renders the two bits of markup writing entries use: *italics* and [links](https://…). */
export default function InlineText({ text }: { text: string }) {
  return text
    .split(/(\*[^*]+\*|\[[^\]]+\]\(https?:[^)]+\))/)
    .map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\((https?:[^)]+)\)$/);
      if (link) {
        return (
          <a key={i} href={link[2]} target="_blank" rel="noreferrer" className="underline">
            {link[1]}
          </a>
        );
      }
      if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
      return part;
    });
}
