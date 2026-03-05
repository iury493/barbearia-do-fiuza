import { useEffect, useState } from 'react'
import api from '../../services/api'
import { Calendar, Clock, Scissors, TrendingUp } from 'lucide-react'

function today() {
  return new Date().toISOString().split('T')[0]
}

export default function DashboardPage() {
  const [agendamentos, setAgendamentos] = useState([])
  const [loading, setLoading] = useState(true)
  const dt = today()
  const dataFormatada = new Date().toLocaleDateString('pt-BR', {weekday:'long',day:'numeric',month:'long'})

  useEffect(() => {
    api.get(`/agendamentos?data=${dt}`).then(r => setAgendamentos(r.data)).finally(() => setLoading(false))
  }, [])

  const agendados = agendamentos.filter(a => a.status === 'AGENDADO').length
  const total = agendamentos.length
  const cancelados = agendamentos.filter(a => a.status === 'CANCELADO').length

  const stats = [
    { label: 'Agendados hoje', value: agendados, icon: Calendar, color: '#4CAF50' },
    { label: 'Total do dia',   value: total,     icon: Clock,     color: 'var(--gold)' },
    { label: 'Cancelados',     value: cancelados,icon: Scissors,  color: '#E55' },
  ]

  return (
    <div>
      <div style={{marginBottom:32}}>
        <h1 style={{fontSize:28,fontFamily:'var(--font-serif)',marginBottom:4}}>Dashboard</h1>
        <p style={{color:'var(--text-muted)',fontSize:14,textTransform:'capitalize'}}>{dataFormatada}</p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:16,marginBottom:32}}>
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:24,display:'flex',alignItems:'center',gap:16}}>
            <Icon size={24} style={{color}} />
            <div>
              <div style={{fontSize:32,fontWeight:700,color,lineHeight:1}}>{value}</div>
              <div style={{fontSize:13,color:'var(--text-muted)',marginTop:4}}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 style={{fontSize:20,fontFamily:'var(--font-serif)',marginBottom:16}}>Agenda de hoje</h2>
        {loading ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:40,background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)'}}>Carregando...</div>
        : agendamentos.length === 0 ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:40,background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)'}}>Nenhum agendamento para hoje.</div>
        : (
          <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
            {agendamentos.map((a, i) => (
              <div key={a.id} style={{display:'grid',gridTemplateColumns:'80px 1fr 1fr auto',padding:'15px 20px',borderBottom: i < agendamentos.length-1 ? '1px solid var(--border)' : 'none',alignItems:'center',gap:16}}>
                <span style={{color:'var(--gold)',fontWeight:700,fontSize:16}}>{String(a.hora).substring(0,5)}</span>
                <span style={{fontWeight:500,color:'var(--text-primary)'}}>{a.clienteNome}</span>
                <span style={{color:'var(--text-secondary)',fontSize:14}}>{a.servicoNome}</span>
                <span style={{display:'inline-flex',alignItems:'center',padding:'4px 10px',borderRadius:20,fontSize:12,fontWeight:600,background:a.status==='AGENDADO'?'rgba(76,175,80,0.15)':'rgba(229,85,85,0.15)',color:a.status==='AGENDADO'?'#4CAF50':'#E55'}}>{a.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
