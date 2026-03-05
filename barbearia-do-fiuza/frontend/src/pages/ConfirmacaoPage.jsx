import { Link } from 'react-router-dom'
export default function ConfirmacaoPage() {
  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--bg-primary)',padding:24}}>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'60px 48px',textAlign:'center',maxWidth:480,width:'100%'}}>
        <div style={{width:80,height:80,borderRadius:'50%',background:'var(--gold)',color:'#111',fontSize:36,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 24px',fontWeight:700}}>✓</div>
        <h1 style={{fontSize:28,color:'var(--gold)',marginBottom:16}}>Agendamento confirmado!</h1>
        <p style={{color:'var(--text-secondary)',lineHeight:1.6,marginBottom:32}}>
          Você receberá uma mensagem no WhatsApp com os detalhes e um lembrete antes do horário. Obrigado pela preferência!
        </p>
        <Link to="/" style={{display:'inline-block',background:'var(--gold)',color:'#111',textDecoration:'none',padding:'14px 28px',borderRadius:'var(--radius-sm)',fontWeight:700,fontSize:15}}>
          Fazer novo agendamento
        </Link>
      </div>
    </div>
  )
}
