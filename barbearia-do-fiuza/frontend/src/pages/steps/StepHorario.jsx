import { useEffect, useState } from 'react'
import { useAgendamentoStore } from '../../store/agendamentoStore'
import api from '../../services/api'

export default function StepHorario({ onNext, onBack }) {
  const [horarios, setHorarios] = useState([])
  const [loading, setLoading] = useState(true)
  const { servico, data, hora, setHora } = useAgendamentoStore()

  useEffect(() => {
    api.get(`/agenda/horarios-disponiveis?servicoId=${servico.id}&data=${data}`)
      .then(r => setHorarios(r.data)).finally(() => setLoading(false))
  }, [servico, data])

  return (
    <div>
      <h2 style={{fontSize:26,color:'var(--gold)',marginBottom:8,fontFamily:'var(--font-serif)'}}>Escolha o horário</h2>
      <p style={{color:'var(--text-secondary)',marginBottom:28,fontSize:14}}>Horários disponíveis em {data?.split('-').reverse().join('/')}</p>
      {loading ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:'40px 0'}}>Verificando horários...</div>
        : horarios.length === 0 ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:'40px 0'}}>Nenhum horário disponível neste dia.</div>
        : (
          <div style={{display:'flex',flexWrap:'wrap',gap:10,marginBottom:28}}>
            {horarios.map(h => (
              <button key={h} onClick={() => setHora(h)} style={{
                background: hora === h ? 'var(--gold-dim)' : 'var(--bg-secondary)',
                border: `1px solid ${hora === h ? 'var(--gold)' : 'var(--border)'}`,
                borderRadius:'var(--radius-sm)',padding:'12px 20px',fontSize:16,fontWeight:600,
                color: hora === h ? 'var(--gold)' : 'var(--text-primary)',cursor:'pointer'
              }}>{String(h).substring(0,5)}</button>
            ))}
          </div>
        )}
      <div style={{display:'flex',justifyContent:'flex-end',gap:12}}>
        <button onClick={onBack} style={{background:'transparent',color:'var(--text-secondary)',border:'1px solid var(--border)',padding:'13px 22px',borderRadius:'var(--radius-sm)',fontSize:15,cursor:'pointer'}}>← Voltar</button>
        <button onClick={onNext} disabled={!hora} style={{background:'var(--gold)',color:'#111',border:'none',padding:'13px 28px',borderRadius:'var(--radius-sm)',fontSize:15,fontWeight:700,cursor:hora?'pointer':'not-allowed',opacity:hora?1:0.4}}>Continuar →</button>
      </div>
    </div>
  )
}
