import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyinfo'


function App() {

  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)

  const options = Object.keys(currencyInfo || {})

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])

  }

  return (
    <div
      className='w-full h-screen flex flex-wrap justify-center
  items-center bg-cover bg-no-repeat'
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/14421753/pexels-photo-14421753.jpeg ')`
      }}
    >
      <div className='w-full'>
        <div className='w-full max-w-md mx-auto
     border border-gray-60 rounded-lg p-5
     backdrop-blur-sm bg-white/30'>

          
          <form onSubmit={(e) => {
  e.preventDefault();
  convert()
}}>

  {/* FROM */}
  <div className='w-full mb-4'>
    <InputBox
  label="From"
  amount={amount}
  currencyOptions={options}
  onAmountChange={(amount) => setAmount(amount)}   // ✅ ye line add karo
  onCurrencyChange={(currency) => setFrom(currency)}
  selectCurrency={from}
/>
  </div>

  {/* SWAP BUTTON */}
  <div className='relative w-full flex justify-center'>
    <button
      type='button'
      className='absolute -top-3 border-2 border-white rounded-md 
      bg-blue-600 text-white px-3 py-1'
      onClick={swap}
    >
      swap
    </button>
  </div>

  {/* TO */}
  <div className='w-full mt-4 mb-4'>
    <InputBox
      label="To"
      amount={convertedAmount}
      currencyOptions={options}
      onCurrencyChange={(currency) => setTo(currency)}
      selectCurrency={to}
      amountDisable
    />
  </div>

  {/* BUTTON */}
  <button
    type='submit'
    className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'
  >
    convert {from.toUpperCase()} to {to.toUpperCase()}
  </button>

</form>

        </div>
      </div>
    </div>
  )
}

export default App
