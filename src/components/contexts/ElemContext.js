import { createContext } from "react";
import { useState } from "react";

export const ElemContext = createContext("");

export const ElemProvider = ({children}) =>{

     const [lista, setLista] = useState( ["","","","","","","","",""] )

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

    return(
         <ElemContext.Provider value={{lista, allapot, kattApp}}>
              {children}
            </ElemContext.Provider>
    )
}