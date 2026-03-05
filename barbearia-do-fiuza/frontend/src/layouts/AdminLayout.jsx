import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { LayoutDashboard, Scissors, Calendar, Clock, CreditCard, Users, Settings, LogOut } from 'lucide-react'

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/servicos', label: 'Serviços', icon: Scissors },
  { to: '/admin/agenda', label: 'Agenda', icon: Calendar },
  { to: '/admin/horarios', label: 'Horários', icon: Clock },
  { to: '/admin/planos', label: 'Planos', icon: CreditCard },
  { to: '/admin/assinantes', label: 'Assinantes', icon: Users },
  { to: '/admin/config', label: 'Configurações', icon: Settings },
]

const s = {
  layout:{display:'flex',minHeight:'100vh',background:'var(--bg-primary)'},
  sidebar:{width:260,background:'var(--bg-secondary)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',padding:'24px 0',position:'fixed',top:0,left:0,height:'100vh',overflowY:'auto'},
  logo:{display:'flex',alignItems:'center',gap:12,padding:'0 24px 28px',borderBottom:'1px solid var(--border)',marginBottom:24},
  logoIcon:{fontSize:28,color:'var(--gold)'},
  logoTitle:{fontFamily:'var(--font-serif)',fontSize:18,fontWeight:700,color:'var(--gold)',lineHeight:1.1},
  logoSub:{fontSize:12,color:'var(--text-muted)'},
  nav:{flex:1,display:'flex',flexDirection:'column',gap:4,padding:'0 12px'},
  navItem:{display:'flex',alignItems:'center',gap:12,padding:'11px 16px',borderRadius:'var(--radius-sm)',color:'var(--text-secondary)',textDecoration:'none',fontSize:14,fontWeight:500,transition:'all 0.2s'},
  footer:{padding:'16px 24px',borderTop:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between',gap:8},
  avatar:{width:34,height:34,borderRadius:'50%',background:'var(--gold)',color:'#111',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:14,flexShrink:0},
  main:{flex:1,marginLeft:260,padding:32,minHeight:'100vh',background:'var(--bg-primary)'},
  logoutBtn:{background:'none',border:'none',color:'var(--text-muted)',padding:6,borderRadius:6,cursor:'pointer',display:'flex',alignItems:'center'},
}

export default function AdminLayout() {
  const { logout, user } = useAuthStore()
  const navigate = useNavigate()
  return (
    <div style={s.layout}>
      <aside style={s.sidebar}>
        <div style={s.logo}>
          <span style={s.logoIcon}>✂</span>
          <div>
            <div style={s.logoTitle}>Barbearia do Fiuza</div>
            <div style={s.logoSub}>Painel Admin</div>
          </div>
        </div>
        <nav style={s.nav}>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} style={({ isActive }) => ({
              ...s.navItem,
              background: isActive ? 'var(--gold-dim)' : 'transparent',
              color: isActive ? 'var(--gold)' : 'var(--text-secondary)',
              borderLeft: isActive ? '3px solid var(--gold)' : '3px solid transparent'
            })}>
              <Icon size={17} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div style={s.footer}>
          <div style={{display:'flex',alignItems:'center',gap:10,flex:1,minWidth:0}}>
            <div style={s.avatar}>{user?.nome?.[0] || 'A'}</div>
            <div style={{minWidth:0}}>
              <div style={{fontSize:13,fontWeight:600,color:'var(--text-primary)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{user?.nome}</div>
              <div style={{fontSize:11,color:'var(--text-muted)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{user?.email}</div>
            </div>
          </div>
          <button style={s.logoutBtn} onClick={() => { logout(); navigate('/admin/login') }}><LogOut size={16}/></button>
        </div>
      </aside>
      <main style={s.main}><Outlet /></main>
    </div>
  )
}
