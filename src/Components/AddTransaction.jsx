import React, { useState } from 'react'

function AddTransaction({AddTransacte}) {
  const [text,setText]=useState("");
  const [amount,setAmount]=useState(0);
  const handleSubmit=(e)=>{
    e.preventDefault()
    if(text==="" || amount===0) return;
    AddTransacte({id:Math.random(),text,amount: +amount});
    setText("")
    setAmount(0)
  }
  return (
    <>
    <form onSubmit={handleSubmit} className='flex flex-col justify-center items-center'>
        <input type="text" value={text} placeholder='text commit' className='p-2 m-2 border border-indigo-700' onChange={(e)=>setText(e.target.value)} />
        <input type="number" value={amount} placeholder='text amount' className='p-2 m-2 border border-indigo-700' onChange={(e)=>setAmount(e.target.value)} />
        <button type='submit' className='bg-blue-500 text-white p-2 rounded'>Add Amount</button>
    </form>
    </>
  )
}

export default AddTransaction