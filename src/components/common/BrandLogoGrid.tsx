import { BRANDS, type BrandItem } from '../../data/brands';
import './BrandLogoGrid.css';

function BrandWordmark({ brand }: { brand: BrandItem }) {
  switch (brand.style) {
    case 'bold-blue':
      return (
        <span className="bm bm-samsung" style={{ color: brand.color }}>
          SAMSUNG
        </span>
      );
    case 'oneplus':
      return (
        <span className="bm bm-oneplus">
          <span className="bm-oneplus-mark" aria-hidden="true">1+</span>
          <span style={{ color: brand.color }}>OnePlus</span>
        </span>
      );
    case 'xiaomi':
      return (
        <span className="bm bm-xiaomi">
          <span className="bm-mi-box" aria-hidden="true">mi</span>
          <span>Redmi / Xiaomi</span>
        </span>
      );
    case 'realme':
      return <span className="bm bm-realme">realme</span>;
    case 'oppo':
      return <span className="bm bm-oppo">oppo</span>;
    case 'vivo':
      return <span className="bm bm-vivo">vivo</span>;
    case 'nokia':
      return <span className="bm bm-nokia">NOKIA</span>;
    case 'motorola':
      return (
        <span className="bm bm-moto">
          <span className="bm-moto-circle" aria-hidden="true">M</span>
          <span>motorola</span>
        </span>
      );
    case 'lenovo':
      return <span className="bm bm-lenovo">Lenovo</span>;
  }
}

interface BrandLogoGridProps {
  compact?: boolean;
}

export function BrandLogoGrid({ compact = false }: BrandLogoGridProps) {
  return (
    <div className={`brand-grid ${compact ? 'brand-grid-compact' : ''}`}>
      {BRANDS.map((brand) => (
        <div key={brand.id} className="brand-card" title={`${brand.name} repair supported`}>
          <BrandWordmark brand={brand} />
        </div>
      ))}
    </div>
  );
}
