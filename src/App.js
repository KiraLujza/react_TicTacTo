import{useState} from "react"
import './App.css';
import JatekTer from './components/JatekTer';

function App() {
  
   /* const lista = ["X","X","X","X","X","X","X","X","X"]*/
  
  
   const [allapot,setAllpot] = useState("X");

   
  return (
    <div className="App">
      <header className="App-header">
        <h1>TictacTo</h1>
      </header>
      <article>
        <JatekTer />
      </article>
      <footer>
        <p>A Következő játékos: {allapot}</p>
        <p>A {lepes}. lépésnél járunk</p>
      </footer>
    </div>
  );
}

export default App;
