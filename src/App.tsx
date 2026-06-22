import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

import logoImg from './assets/logo.png'

interface infoProps {
  title: string
  gasolina: string | number
  alcool: string | number
}

function App() {

  const [gasolinaInput, setGasolinaInput] = useState(0)
  const [alcoolInput, setAlcoolInput] = useState(0)
  const [resultado, setresultado] = useState("")

  const [info, setInfo] = useState<infoProps>()

  function calcular(event: FormEvent) {
    event.preventDefault();

    let calculo = (alcoolInput / gasolinaInput)

    if (calculo <= 0.7) {
      setInfo({
        title: "Compensa usar Álcool",
        gasolina: formatarMoeda(gasolinaInput),
        alcool: formatarMoeda(alcoolInput)
      })

      setresultado("1")
    }
    else {
      setInfo({
        title: "Compensa usar Gasolina",
        gasolina: formatarMoeda(gasolinaInput),
        alcool: formatarMoeda(alcoolInput)
      })

      setresultado("1")
    }
  }

  function formatarMoeda(valor: Number) {
    let valorFormatado = valor.toLocaleString("pt-br",
      {
        style: "currency",
        currency: "BRL"
      })

    return valorFormatado
  }

  return (
    <div className='container'>
      <main>

        <img className='logo'
          src={logoImg}
          alt="logo da calculadora de gasolina ou alcool" />

        <div className='title'>
          <h1>Qual melhor opção?</h1>
        </div>

        <form onSubmit={calcular}>

          <div className='inputform'>
            <label>Álcool (preço por litro)</label>

            <input
              placeholder='Digite o valor'
              type="number"
              min="1"
              step="0.01"
              required
              value={alcoolInput === 0 ? '' : alcoolInput}
              onChange={(e) => setAlcoolInput(Number(e.target.value))}
            />
          </div>

          <div className='inputform'>
            <label className='textofinput'>Gasolina (preço por litro)</label>

            <input
              placeholder='Digite o valor'
              type="number"
              min="1"
              step="0.01"
              required
              value={gasolinaInput === 0 ? '' : gasolinaInput}
              onChange={(e) => setGasolinaInput(Number(e.target.value))}
            />
          </div>

          <button className="subbuttom" type="submit">Calcular</button>

        </form>


        {resultado !== '' && (
          <section className='result'>
            <h2 className='resultitle'>{info?.title}</h2>

            <div className='numberesult'>
              <span>Álcool {info?.alcool}</span>
              <span>Gasolina {info?.gasolina}</span>
            </div>

          </section>)}

      </main>
    </div>
  )
}

export default App
