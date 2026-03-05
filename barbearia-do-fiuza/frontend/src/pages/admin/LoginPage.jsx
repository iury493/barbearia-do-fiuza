import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import api from '../../services/api'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@barbeariadofiuza.com')
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/auth/login', { email, senha })
      login(res.data.token, { nome: res.data.nome, email: res.data.email })
      navigate('/admin')
    } catch { toast.error('Email ou senha incorretos') }
    finally { setLoading(false) }
  }

  const inputStyle = {background:'var(--bg-secondary)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',padding:'14px 16px',color:'var(--text-primary)',fontSize:15,outline:'none',width:'100%',fontFamily:'var(--font-sans)'}

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--bg-primary)',padding:24}}>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'48px 40px',width:'100%',maxWidth:420}}>
        <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:40,justifyContent:'center'}}>
          <span style={{fontSize:36,color:'var(--gold)'}}>✂</span>
          <div>
            <div style={{fontFamily:'var(--font-serif)',fontSize:22,color:'var(--gold)',fontWeight:700,lineHeight:1.1}}>Barbearia do Fiuza</div>
            <div style={{fontSize:12,color:'var(--text-muted)'}}>Painel Administrativo</div>
          </div>
        </div>
        <form onSubmit={handleLogin} style={{display:'flex',flexDirection:'column',gap:20}}>
          <div>
            <label style={{fontSize:13,fontWeight:600,color:'var(--text-secondary)',display:'block',marginBottom:7}}>Email</label>
            <input style={inputStyle} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@barbeariadofiuza.com" required />
          </div>
          <div>
            <label style={{fontSize:13,fontWeight:600,color:'var(--text-secondary)',display:'block',marginBottom:7}}>Senha</label>
            <input style={inputStyle} type="password" value={senha} onChange={e=>setSenha(e.target.value)} placeholder="••••••••" required />
          </div>
          <button type="submit" disabled={loading} style={{background:'var(--gold)',color:'#111',border:'none',padding:16,borderRadius:'var(--radius-sm)',fontSize:16,fontWeight:700,marginTop:8,cursor:'pointer',opacity:loading?0.6:1}}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}
