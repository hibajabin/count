import React , {useState} from 'react'


const App = () => {
    let [count, setCount] = useState(0)
    let funInc = ()=>{
        if(count<10){
            setCount(count+1)
        }
        
    }
    let funDec = ()=>{
        if(count>1){
            setCount(count-1)
        }
        
    }

    return(
        <div className='bg'>
            
        <button className='inc' onClick={funInc}>+</button>
        <div className='count'> {count}</div>
        <button className='dec' onClick={funDec}>-</button>
        <div className='text'>{count<5?<h2>less than 5</h2>:<h2>greater than 5</h2>}</div>
        </div>
    )
}
export default App