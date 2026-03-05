import { useAgendamentoStore } from '../../store/agendamentoStore'

function fmt(v) {
  const n = v.replace(/\D/g,'').substring(0,11)
  if(n.length<=2) return n
  if(n.length<=7) return `(${n.slice(0,2)}) ${n.slice(2)}`
  return `(${n.slice(0,2)}) ${n.slice(2,7)}-${n.slice(7)}`
}

export default function StepDados({ onNext, onBack }) {
  const { nome, telefone, setNome, setTelefone } = useAgendamentoStore()
  const inputStyle = { background:'var(--bg-secondary)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',padding:'13px 16px',color:'var(--text-primary)',fontSize:15,outline:'none',width:'100%',fontFamily:'var(--font-sans)'}
  const labelStyle = {fontSize:13,fontWeight:600,color:'var(--text-secondary)',display:'block',marginBottom:7}
  const ok = nome.trim().length >= 2 && telefone.replace(/\D/g,'').length >= 10

  return (
    <div>
      <h2 style={{fontSize:26,color:'var(--gold)',marginBottom:8,fontFamily:'var(--font-serif)'}}>Seus dados</h2>
      <p style={{color:'var(--text-secondary)',marginBottom:28,fontSize:14}}>Para confirmar seu agendamento</p>
      <div style={{display:'flex',flexDirection:'column',gap:20,marginBottom:28}}>
        <div>
          <label style={labelStyle}>Nome completo</label>
          <input style={inputStyle} value={nome} onChange={e=>setNome(e.target.value)} placeholder="Seu nome completo" />
        </div>
        <div>
          <label style={labelStyle}>WhatsApp</label>
          <input style={inputStyle} type="tel" value={telefone} onChange={e=>setTelefone(fmt(e.target.value))} placeholder="(00) 00000-0000" />
        </div>
      </div>
      <div style={{display:'flex',justifyContent:'flex-end',gap:12}}>
        <button onClick={onBack} style={{background:'transparent',color:'var(--text-secondary)',border:'1px solid var(--border)',padding:'13px 22px',borderRadius:'var(--radius-sm)',fontSize:15,cursor:'pointer'}}>← Voltar</button>
        <button onClick={onNext} disabled={!ok} style={{background:'var(--gold)',color:'#111',border:'none',padding:'13px 28px',borderRadius:'var(--radius-sm)',fontSize:15,fontWeight:700,cursor:ok?'pointer':'not-allowed',opacity:ok?1:0.4}}>Continuar →</button>
      </div>
    </div>
  )
}
