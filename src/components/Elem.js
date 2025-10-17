import React from 'react'

export default function Elem(props){

    function katt(){
        
        props.kattApp(props.index)
    }

    return(
        <div className="elem" onClick={katt}>{props.adat}</div>
    )
}