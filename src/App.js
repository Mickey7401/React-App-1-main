import './App.css';
import Sidebar from './components/Sidebar.jsx';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <p>Sidebar 1</p>
        <Sidebar
  initialMenuItems={[
    "Albert Eggstein",
    "Attila the Hen",
    "Dixie Chick",
    "Gregory Peck",
    "Mary Poopins",
  ]}
/>
      </header>
    </div>
  );
}

export default App;
