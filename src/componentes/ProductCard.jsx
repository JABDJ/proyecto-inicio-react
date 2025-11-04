export default function ProductCard({ product }) {
  return (
    <div className="group relative bg-slate-800 rounded-xl p-4 shadow hover:shadow-cyan-400/20 transition">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="rounded-lg h-40 w-full object-cover"
      />
      <div className="mt-3">
        <h3 className="text-white font-semibold truncate">{product.title}</h3>
        <p className="text-slate-400 text-sm line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-cyan-400 font-bold">${product.price}</span>
          <button className="btn btn-xs btn-primary">Agregar</button>
        </div>
      </div>
    </div>
  );
}