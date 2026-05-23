"use client"
import { useState } from "react";

export const Calculadora = () =>{

    const [conta,setConta] = useState<number[]>([]);
    const [conta2,setConta2] = useState<number[]>([]);
    const [soma,setSoma] = useState<string>('');
    const [resultado,setResultado] = useState<number|null>(null);

    const numerosCalc = [1,2,3,4,5,6,7,8,9,0];

    const calcula = () =>{
        const soma1 = Number(conta.join(''));
        const soma2 = Number(conta2.join(''));

        switch (soma) {
            case '+':
                setResultado(soma1+soma2);
            break;

            case '-':
                setResultado(soma1-soma2);
            break;

            case '*':
                setResultado(soma1*soma2);
            break;
        
            default:
                break;
        }
    }

    const apagar = () => {
        setConta([]);
        setConta2([]);
        setSoma('');
        setResultado(null)
    }

    return(
        <div className="w-100 h-150 bg-black/90 rounded-xl flex items-center justify-center flex-col md:text-4xl text-2xl">
            <div 
                className="w-70 md:w-90 h-30 bg-gray-600 my-4 p-4 flex justify-center items-center "
            >{!resultado ? `${conta.join('')} ${soma === '' ? '' : soma } ${conta2.join('')}` : `${resultado}`}</div>

            <div className="flex">

                <div className="grid grid-cols-3 gap-2">
                    {numerosCalc.map((num,index)=>(
                        <button 
                        className={`bg-gray-700 h-25 p-8 cursor-pointer
                            ${index === numerosCalc.length-1 ? 'col-start-2':''}`}
                            onClick={soma === '' ? 
                                (()=>setConta(estadoAnterior => [...estadoAnterior, num])) : 
                                (()=>setConta2(estadoAnterior => [...estadoAnterior, num]) )}
                        key={index}>{num}</button>
                    ))}
                </div>

                <div className="grid grid-row-4 gap-2 ml-2">
                    <button value="+" className="bg-blue-700 cursor-pointer" onClick={(e)=>setSoma(e.currentTarget.value)}>+</button>
                    <button value="-" className="bg-blue-700 cursor-pointer" onClick={(e)=>setSoma(e.currentTarget.value)}>-</button>
                    <button value="x" className="bg-blue-700 cursor-pointer" onClick={(e)=>setSoma(e.currentTarget.value)}>x</button>
                    <button value="" className="bg-blue-700 cursor-pointer columns-auto text-xl" onClick={()=>calcula()}>Enviar</button>
                    <button value="" className="bg-red-700 p-2 cursor-pointer columns-auto text-xl" onClick={()=>apagar()}>Apagar</button>
                </div>

            </div>

        </div>
    );
}