import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps {
  items: { label: string; to?: string }[];
  onDark?: boolean;
}

export function Breadcrumb({ items, onDark = false }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`breadcrumb ${onDark ? 'breadcrumb-on-dark' : ''}`}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            {idx > 0 && <ChevronRight size={14} aria-hidden="true" />}
            {isLast || !item.to ? (
              <span className="breadcrumb-current" aria-current={isLast ? 'page' : undefined}>
                {item.label}
              </span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
