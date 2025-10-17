import "./jatekter.css"
import React from 'react'
import Elem from './Elem'

export default function JatekTer(props){
    
    
    return(
        <>
        <h2>Jatéktér</h2>
        <div className='jatekter'>

        {
            props.lista.map( (adat,index)=>{

                return (
                    <Elem adat={adat} key={index} kattApp={props.kattApp} index={index}/>
                )
            }
            )
        }
            
            
        </div>  
      </>  
        
    )
}

