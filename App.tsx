import { useState } from 'react'
import './App.css'
import QuoteCard from './components/QuoteCard';
import Button from './components/Button';
import Footer from './components/Footer';
import Header from './components/Header';

interface Quote {
  content: string;
  id: number;
}

function App() {
  const [quote, setQuote] = useState<Quote | null>(null)

  async function fetchQuote(){
    const res = await fetch(`https://api.adviceslip.com/advice?${Date.now()}`);
    const data = await res.json();
    setQuote({content: data.slip.advice, id: data.slip.id});
  }

  return (
    <div className='flex flex-col min-h-screen bg-gradient-to-bl from-blue-50 via-purple-400 to-pink-700'>
      <Header />
      <main className=' flex-1 items-center justify-center flex flex-col'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'> Conselhos da Manu</h1>
        

      {quote && <QuoteCard content={quote.content} id={quote.id}/>}

      <Button onClick={fetchQuote}>Clique aqui</Button>
      </main>
      
      <Footer />
    </div>
   
  )
}

export default App
