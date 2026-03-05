import { useEffect, useState } from 'react'
import api from '../../services/api'

export default function AssinantesPage() {
  const [assinaturas, setAssinaturas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/assinaturas').then(r => setAssinaturas(r.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div style={{marginBottom:32}}>
        <h1 style={{fontSize:28,fontFamily:'var(--font-serif)',marginBottom:4}}>Assinantes</h1>
        <p style={{color:'var(--text-muted)',fontSize:14}}>Clientes com plano ativo</p>
      </div>
      {loading ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:40,background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)'}}>Carregando...</div>
      : assinaturas.length === 0 ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:40,background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)'}}>Nenhum assinante ainda.</div>
      : (
        <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 120px 1fr 100px 100px',padding:'12px 20px',background:'rgba(201,168,106,0.08)',borderBottom:'1px solid var(--border)',fontSize:12,fontWeight:600,color:'var(--text-muted)',textTransform:'uppercase',gap:12}}>
            <span>Cliente</span><span>Email</span><span>Telefone</span><span>Plano</span><span>Status</span><span>Início</span>
          </div>
          {assinaturas.map((a,i) => (
            <div key={a.id} style={{display:'grid',gridTemplateColumns:'1fr 1fr 120px 1fr 100px 100px',padding:'15px 20px',borderBottom:i<assinaturas.length-1?'1px solid var(--border)':'none',alignItems:'center',gap:12,fontSize:14}}>
              <span style={{fontWeight:500,color:'var(--text-primary)'}}>{a.clienteNome}</span>
              <span style={{color:'var(--text-secondary)',fontSize:13}}>{a.clienteEmail}</span>
              <span style={{color:'var(--text-secondary)',fontSize:13}}>{a.telefone || '—'}</span>
              <span style={{color:'var(--text-secondary)'}}>{a.plano?.nome}</span>
              <span style={{display:'inline-flex',alignItems:'center',padding:'4px 8px',borderRadius:20,fontSize:11,fontWeight:600,background:a.status==='AUTHORIZED'||a.status==='ATIVO'?'rgba(76,175,80,0.15)':'rgba(201,168,106,0.15)',color:a.status==='AUTHORIZED'||a.status==='ATIVO'?'#4CAF50':'var(--gold)'}}>{a.status}</span>
              <span style={{color:'var(--text-muted)',fontSize:13}}>{a.dataInicio || '—'}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
