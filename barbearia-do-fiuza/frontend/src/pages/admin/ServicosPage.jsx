import { useEffect, useState } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2 } from 'lucide-react'

const emptyForm = { nome:'', descricao:'', preco:'', duracaoMinutos:'', ativo:true }

export default function ServicosPage() {
  const [servicos, setServicos] = useState([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)

  const inputStyle = {background:'var(--bg-secondary)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',padding:'12px 14px',color:'var(--text-primary)',fontSize:14,outline:'none',width:'100%',fontFamily:'var(--font-sans)'}
  const labelStyle = {fontSize:13,fontWeight:600,color:'var(--text-secondary)',display:'block',marginBottom:6}

  useEffect(() => { carregar() }, [])
  async function carregar() { const r = await api.get('/servicos?todos=true'); setServicos(r.data) }

  async function salvar() {
    setLoading(true)
    try {
      const payload = { ...form, preco: Number(form.preco), duracaoMinutos: Number(form.duracaoMinutos) }
      if (editing) { await api.put(`/servicos/${editing}`, payload); toast.success('Serviço atualizado!') }
      else          { await api.post('/servicos', payload); toast.success('Serviço criado!') }
      setModal(false); carregar()
    } catch { toast.error('Erro ao salvar') } finally { setLoading(false) }
  }

  async function deletar(id) {
    if (!confirm('Desativar este serviço?')) return
    await api.delete(`/servicos/${id}`); toast.success('Desativado'); carregar()
  }

  return (
    <div>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:32,gap:16,flexWrap:'wrap'}}>
        <div><h1 style={{fontSize:28,fontFamily:'var(--font-serif)',marginBottom:4}}>Serviços</h1><p style={{color:'var(--text-muted)',fontSize:14}}>Gerencie os serviços da barbearia</p></div>
        <button onClick={() => { setEditing(null); setForm(emptyForm); setModal(true) }} style={{background:'var(--gold)',color:'#111',border:'none',padding:'11px 20px',borderRadius:'var(--radius-sm)',fontSize:14,fontWeight:700,display:'flex',alignItems:'center',gap:6,cursor:'pointer'}}>
          <Plus size={16}/> Novo serviço
        </button>
      </div>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
        <div style={{display:'grid',gridTemplateColumns:'2fr 80px 100px 80px 80px',padding:'12px 20px',background:'rgba(201,168,106,0.08)',borderBottom:'1px solid var(--border)',fontSize:12,fontWeight:600,color:'var(--text-muted)',textTransform:'uppercase',gap:16}}>
          <span>Nome</span><span>Duração</span><span>Preço</span><span>Status</span><span>Ações</span>
        </div>
        {servicos.map(s => (
          <div key={s.id} style={{display:'grid',gridTemplateColumns:'2fr 80px 100px 80px 80px',padding:'15px 20px',borderBottom:'1px solid var(--border)',alignItems:'center',gap:16}}>
            <div>
              <div style={{fontWeight:500,color:'var(--text-primary)'}}>{s.nome}</div>
              <div style={{fontSize:12,color:'var(--text-muted)'}}>{s.descricao}</div>
            </div>
            <span style={{color:'var(--text-secondary)',fontSize:14}}>{s.duracaoMinutos}min</span>
            <span style={{color:'var(--gold)',fontWeight:600}}>R$ {Number(s.preco).toFixed(2)}</span>
            <span style={{display:'inline-flex',alignItems:'center',padding:'4px 8px',borderRadius:20,fontSize:11,fontWeight:600,background:s.ativo?'rgba(76,175,80,0.15)':'rgba(229,85,85,0.15)',color:s.ativo?'#4CAF50':'#E55'}}>{s.ativo?'Ativo':'Inativo'}</span>
            <div style={{display:'flex',gap:8}}>
              <button onClick={() => { setEditing(s.id); setForm({nome:s.nome,descricao:s.descricao||'',preco:s.preco,duracaoMinutos:s.duracaoMinutos,ativo:s.ativo}); setModal(true) }} style={{background:'none',border:'1px solid var(--border)',color:'var(--text-secondary)',width:30,height:30,borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Pencil size={13}/></button>
              <button onClick={() => deletar(s.id)} style={{background:'none',border:'1px solid var(--border)',color:'#E55',width:30,height:30,borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Trash2 size={13}/></button>
            </div>
          </div>
        ))}
      </div>
      {modal && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000,padding:24}} onClick={() => setModal(false)}>
          <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:36,width:'100%',maxWidth:500}} onClick={e => e.stopPropagation()}>
            <h3 style={{fontSize:20,color:'var(--gold)',marginBottom:24}}>{editing ? 'Editar serviço' : 'Novo serviço'}</h3>
            <div style={{display:'flex',flexDirection:'column',gap:16,marginBottom:24}}>
              <div><label style={labelStyle}>Nome</label><input style={inputStyle} value={form.nome} onChange={e=>setForm({...form,nome:e.target.value})} placeholder="Ex: Corte Masculino"/></div>
              <div><label style={labelStyle}>Descrição</label><textarea style={{...inputStyle,minHeight:70,resize:'vertical'}} value={form.descricao} onChange={e=>setForm({...form,descricao:e.target.value})} placeholder="Descrição do serviço"/></div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                <div><label style={labelStyle}>Preço (R$)</label><input style={inputStyle} type="number" step="0.01" value={form.preco} onChange={e=>setForm({...form,preco:e.target.value})} placeholder="35.00"/></div>
                <div><label style={labelStyle}>Duração (min)</label><input style={inputStyle} type="number" value={form.duracaoMinutos} onChange={e=>setForm({...form,duracaoMinutos:e.target.value})} placeholder="30"/></div>
              </div>
            </div>
            <div style={{display:'flex',gap:12,justifyContent:'flex-end'}}>
              <button onClick={() => setModal(false)} style={{background:'transparent',border:'1px solid var(--border)',color:'var(--text-secondary)',padding:'11px 20px',borderRadius:'var(--radius-sm)',fontSize:14,cursor:'pointer'}}>Cancelar</button>
              <button onClick={salvar} disabled={loading} style={{background:'var(--gold)',color:'#111',border:'none',padding:'11px 20px',borderRadius:'var(--radius-sm)',fontSize:14,fontWeight:700,cursor:'pointer',opacity:loading?0.6:1}}>{loading?'Salvando...':'Salvar'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
