import ProductCard from './ProductCard';

export default function ProductGrid({ products }) {
  if (!products.length)
    return <p className="text-slate-400 text-center mt-10">Sin resultados.</p>;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}