import { useState } from "react";
import type { Products } from "../../interface/Product";
import './Formulario.css'

interface FormularioProps {
  products: Products[];
  setProducts: React.Dispatch<React.SetStateAction<Products[]>>;
  nextId: number;
  setNextId: React.Dispatch<React.SetStateAction<number>>;
}

export default function Formulario({ products, setProducts, nextId, setNextId }: FormularioProps) {

  const [name, setName] = useState('');
  const [quantidade, setQuantidade] = useState(0);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const newProduct: Products = {
      id: nextId,
      name,
      quantidade
    };

    setProducts([...products, newProduct]);

    setNextId(nextId + 1);

    setName('');
    setQuantidade(0);
  }

  return (
    <form id="form" onSubmit={handleSubmit}>

      <input 
        type="text"
        placeholder="Nome Produto"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Qtd do Produto"
        required
        value={quantidade}
        onChange={(e) => setQuantidade(Number(e.target.value))}
      />

      <button className="button_add" type="submit">
        Adicionar
      </button>

    </form>
  );
}