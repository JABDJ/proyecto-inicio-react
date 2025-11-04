import React, { useEffect, useState } from 'react';
import Header from '../componentes/Header';
import ProductGrid from '../componentes/ProductGrid';
import CategoryDrawer from '../componentes/CategoryDrawer';
import { obtenerProductos } from '../services/productosService';

export default function Home() {
  const [catOpen, setCatOpen] = useState(false);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);

  useEffect(() => {
    obtenerProductos({ categoria: category, busqueda: search }).then(setProducts);
  }, [category, search]);

  return (
    <div className="h-screen bg-slate-900 text-white flex flex-col">
      <Header
        onSearch={setSearch}
        openCategories={() => setCatOpen(true)}
      />

      <main className="flex-1 overflow-y-auto">
        <ProductGrid products={products} />
      </main>

      {/* Drawer oculto → se desliza */}
      <CategoryDrawer
        open={catOpen}
        onClose={() => setCatOpen(false)}
        onSelect={setCategory}
      />
    </div>
  );
}