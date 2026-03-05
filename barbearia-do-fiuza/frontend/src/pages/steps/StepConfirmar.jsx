import { useState } from 'react'
import { useAgendamentoStore } from '../../store/agendamentoStore'
import api from '../../services/api'
import toast from 'react-hot-toast'

export default function StepConfirmar({ onBack, onSuccess }) {
  const [loading, setLoading] = useState(false)
  const { servico, data, hora, nome, telefone, reset } = useAgendamentoStore()

  async function confirmar() {
    setLoading(true)
    try {
      await api.post('/agendamentos', {
        clienteNome: nome,
        clienteTelefone: telefone.replace(/\D/g,''),
        servicoId: servico.id,
        data,
        hora: String(hora).length === 5 ? hora + ':00' : hora
      })
      toast.success('Agendamento confirmado!')
      reset()
      onSuccess()
    } catch(err) {
      toast.error(err.response?.data?.message || 'Erro ao agendar. Tente novamente.')
    } finally { setLoading(false) }
  }

  const rowStyle = {display:'flex',justifyContent:'space-between',alignItems:'center',paddingBottom:14,marginBottom:14,borderBottom:'1px solid var(--border)'}

  return (
    <div>
      <h2 style={{fontSize:26,color:'var(--gold)',marginBottom:8,fontFamily:'var(--font-serif)'}}>Confirmar agendamento</h2>
      <p style={{color:'var(--text-secondary)',marginBottom:28,fontSize:14}}>Verifique os detalhes antes de confirmar</p>
      <div style={{background:'var(--bg-secondary)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:24,marginBottom:28}}>
        {[
          ['Serviço', servico?.nome],
          ['Valor', `R$ ${Number(servico?.preco).toFixed(2)}`],
          ['Data', data?.split('-').reverse().join('/')],
          ['Horário', String(hora).substring(0,5)],
          ['Nome', nome],
          ['WhatsApp', telefone],
        ].map(([label, val], i, arr) => (
          <div key={label} style={{...rowStyle, ...(i === arr.length-1 ? {borderBottom:'none',marginBottom:0,paddingBottom:0} : {})}}>
            <span style={{color:'var(--text-secondary)',fontSize:14}}>{label}</span>
            <span style={{color: label === 'Valor' ? 'var(--gold)' : 'var(--text-primary)',fontWeight:600,fontSize:15}}>{val}</span>
          </div>
        ))}
      </div>
      <div style={{display:'flex',justifyContent:'flex-end',gap:12}}>
        <button onClick={onBack} disabled={loading} style={{background:'transparent',color:'var(--text-secondary)',border:'1px solid var(--border)',padding:'13px 22px',borderRadius:'var(--radius-sm)',fontSize:15,cursor:'pointer'}}>← Voltar</button>
        <button onClick={confirmar} disabled={loading} style={{background:'var(--gold)',color:'#111',border:'none',padding:'13px 28px',borderRadius:'var(--radius-sm)',fontSize:15,fontWeight:700,cursor:'pointer',opacity:loading?0.6:1}}>
          {loading ? 'Confirmando...' : '✓ Confirmar agendamento'}
        </button>
      </div>
    </div>
  )
}
