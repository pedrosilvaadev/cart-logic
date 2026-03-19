import { useState } from 'react';
import './App.css';

const PRODUCTS = [
  { id: 1, name: 'iPhone 14', price: 7000, category: 'phone' },
  { id: 2, name: 'Samsung S23', price: 5000, category: 'phone' },
  { id: 3, name: 'MacBook Pro', price: 15000, category: 'laptop' },
  { id: 4, name: 'Dell XPS', price: 12000, category: 'laptop' },
  { id: 5, name: 'AirPods', price: 1200, category: 'accessory' },
  { id: 6, name: 'Mouse Logitech', price: 300, category: 'accessory' },
  { id: 7, name: 'Teclado Mecânico', price: 800, category: 'accessory' },
];

type Product = (typeof PRODUCTS)[number];

function formatPrice(price: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(price);
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  category: string;
  quantity: number;
}
const ITEMS_PER_PAGE = 3;
function App() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const productsFiltered: Product[] = (
    search.trim() !== ''
      ? PRODUCTS.filter((p) =>
          p.name.toLowerCase().includes(search.toLowerCase())
        )
      : PRODUCTS
  ).slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleAddCartItem = (product: Product) => {
    setCartItems((prevState) => {
      const findItem = prevState.find((s) => s.id === product.id);

      if (findItem) {
        return prevState.map((state) => {
          if (state.id === product.id) {
            return { ...state, quantity: state.quantity + 1 };
          }
          return state;
        });
      }

      return [...prevState, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveCartItem = (product: Product) => {
    setCartItems((prevState) => {
      const findItem = prevState.find((s) => s.id === product.id);

      if (!findItem) return prevState;

      if (findItem.quantity === 1) {
        return prevState.filter((item) => item.id !== product.id);
      }

      return prevState.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const totalCart = cartItems.reduce(
    (acc, obj) => acc + obj.price * obj.quantity,
    0
  );

  return (
    <>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      {productsFiltered.map((p) => {
        return (
          <div className="flex" key={p.id}>
            <p>
              {p.name}
              {'  '}
              {formatPrice(p.price)}
            </p>

            <button onClick={() => handleAddCartItem(p)}>Add cart</button>
          </div>
        );
      })}

      <div className="flex">
        <button
          disabled={page === 1 || productsFiltered.length === 0}
          onClick={() => setPage((prevState) => prevState - 1)}
        >
          Previous
        </button>
        <button
          disabled={
            page * ITEMS_PER_PAGE < productsFiltered.length ||
            productsFiltered.length === 0
          }
          onClick={() => setPage((prevState) => prevState + 1)}
        >
          Next
        </button>
      </div>

      <div className="">
        <p>Cart</p>

        {cartItems.length === 0 && <p>Empty cart</p>}

        {cartItems.map((c) => {
          return (
            <div key={c.id} className={'flex'}>
              <p>{c.name}</p>
              <p> {formatPrice(c.price)}</p>
              <p>{c.quantity}</p>
              <button onClick={() => handleRemoveCartItem(c)}>
                Remove item
              </button>
            </div>
          );
        })}

        <p>{`Total cart: ${formatPrice(totalCart)}`}</p>
      </div>
    </>
  );
}

export default App;
