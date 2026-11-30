
import './App.css';
import { useState } from 'react';
import Cards from './components/cards';

function App() {

  // const [counter , setCounter] = useState(10)

  // return (
  //   <div>
  //     <button onClick ={() => setCounter(counter + 1)}> add counter</button>
  //     <h2>{counter}</h2>
  //   </div>
  // );

  const [products, setProducts] = useState([
    { price: 10, image: '5.jpg' },
    { price: 50, image: '5.jpg' },
    { price: 200, image: '5.jpg' },
  ]);

  return (
    <div className="App">
      {
      products.map((item) => (
        <Cards key={item.id} price={item.price} image={item.image} />
      ))}
    </div>
  );
}

export default App;
