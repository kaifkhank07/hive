interface MapEmbedProps {
  src: string;
  title: string;
  loading?: "lazy" | "eager";
  className?: string;
}

export default function MapEmbed({
  src,
  title,
  loading = "lazy",
  className = "",
}: MapEmbedProps) {
  return (
    <iframe
      title={title}
      src={src}
      width="100%"
      height="100%"
      loading={loading}
      className={`block h-full w-full border-0 ${className}`.trim()}
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
