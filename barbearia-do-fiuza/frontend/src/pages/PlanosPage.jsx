import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function PlanosPage() {
  const [planos, setPlanos] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({ nome:'', email:'', telefone:'' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    api.get('/planos').then(r => setPlanos(r.data)).finally(() => setLoading(false))
  }, [])

  async function handleAssinar(plano) {
    if (!form.nome || !form.email) { toast.error('Preencha nome e email'); return }
    setSubmitting(true)
    try {
      const res = await api.post('/assinaturas', { planoId: plano.id, clienteNome: form.nome, clienteEmail: form.email, telefone: form.telefone })
      window.location.href = res.data.initPoint || '#'
    } catch { toast.error('Erro ao processar assinatura') }
    finally { setSubmitting(false) }
  }

  return (
    <div style={{minHeight:'100vh',background:'var(--bg-primary)'}}>
      <header style={{background:'var(--bg-secondary)',borderBottom:'1px solid var(--border)',padding:'16px 0'}}>
        <div style={{maxWidth:1100,margin:'0 auto',padding:'0 24px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{fontFamily:'var(--font-serif)',fontSize:22,color:'var(--gold)',fontWeight:700}}>✂ Barbearia do Fiuza</div>
          <Link to="/" style={{color:'var(--gold)',textDecoration:'none',fontSize:14}}>← Agendar horário</Link>
        </div>
      </header>
      <div style={{maxWidth:1100,margin:'0 auto',padding:'60px 24px'}}>
        <div style={{textAlign:'center',marginBottom:60}}>
          <h1 style={{fontSize:48,color:'var(--gold)',marginBottom:12}}>Planos & Assinaturas</h1>
          <p style={{color:'var(--text-secondary)',fontSize:16,letterSpacing:2,textTransform:'uppercase'}}>Seja um cliente VIP da Barbearia do Fiuza</p>
        </div>
        {loading ? <div style={{textAlign:'center',color:'var(--text-muted)',padding:60}}>Carregando planos...</div> : (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:24}}>
            {planos.map(p => (
              <div key={p.id} style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:32,display:'flex',flexDirection:'column',gap:16}}>
                <div>
                  <h2 style={{fontSize:22,color:'var(--text-primary)',marginBottom:8}}>{p.nome}</h2>
                  <div style={{display:'flex',alignItems:'baseline',gap:4}}>
                    <span style={{fontSize:36,fontWeight:700,color:'var(--gold)'}}>R$ {Number(p.precoMensal).toFixed(2)}</span>
                    <span style={{fontSize:14,color:'var(--text-muted)'}}>/mês</span>
                  </div>
                </div>
                <p style={{color:'var(--text-secondary)',fontSize:14,lineHeight:1.6,flex:1}}>{p.descricao}</p>
                <button onClick={() => setModal(p)} style={{background:'var(--gold)',color:'#111',border:'none',padding:14,borderRadius:'var(--radius-sm)',fontSize:15,fontWeight:700,cursor:'pointer',width:'100%'}}>
                  Assinar agora
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      {modal && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000,padding:24}} onClick={() => setModal(null)}>
          <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:36,width:'100%',maxWidth:440}} onClick={e => e.stopPropagation()}>
            <h3 style={{fontSize:22,color:'var(--gold)',marginBottom:4}}>Assinar {modal.nome}</h3>
            <p style={{color:'var(--text-secondary)',fontSize:14,marginBottom:24}}>R$ {Number(modal.precoMensal).toFixed(2)}/mês</p>
            <div style={{display:'flex',flexDirection:'column',gap:12,marginBottom:24}}>
              {[['nome','Seu nome','text'],['email','Seu e-mail','email'],['telefone','WhatsApp (opcional)','tel']].map(([k,ph,t]) => (
                <input key={k} style={{background:'var(--bg-secondary)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',padding:'12px 16px',color:'var(--text-primary)',fontSize:15,outline:'none',fontFamily:'var(--font-sans)'}}
                  type={t} placeholder={ph} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} />
              ))}
            </div>
            <div style={{display:'flex',gap:12,justifyContent:'flex-end'}}>
              <button onClick={() => setModal(null)} style={{background:'transparent',border:'1px solid var(--border)',color:'var(--text-secondary)',padding:'12px 20px',borderRadius:'var(--radius-sm)',fontSize:14,cursor:'pointer'}}>Cancelar</button>
              <button onClick={() => handleAssinar(modal)} disabled={submitting} style={{background:'var(--gold)',color:'#111',border:'none',padding:'12px 20px',borderRadius:'var(--radius-sm)',fontSize:14,fontWeight:700,cursor:'pointer'}}>
                {submitting ? 'Processando...' : 'Ir para pagamento →'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
