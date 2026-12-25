export interface BrandItem {
  id: string;
  name: string;
  color: string;
  style: 'bold-blue' | 'oneplus' | 'xiaomi' | 'realme' | 'oppo' | 'vivo' | 'nokia' | 'motorola' | 'lenovo';
}

export const BRANDS: BrandItem[] = [
  { id: 'samsung', name: 'Samsung', color: '#1428A0', style: 'bold-blue' },
  { id: 'oneplus', name: 'OnePlus', color: '#F50514', style: 'oneplus' },
  { id: 'xiaomi', name: 'Redmi / Xiaomi', color: '#FF6900', style: 'xiaomi' },
  { id: 'realme', name: 'realme', color: '#D97706', style: 'realme' },
  { id: 'oppo', name: 'OPPO', color: '#046A38', style: 'oppo' },
  { id: 'vivo', name: 'vivo', color: '#415FFF', style: 'vivo' },
  { id: 'nokia', name: 'Nokia', color: '#124191', style: 'nokia' },
  { id: 'motorola', name: 'Motorola', color: '#005A9C', style: 'motorola' },
  { id: 'lenovo', name: 'Lenovo', color: '#E2231A', style: 'lenovo' },
];
