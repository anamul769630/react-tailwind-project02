import React from 'react'

function IncomeExpence({income,expance}) {
  return (
    <>
    <div className='flex justify-between px-6'>
        <div>
            <h3>Total Income</h3>
            <p>{income}</p>
        </div>
        <div>
            <h3>Total Expence</h3>
            <p>{expance}</p>
        </div>
    </div>
    </>
    
  )
}

export default IncomeExpence