import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumb = ({ items, className }: BreadcrumbProps) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-[12px] sm:text-[14px] text-brown/75 ${className ?? ""}`}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={`${item.label}-${index}`}>
            {index > 0 && <span className="mx-2">/</span>}
            {!isLast && item.href ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-black"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "font-medium text-black" : ""}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
