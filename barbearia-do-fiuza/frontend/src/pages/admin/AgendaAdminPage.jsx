import { useEffect, useState } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'

export default function AgendaAdminPage() {
  const [data, setData] = useState(new Date().toISOString().split('T')[0])
  const [agendamentos, setAgendamentos] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => { carregar() }, [data])
  async function carregar() {
    setLoading(true)
    try { const r = await api.get(`/agendamentos?data=${data}`); setAgendamentos(r.data) }
    finally { setLoading(false) }
  }

  async function cancelar(id) {
    if (!confirm('Cancelar este agendamento?')) return
    await api.put(`/agendamentos/${id}/cancelar`); toast.success('Cancelado'); carregar()
  }

  return (
    <div>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:32,flexWrap:'wrap',gap:16}}>
        <div><h1 style={{fontSize:28,fontFamily:'var(--font-serif)',marginBottom:4}}>Agenda</h1><p style={{color:'var(--text-muted)',fontSize:14}}>Visualize e gerencie os agendamentos</p></div>
        <input type="date" value={data} onChange={e=>setData(e.target.value)} style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',padding:'10px 14px',color:'var(--text-primary)',fontSize:14,outline:'none',cursor:'pointer'}} />
      </div>
      {loading ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:40,background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)'}}>Carregando...</div>
      : agendamentos.length === 0 ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:40,background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)'}}>Nenhum agendamento neste dia.</div>
      : (
        <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
          <div style={{display:'grid',gridTemplateColumns:'130px 1fr 120px 1fr 90px 90px 80px',padding:'12px 20px',background:'rgba(201,168,106,0.08)',borderBottom:'1px solid var(--border)',fontSize:12,fontWeight:600,color:'var(--text-muted)',textTransform:'uppercase',gap:12}}>
            <span>Horário</span><span>Cliente</span><span>WhatsApp</span><span>Serviço</span><span>Valor</span><span>Status</span><span>Ação</span>
          </div>
          {agendamentos.map((a, i) => (
            <div key={a.id} style={{display:'grid',gridTemplateColumns:'130px 1fr 120px 1fr 90px 90px 80px',padding:'15px 20px',borderBottom: i<agendamentos.length-1?'1px solid var(--border)':'none',alignItems:'center',gap:12,fontSize:14}}>
              <span style={{color:'var(--gold)',fontWeight:700}}>{String(a.hora).substring(0,5)}–{String(a.horaFim).substring(0,5)}</span>
              <span style={{fontWeight:500,color:'var(--text-primary)'}}>{a.clienteNome}</span>
              <span style={{color:'var(--text-secondary)',fontSize:13}}>{a.clienteTelefone}</span>
              <span style={{color:'var(--text-secondary)'}}>{a.servicoNome}</span>
              <span style={{color:'var(--gold)',fontWeight:600}}>R$ {Number(a.servicoPreco).toFixed(2)}</span>
              <span style={{display:'inline-flex',alignItems:'center',padding:'4px 8px',borderRadius:20,fontSize:11,fontWeight:600,background:a.status==='AGENDADO'?'rgba(76,175,80,0.15)':'rgba(229,85,85,0.15)',color:a.status==='AGENDADO'?'#4CAF50':'#E55'}}>{a.status}</span>
              <div>
                {a.status === 'AGENDADO' && (
                  <button onClick={() => cancelar(a.id)} style={{background:'rgba(229,85,85,0.1)',color:'#E55',border:'none',padding:'5px 10px',borderRadius:6,fontSize:12,fontWeight:600,cursor:'pointer'}}>Cancelar</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
