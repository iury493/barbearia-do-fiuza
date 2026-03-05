import { useEffect, useState } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { Plus, Trash2 } from 'lucide-react'

const dias = ['','Dom','Seg','Ter','Qua','Qui','Sex','Sáb']
const emptyForm = { diaSemana:2, horaInicio:'09:00', horaFim:'19:00', intervaloInicio:'12:00', intervaloFim:'13:00', ativo:true }

export default function HorariosPage() {
  const [horarios, setHorarios] = useState([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const inputStyle = {background:'var(--bg-secondary)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',padding:'12px 14px',color:'var(--text-primary)',fontSize:14,outline:'none',width:'100%',fontFamily:'var(--font-sans)'}
  const labelStyle = {fontSize:13,fontWeight:600,color:'var(--text-secondary)',display:'block',marginBottom:6}

  useEffect(() => { api.get('/config/horarios').then(r => setHorarios(r.data)) }, [])

  async function salvar() {
    setLoading(true)
    try {
      await api.post('/config/horarios', {
        ...form, diaSemana: Number(form.diaSemana),
        horaInicio: form.horaInicio+':00', horaFim: form.horaFim+':00',
        intervaloInicio: form.intervaloInicio ? form.intervaloInicio+':00' : null,
        intervaloFim: form.intervaloFim ? form.intervaloFim+':00' : null,
      })
      toast.success('Horário salvo!')
      setModal(false)
      const r = await api.get('/config/horarios'); setHorarios(r.data)
    } catch { toast.error('Erro ao salvar') } finally { setLoading(false) }
  }

  async function deletar(id) {
    if (!confirm('Remover?')) return
    await api.delete(`/config/horarios/${id}`); toast.success('Removido')
    const r = await api.get('/config/horarios'); setHorarios(r.data)
  }

  return (
    <div>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:32,flexWrap:'wrap',gap:16}}>
        <div><h1 style={{fontSize:28,fontFamily:'var(--font-serif)',marginBottom:4}}>Horários</h1><p style={{color:'var(--text-muted)',fontSize:14}}>Configure os dias e horários de funcionamento</p></div>
        <button onClick={() => { setForm(emptyForm); setModal(true) }} style={{background:'var(--gold)',color:'#111',border:'none',padding:'11px 20px',borderRadius:'var(--radius-sm)',fontSize:14,fontWeight:700,display:'flex',alignItems:'center',gap:6,cursor:'pointer'}}><Plus size={16}/>Adicionar</button>
      </div>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
        <div style={{display:'grid',gridTemplateColumns:'80px 100px 100px 160px 80px 60px',padding:'12px 20px',background:'rgba(201,168,106,0.08)',borderBottom:'1px solid var(--border)',fontSize:12,fontWeight:600,color:'var(--text-muted)',textTransform:'uppercase',gap:12}}>
          <span>Dia</span><span>Abertura</span><span>Fechamento</span><span>Intervalo</span><span>Status</span><span>Ação</span>
        </div>
        {horarios.map((h,i) => (
          <div key={h.id} style={{display:'grid',gridTemplateColumns:'80px 100px 100px 160px 80px 60px',padding:'15px 20px',borderBottom:i<horarios.length-1?'1px solid var(--border)':'none',alignItems:'center',gap:12,fontSize:14}}>
            <span style={{color:'var(--gold)',fontWeight:700}}>{dias[h.diaSemana]}</span>
            <span>{String(h.horaInicio).substring(0,5)}</span>
            <span>{String(h.horaFim).substring(0,5)}</span>
            <span style={{color:'var(--text-muted)',fontSize:13}}>{h.intervaloInicio ? `${String(h.intervaloInicio).substring(0,5)} – ${String(h.intervaloFim).substring(0,5)}` : '—'}</span>
            <span style={{display:'inline-flex',alignItems:'center',padding:'4px 8px',borderRadius:20,fontSize:11,fontWeight:600,background:h.ativo?'rgba(76,175,80,0.15)':'rgba(229,85,85,0.15)',color:h.ativo?'#4CAF50':'#E55'}}>{h.ativo?'Ativo':'Inativo'}</span>
            <button onClick={() => deletar(h.id)} style={{background:'none',border:'1px solid var(--border)',color:'#E55',width:30,height:30,borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Trash2 size={13}/></button>
          </div>
        ))}
      </div>
      {modal && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000,padding:24}} onClick={() => setModal(false)}>
          <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:36,width:'100%',maxWidth:480}} onClick={e => e.stopPropagation()}>
            <h3 style={{fontSize:20,color:'var(--gold)',marginBottom:24}}>Adicionar horário</h3>
            <div style={{display:'flex',flexDirection:'column',gap:16,marginBottom:24}}>
              <div>
                <label style={labelStyle}>Dia da semana</label>
                <select style={inputStyle} value={form.diaSemana} onChange={e => setForm({...form,diaSemana:e.target.value})}>
                  {dias.map((d,i) => i > 0 && <option key={i} value={i}>{d}</option>)}
                </select>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                <div><label style={labelStyle}>Abertura</label><input style={inputStyle} type="time" value={form.horaInicio} onChange={e=>setForm({...form,horaInicio:e.target.value})}/></div>
                <div><label style={labelStyle}>Fechamento</label><input style={inputStyle} type="time" value={form.horaFim} onChange={e=>setForm({...form,horaFim:e.target.value})}/></div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                <div><label style={labelStyle}>Intervalo início</label><input style={inputStyle} type="time" value={form.intervaloInicio} onChange={e=>setForm({...form,intervaloInicio:e.target.value})}/></div>
                <div><label style={labelStyle}>Intervalo fim</label><input style={inputStyle} type="time" value={form.intervaloFim} onChange={e=>setForm({...form,intervaloFim:e.target.value})}/></div>
              </div>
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
