
import './App.css'
import Header from './Components/Header'

import Balance from './Components/Balance'
import IncomeExpence from './Components/IncomeExpence'
import TransactionList from './Components/TransactionList'
import AddTransaction from './Components/AddTransaction'
import { useState } from 'react'





function App() {
 
   const [transactions,setTransactions]=useState([])
   
   const AddTransacte= (transaction)=>{
    setTransactions([...transactions,transaction])}
    //balance
   const CalculateBalance=()=>{
    return transactions.reduce((acc,transaction)=>acc+transaction.amount,0 )}
   
   const CalculateIncome =()=>{
    return transactions
    .filter((transaction)=>transaction.amount)
    .reduce((acc,transaction)=>acc+transaction.amount,0 )
   }

   const CalculateExpance =()=>{
    return transactions
    .filter((transaction)=>transaction.amount<0)
    .reduce((acc,transaction)=>acc+transaction.amount,0 )
   }
  return (
    <>
      
      <Header/>
      <Balance balance={CalculateBalance()} />
      <IncomeExpence income={CalculateIncome()} expance={CalculateExpance()} />
      <TransactionList transactions={transactions} />
      <AddTransaction AddTransacte={AddTransacte} />
      
      

    </>
  )
}

export default App
