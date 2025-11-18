import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from '../redux/counterSlice'

function Counter() {
    const {count} = useSelector(state=>state.counterReducer)
    const [amount,setAmount] = useState(0)
    const dispatch = useDispatch()
    
    const handleIncrement = ()=>{
        if(!amount || amount<0){
            alert("Invalid Amount")
        }else{
            // +amount is used to parse string to number
            dispatch(incrementByAmount(+amount))
        }
        setAmount("")
    }
    
  return (
    <div className='container-fluid'>
        <h1 className='mt-5'>Counter</h1>

        <div className='row'>
            <div className='col-md-3'></div>
                <div className='col-md-6'>
                    <div className='my-5 p-5 border rounded'>
                        <h1 style={{fontSize:'150px'}} className='text-danger'>{count}</h1>
                        <div className='d-flex justify-content-evenly my-3'>
                            <button onClick={()=>dispatch(decrement())} className='btn btn-warning'>Decrement</button>
                            <button onClick={()=>dispatch(reset())} className='btn btn-danger'>Reset</button>
                            <button onClick={()=>dispatch(increment())} className='btn btn-success'>Increment</button>
                        </div>
                        <div className='d-flex align-items-center mt-3'>
                            <input value={amount} onChange={e=>setAmount(e.target.value)} type="text" className='form-control' placeholder='Amount' />
                            <button onClick={handleIncrement} className='btn btn-primary ms-2'>Increment By Amount</button>
                        </div>
                    </div>
                </div>
            
        </div>
        <div></div>
    </div>
  )
}

export default Counter