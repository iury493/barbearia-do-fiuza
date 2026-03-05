import { useEffect, useState } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2 } from 'lucide-react'

const emptyForm = { nome:'', descricao:'', precoMensal:'', ativo:true }

export default function PlanosAdminPage() {
  const [planos, setPlanos] = useState([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const inputStyle = {background:'var(--bg-secondary)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',padding:'12px 14px',color:'var(--text-primary)',fontSize:14,outline:'none',width:'100%',fontFamily:'var(--font-sans)'}
  const labelStyle = {fontSize:13,fontWeight:600,color:'var(--text-secondary)',display:'block',marginBottom:6}

  useEffect(() => { api.get('/planos?todos=true').then(r => setPlanos(r.data)) }, [])

  async function salvar() {
    setLoading(true)
    try {
      const payload = { ...form, precoMensal: Number(form.precoMensal) }
      if (editing) { await api.put(`/planos/${editing}`, payload); toast.success('Atualizado!') }
      else          { await api.post('/planos', payload); toast.success('Criado!') }
      setModal(false)
      const r = await api.get('/planos?todos=true'); setPlanos(r.data)
    } catch { toast.error('Erro ao salvar') } finally { setLoading(false) }
  }

  async function deletar(id) {
    if (!confirm('Desativar?')) return
    await api.delete(`/planos/${id}`); toast.success('Desativado')
    const r = await api.get('/planos?todos=true'); setPlanos(r.data)
  }

  return (
    <div>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:32,flexWrap:'wrap',gap:16}}>
        <div><h1 style={{fontSize:28,fontFamily:'var(--font-serif)',marginBottom:4}}>Planos</h1><p style={{color:'var(--text-muted)',fontSize:14}}>Gerencie os planos de assinatura</p></div>
        <button onClick={() => { setEditing(null); setForm(emptyForm); setModal(true) }} style={{background:'var(--gold)',color:'#111',border:'none',padding:'11px 20px',borderRadius:'var(--radius-sm)',fontSize:14,fontWeight:700,display:'flex',alignItems:'center',gap:6,cursor:'pointer'}}><Plus size={16}/>Novo plano</button>
      </div>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 2fr 120px 80px 80px',padding:'12px 20px',background:'rgba(201,168,106,0.08)',borderBottom:'1px solid var(--border)',fontSize:12,fontWeight:600,color:'var(--text-muted)',textTransform:'uppercase',gap:12}}>
          <span>Nome</span><span>Descrição</span><span>Valor/mês</span><span>Status</span><span>Ações</span>
        </div>
        {planos.map((p,i) => (
          <div key={p.id} style={{display:'grid',gridTemplateColumns:'1fr 2fr 120px 80px 80px',padding:'15px 20px',borderBottom:i<planos.length-1?'1px solid var(--border)':'none',alignItems:'center',gap:12,fontSize:14}}>
            <span style={{fontWeight:500,color:'var(--text-primary)'}}>{p.nome}</span>
            <span style={{color:'var(--text-secondary)',fontSize:13}}>{p.descricao}</span>
            <span style={{color:'var(--gold)',fontWeight:600}}>R$ {Number(p.precoMensal).toFixed(2)}</span>
            <span style={{display:'inline-flex',alignItems:'center',padding:'4px 8px',borderRadius:20,fontSize:11,fontWeight:600,background:p.ativo?'rgba(76,175,80,0.15)':'rgba(229,85,85,0.15)',color:p.ativo?'#4CAF50':'#E55'}}>{p.ativo?'Ativo':'Inativo'}</span>
            <div style={{display:'flex',gap:8}}>
              <button onClick={() => { setEditing(p.id); setForm({nome:p.nome,descricao:p.descricao||'',precoMensal:p.precoMensal,ativo:p.ativo}); setModal(true) }} style={{background:'none',border:'1px solid var(--border)',color:'var(--text-secondary)',width:30,height:30,borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Pencil size={13}/></button>
              <button onClick={() => deletar(p.id)} style={{background:'none',border:'1px solid var(--border)',color:'#E55',width:30,height:30,borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Trash2 size={13}/></button>
            </div>
          </div>
        ))}
      </div>
      {modal && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000,padding:24}} onClick={() => setModal(false)}>
          <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:36,width:'100%',maxWidth:480}} onClick={e => e.stopPropagation()}>
            <h3 style={{fontSize:20,color:'var(--gold)',marginBottom:24}}>{editing ? 'Editar plano' : 'Novo plano'}</h3>
            <div style={{display:'flex',flexDirection:'column',gap:16,marginBottom:24}}>
              <div><label style={labelStyle}>Nome</label><input style={inputStyle} value={form.nome} onChange={e=>setForm({...form,nome:e.target.value})}/></div>
              <div><label style={labelStyle}>Descrição</label><textarea style={{...inputStyle,minHeight:70,resize:'vertical'}} value={form.descricao} onChange={e=>setForm({...form,descricao:e.target.value})}/></div>
              <div><label style={labelStyle}>Preço mensal (R$)</label><input style={inputStyle} type="number" step="0.01" value={form.precoMensal} onChange={e=>setForm({...form,precoMensal:e.target.value})}/></div>
            </div>
            <div style={{display:'flex',gap:12,justifyContent:'flex-end'}}>
              <button onClick={() => setModal(false)} style={{background:'transparent',border:'1px solid var(--border)',color:'var(--text-secondary)',padding:'11px 20px',borderRadius:'var(--radius-sm)',fontSize:14,cursor:'pointer'}}>Cancelar</button>
              <button onClick={salvar} disabled={loading} style={{background:'var(--gold)',color:'#111',border:'none',padding:'11px 20px',borderRadius:'var(--radius-sm)',fontSize:14,fontWeight:700,cursor:'pointer'}}>{loading?'Salvando...':'Salvar'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
