import { useState } from 'react';
import './App.css';

import type { Products } from './interface/Product';

import Formulario from './components/Formulario/Formulario';
import ListaProdutos from './components/Produtos/Produtos';

function App() {

  const [products, setProducts] = useState<Products[]>([]);
  const [nextId, setNextId] = useState(1);

  function handleRemove(id: number) {

    const updatedArray = products.filter((item) => {
      return item.id !== id;
    });

    setProducts(updatedArray);
  }

  return (
    <div className='container'>

      <h1 className='titulo'>Lista de Compras!</h1>

      <Formulario
        products={products}
        setProducts={setProducts}
        nextId={nextId}
        setNextId={setNextId}
      />

      <ListaProdutos
        products={products}
        handleRemove={handleRemove}
      />

    </div>
  );
}

export default App;