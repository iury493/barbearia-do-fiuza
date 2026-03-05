import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StepIndicator from '../components/StepIndicator'
import StepServico from './steps/StepServico'
import StepData from './steps/StepData'
import StepHorario from './steps/StepHorario'
import StepDados from './steps/StepDados'
import StepConfirmar from './steps/StepConfirmar'
import { useAgendamentoStore } from '../store/agendamentoStore'

export default function AgendamentoPage() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()

  const stepComponents = [
    <StepServico onNext={() => setStep(1)} />,
    <StepData onNext={() => setStep(2)} onBack={() => setStep(0)} />,
    <StepHorario onNext={() => setStep(3)} onBack={() => setStep(1)} />,
    <StepDados onNext={() => setStep(4)} onBack={() => setStep(2)} />,
    <StepConfirmar onBack={() => setStep(3)} onSuccess={() => navigate('/confirmacao')} />,
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <header style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '16px 0', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--gold)', fontWeight: 700 }}>✂ Barbearia do Fiuza</div>
          <a href="/planos" style={{ color: 'var(--gold)', textDecoration: 'none', fontSize: 14, fontWeight: 500, border: '1px solid var(--gold)', padding: '8px 16px', borderRadius: 20, transition: 'all 0.2s' }}>Ver Planos</a>
        </div>
      </header>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{ fontSize: 42, color: 'var(--gold)', marginBottom: 8 }}>Agende seu horário</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, letterSpacing: 2, textTransform: 'uppercase' }}>Estilo e precisão em cada corte</p>
        </div>

        <StepIndicator currentStep={step} />

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 40 }}>
          {stepComponents[step]}
        </div>
      </div>
    </div>
  )
}
