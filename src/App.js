
import './App.css';
import Cards from './components/cards';

function App() {
  return (
    <div className="App">
      <Cards price="10" image="5.jpg"/>
      <Cards price="50" image="5.jpg"/>
      <Cards price="200" image="5.jpg"/>
    </div>
  );
}

export default App;