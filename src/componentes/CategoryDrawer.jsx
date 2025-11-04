import { useCategorias } from '../hooks/useCategorias';

// Emoji por categoría (puedes ampliar)
const emojiMap = {
  beauty: '🪞',
  skincare: '🧴',
  fragrances: '🌸',
  'mens-shirts': '👕',
  'mens-shoes': '👖',
  'womens-dresses': '👗',
  'womens-shoes': '👠',
  'womens-jewellery': '💍',
  'sunglasses': '🕶️',
  'automotive': '🚗',
  'motorcycle': '🏍️',
  'lighting': '💡',
  'furniture': '🪑',
  'home-decoration': '🏠',
  'laptops': '💻',
  'smartphones': '📱',
  'groceries': '🛒',
  default: '📦',
};

export default function CategoryDrawer({ open, onClose, onSelect }) {
  const cats = useCategorias();

  return (
    <div
      className={`fixed top-0 left-0 h-full bg-slate-800 text-white shadow-2xl
                  transform transition-transform duration-300 z-50
                  ${open ? 'translate-x-0' : '-translate-x-full'} w-64`}
    >
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        <h2 className="font-bold text-lg">Categorías</h2>
        <button onClick={onClose} className="btn btn-ghost btn-sm btn-circle">✕</button>
      </div>

      <ul className="menu p-2 overflow-y-auto">
        {cats.map((c) => (
          <li key={c} className="mb-2">
            <button
              onClick={() => {
                onSelect(c);
                onClose();
              }}
              className="flex items-center gap-3 w-full p-2 rounded hover:bg-slate-700 transition"
            >
              <span className="text-2xl">{emojiMap[c] || emojiMap.default}</span>
              <span className="capitalize">{c.replace('-', ' ')}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}