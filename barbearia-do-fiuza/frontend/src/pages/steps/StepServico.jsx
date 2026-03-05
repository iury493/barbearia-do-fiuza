import { useEffect, useState } from 'react'
import { useAgendamentoStore } from '../../store/agendamentoStore'
import api from '../../services/api'

export default function StepServico({ onNext }) {
  const [servicos, setServicos] = useState([])
  const [loading, setLoading] = useState(true)
  const { servico, setServico } = useAgendamentoStore()

  useEffect(() => {
    api.get('/servicos').then(r => setServicos(r.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h2 style={{fontSize:26,color:'var(--gold)',marginBottom:8,fontFamily:'var(--font-serif)'}}>Escolha o serviço</h2>
      <p style={{color:'var(--text-secondary)',marginBottom:28,fontSize:14}}>Selecione o que deseja hoje</p>
      {loading ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:'40px 0'}}>Carregando serviços...</div> : (
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(190px,1fr))',gap:14,marginBottom:28}}>
          {servicos.map(s => (
            <button key={s.id} onClick={() => setServico(s)} style={{
              background: servico?.id === s.id ? 'var(--gold-dim)' : 'var(--bg-secondary)',
              border: `1px solid ${servico?.id === s.id ? 'var(--gold)' : 'var(--border)'}`,
              borderRadius:'var(--radius)',padding:18,textAlign:'left',cursor:'pointer',transition:'all 0.2s'
            }}>
              <div style={{fontSize:16,fontWeight:600,color:'var(--text-primary)',marginBottom:6}}>{s.nome}</div>
              {s.descricao && <div style={{fontSize:12,color:'var(--text-secondary)',marginBottom:12,lineHeight:1.4}}>{s.descricao}</div>}
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <span style={{color:'var(--gold)',fontWeight:700,fontSize:18}}>R$ {Number(s.preco).toFixed(2)}</span>
                <span style={{fontSize:11,color:'var(--text-muted)',background:'rgba(255,255,255,0.05)',padding:'3px 8px',borderRadius:20}}>{s.duracaoMinutos} min</span>
              </div>
            </button>
          ))}
        </div>
      )}
      <div style={{display:'flex',justifyContent:'flex-end'}}>
        <button onClick={onNext} disabled={!servico} style={{
          background:'var(--gold)',color:'#111',border:'none',padding:'13px 28px',
          borderRadius:'var(--radius-sm)',fontSize:15,fontWeight:700,cursor: servico ? 'pointer' : 'not-allowed',opacity: servico ? 1 : 0.4
        }}>Continuar →</button>
      </div>
    </div>
  )
}
