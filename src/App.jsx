import { useCallback, useState } from 'react'
import Calculator from './components/Calculator.jsx'
import { Contacts, Footer } from './components/Contacts.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Modal from './components/Modal.jsx'
import { Prices, Reviews, Steps, Why } from './components/Sections.jsx'

const INITIAL_CALC = { area: 20, typeId: 'matte', lights: 6, corners: 4 }

export default function App() {
  const [calc, setCalc] = useState(INITIAL_CALC)
  const [modal, setModal] = useState({ open: false, estimate: null })

  const openModal = useCallback(() => setModal({ open: true, estimate: null }), [])
  const openModalWithEstimate = useCallback((estimate) => setModal({ open: true, estimate }), [])
  const closeModal = useCallback(() => setModal({ open: false, estimate: null }), [])

  return (
    <>
      <Header onOrder={openModal} />
      <main>
        <Hero onOrder={openModal} />
        <Calculator value={calc} onChange={setCalc} onOrder={openModalWithEstimate} />
        <Prices onPick={(typeId) => setCalc((prev) => ({ ...prev, typeId }))} />
        <Why />
        <Steps />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
      {modal.open && <Modal estimate={modal.estimate} onClose={closeModal} />}
    </>
  )
}
