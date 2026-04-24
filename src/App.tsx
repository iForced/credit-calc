import { useState } from 'react'

interface State {
  cost: number
  initialFee: number
  percent: number
  percentGrace: number
  desiredGracePayment: number
}

export const App = () => {
  const defaultValues: State = {
    cost: 0,
    initialFee: 0,
    percent: 0,
    percentGrace: 0,
    desiredGracePayment: 0,
  }

  const savedState = localStorage.getItem('state')

  const defaultState: State = savedState ? JSON.parse(savedState) : defaultValues

  const [ state, setState ] = useState<State>(defaultState)

  const graceCoefficient = state.percentGrace / 12
  const mainCoefficient = state.percent / 12

  const loanAmount = state.cost - state.initialFee

  const gracePayment = graceCoefficient * loanAmount / 100
  const mainPayment = mainCoefficient * loanAmount / 100
  const mainLowerPayment = (loanAmount - ((state.desiredGracePayment - gracePayment) * 12)) * mainCoefficient / 100

  const onChange = (fieldName: keyof State, value: string) => {
    const currentState = localStorage.getItem('state')

    const parsedState: State = currentState ? JSON.parse(currentState) : undefined

    const changedState = {...parsedState, [fieldName]: value}

    const stringifyState = JSON.stringify(changedState)

    localStorage.setItem('state', stringifyState)

    setState((prevState)  => ({ ...prevState, [fieldName]: value }))
  }

  return (
    <div className="w-[800px] mx-auto space-y-12">
      <div>
        <div className="flex justify-between space-x-8 w-full p-4 *:flex-1">
          <label htmlFor="cost">Стоимсоть недвижимости</label>
          <input className="border border-solid" id="cost" type="number" value={state.cost}
                 onChange={(e) => onChange('cost', e.currentTarget.value)}/>
        </div>
        <div className="flex justify-between space-x-8 w-full p-4 *:flex-1">
          <label htmlFor="initialFee">Первоначальный взнос</label>
          <input className="border border-solid" id="initialFee" type="number"
                 value={state.initialFee}
                 onChange={(e) => onChange('initialFee', e.currentTarget.value)}/>
        </div>
        <div className="flex justify-between space-x-8 w-full p-4 *:flex-1">
          <label htmlFor="percent">Ставка общая</label>
          <input className="border border-solid" id="percent" type="number" value={state.percent}
                 onChange={(e) => onChange('percent', e.currentTarget.value)}/>
        </div>
        <div className="flex justify-between space-x-8 w-full p-4 *:flex-1">
          <label htmlFor="percentGrace">Ставка грейс</label>
          <input className="border border-solid" id="percentGrace" type="number"
                 value={state.percentGrace}
                 onChange={(e) => onChange('percentGrace', e.currentTarget.value)}/>
        </div>
        <div className="flex justify-between space-x-8 w-full p-4 *:flex-1">
          <label htmlFor="gracePayment">Плтёж в грейс желаемый</label>
          <input className="border border-solid" id="gracePayment" type="number"
                 value={state.desiredGracePayment}
                 onChange={(e) => onChange('desiredGracePayment', e.currentTarget.value)}/>
        </div>
      </div>
      <div className="flex flex-col space-y-4">
        <div className="mb-6">Результат:</div>
        <div className="flex justify-between">
          <p>Платёж в грейс:</p>
          <p className="font-bold">{gracePayment}</p>
        </div>
        <div className="flex justify-between">
          <p>Платёж основной:</p>
          <p className="font-bold">{mainPayment}</p>
        </div>
        <div className="flex justify-between">
          <p>Платёж сниженный:</p>
          <p className="font-bold">{mainLowerPayment}</p>
        </div>
      </div>
    </div>
  )
}
