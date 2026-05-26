import type { Products } from "../../interface/Product";
import './Produtos.css'

interface ListaProdutosProps {
  products: Products[];
  handleRemove: (id: number) => void;
}

export default function ListaProdutos({products,handleRemove}: ListaProdutosProps) {

  return (
    <div>

      {products.map((product) => (

        <div className="card_produtos" key={product.id}>

          <p className="produtos">
            {product.name} - Quantidade: {product.quantidade}
          </p>

          <button className="button_card" onClick={() => handleRemove(product.id)}>
            X
          </button>

        </div>

      ))}

    </div>
  );
}