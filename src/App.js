import{useState} from "react"
import './App.css';
import JatekTer from './components/JatekTer';

function App() {
  
   /* const lista = ["X","X","X","X","X","X","X","X","X"]*/
   const [lista, setLista] = useState( ["","","","","","","","",""] )
  
   const [allapot,setAllpot] = useState("X");

   const [lepes,setLepes] = useState(1);
   
    function kattApp(index){
      
      console.log(index)
      const sl = [...lista]
      sl[index]=allapot;
      let sa=allapot;
      let lp= lepes;
      lp++
      
      if(sa ==="X"){
        setAllpot("O")
      }else{
        setAllpot("X")
      }
      setLista([...sl])
      setLepes(lp)
      console.log(lista)
    }
  return (
    <div className="App">
      <header className="App-header">
        <h1>TictacTo</h1>
      </header>
      <article>
        <JatekTer lista={lista} kattApp={kattApp} />
      </article>
      <footer>
        <p>A Következő játékos: {allapot}</p>
        <p>A {lepes}. lépésnél járunk</p>
      </footer>
    </div>
  );
}

export default App;
