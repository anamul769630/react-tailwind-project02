import React from 'react'

function TransactionList({transactions}) {
  return (
    <>
     <ul className='px-3 py-2'>
        {transactions.map((transaction)=>(
            <li className={transaction.amount>0? 'bg-green-100 flex justify-between ':'bg-red-200 flex justify-between '} >
              {transaction.text}
              <span>{transaction.amount}</span>
            </li>)
          )}
        

     </ul>
    </>
  )
}

export default TransactionList