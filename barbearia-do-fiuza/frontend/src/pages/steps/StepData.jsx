import { useEffect, useState } from 'react'
import { useAgendamentoStore } from '../../store/agendamentoStore'
import api from '../../services/api'

function formatarDia(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  const dias = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb']
  const meses = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']
  return { dow: dias[d.getDay()], dia: d.getDate(), mes: meses[d.getMonth()] }
}

export default function StepData({ onNext, onBack }) {
  const [diasDisponiveis, setDiasDisponiveis] = useState([])
  const [loading, setLoading] = useState(true)
  const { servico, data, setData } = useAgendamentoStore()

  useEffect(() => {
    api.get(`/agenda/dias-disponiveis?servicoId=${servico.id}`)
      .then(r => setDiasDisponiveis(r.data)).finally(() => setLoading(false))
  }, [servico])

  return (
    <div>
      <h2 style={{fontSize:26,color:'var(--gold)',marginBottom:8,fontFamily:'var(--font-serif)'}}>Escolha a data</h2>
      <p style={{color:'var(--text-secondary)',marginBottom:28,fontSize:14}}>Dias disponíveis para {servico.nome}</p>
      {loading ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:'40px 0'}}>Verificando disponibilidade...</div>
        : diasDisponiveis.length === 0 ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:'40px 0'}}>Nenhum dia disponível nos próximos 30 dias.</div>
        : (
          <div style={{display:'flex',flexWrap:'wrap',gap:10,marginBottom:28}}>
            {diasDisponiveis.map(d => {
              const { dow, dia, mes } = formatarDia(d)
              return (
                <button key={d} onClick={() => setData(d)} style={{
                  background: data === d ? 'var(--gold-dim)' : 'var(--bg-secondary)',
                  border: `1px solid ${data === d ? 'var(--gold)' : 'var(--border)'}`,
                  borderRadius:'var(--radius-sm)',padding:'14px 12px',textAlign:'center',cursor:'pointer',minWidth:68
                }}>
                  <div style={{fontSize:10,color:'var(--text-muted)',textTransform:'uppercase',marginBottom:3}}>{dow}</div>
                  <div style={{fontSize:24,fontWeight:700,color:data===d?'var(--gold)':'var(--text-primary)',lineHeight:1}}>{dia}</div>
                  <div style={{fontSize:11,color:'var(--text-secondary)',textTransform:'capitalize',marginTop:2}}>{mes}</div>
                </button>
              )
            })}
          </div>
        )}
      <div style={{display:'flex',justifyContent:'flex-end',gap:12}}>
        <button onClick={onBack} style={{background:'transparent',color:'var(--text-secondary)',border:'1px solid var(--border)',padding:'13px 22px',borderRadius:'var(--radius-sm)',fontSize:15,cursor:'pointer'}}>← Voltar</button>
        <button onClick={onNext} disabled={!data} style={{background:'var(--gold)',color:'#111',border:'none',padding:'13px 28px',borderRadius:'var(--radius-sm)',fontSize:15,fontWeight:700,cursor:data?'pointer':'not-allowed',opacity:data?1:0.4}}>Continuar →</button>
      </div>
    </div>
  )
}
