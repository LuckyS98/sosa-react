
import NavBar from './components/NavBar.jsx'
import ItemlistContainer from './components/ItemListContainer'
import './App.css';


function App() {
  return (
    <div className="App">
      <NavBar />
      <ItemlistContainer greeting="¡Bienvenidos a lucky´s empanadas!" />
    </div>
  );
}
export default App;