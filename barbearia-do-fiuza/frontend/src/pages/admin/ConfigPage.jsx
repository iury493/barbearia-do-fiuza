import { useEffect, useState } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'

export default function ConfigPage() {
  const [config, setConfig] = useState({ antecedenciaMinutos: 60, mensagem: '' })
  const [loading, setLoading] = useState(false)
  const inputStyle = {background:'var(--bg-secondary)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',padding:'12px 14px',color:'var(--text-primary)',fontSize:14,outline:'none',width:'100%',fontFamily:'var(--font-sans)'}
  const labelStyle = {fontSize:13,fontWeight:600,color:'var(--text-secondary)',display:'block',marginBottom:7}

  useEffect(() => { api.get('/config/notificacao').then(r => setConfig(r.data)) }, [])

  async function salvar() {
    setLoading(true)
    try { await api.put('/config/notificacao', config); toast.success('Configurações salvas!') }
    catch { toast.error('Erro ao salvar') } finally { setLoading(false) }
  }

  return (
    <div>
      <div style={{marginBottom:32}}>
        <h1 style={{fontSize:28,fontFamily:'var(--font-serif)',marginBottom:4}}>Configurações</h1>
        <p style={{color:'var(--text-muted)',fontSize:14}}>Mensagens automáticas via WhatsApp</p>
      </div>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:36,maxWidth:600}}>
        <h2 style={{fontSize:18,fontFamily:'var(--font-serif)',marginBottom:8}}>Mensagem de lembrete</h2>
        <p style={{color:'var(--text-muted)',fontSize:13,marginBottom:24,lineHeight:1.6}}>
          Variáveis disponíveis:{' '}
          {['{nome}','{hora}','{servico}'].map(v => (
            <code key={v} style={{background:'var(--gold-dim)',color:'var(--gold)',padding:'2px 6px',borderRadius:4,fontSize:12,marginRight:6}}>{v}</code>
          ))}
        </p>
        <div style={{display:'flex',flexDirection:'column',gap:20,marginBottom:24}}>
          <div>
            <label style={labelStyle}>Antecedência do aviso (minutos)</label>
            <input style={inputStyle} type="number" min="1" value={config.antecedenciaMinutos} onChange={e=>setConfig({...config,antecedenciaMinutos:Number(e.target.value)})} />
          </div>
          <div>
            <label style={labelStyle}>Mensagem</label>
            <textarea style={{...inputStyle,minHeight:100,resize:'vertical'}} value={config.mensagem} onChange={e=>setConfig({...config,mensagem:e.target.value})} />
          </div>
        </div>
        <button onClick={salvar} disabled={loading} style={{background:'var(--gold)',color:'#111',border:'none',padding:'13px 24px',borderRadius:'var(--radius-sm)',fontSize:15,fontWeight:700,cursor:'pointer',opacity:loading?0.6:1}}>
          {loading ? 'Salvando...' : 'Salvar configurações'}
        </button>
      </div>
    </div>
  )
}
