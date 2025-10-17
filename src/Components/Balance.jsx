import React from 'react'

function Balance({balance}) {
  return (
    <div className='text-center'>
        <h2 className='font-semibold text-xl'>My Balance</h2>
        <h3 className='font-semibold text-xl'>{balance}</h3>
    </div>
  )
}

export default Balance