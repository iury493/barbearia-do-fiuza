const steps = ['Serviço','Data','Horário','Seus dados','Confirmar']
export default function StepIndicator({ currentStep }) {
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',flexWrap:'wrap',gap:4,marginBottom:36}}>
      {steps.map((label, i) => (
        <div key={i} style={{display:'flex',alignItems:'center'}}>
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
            <div style={{
              width:36,height:36,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',
              fontSize:13,fontWeight:600,transition:'all 0.3s',
              background: i < currentStep ? 'var(--gold)' : i === currentStep ? 'var(--gold-dim)' : 'var(--bg-secondary)',
              border: `2px solid ${i <= currentStep ? 'var(--gold)' : 'var(--text-muted)'}`,
              color: i < currentStep ? '#111' : i === currentStep ? 'var(--gold)' : 'var(--text-muted)'
            }}>
              {i < currentStep ? '✓' : i+1}
            </div>
            <span style={{fontSize:10,color: i === currentStep ? 'var(--gold)' : 'var(--text-muted)',fontWeight: i === currentStep ? 600 : 400}}>
              {label}
            </span>
          </div>
          {i < steps.length-1 && (
            <div style={{width:32,height:2,background: i < currentStep ? 'var(--gold)' : 'var(--border)',margin:'0 4px',marginBottom:18}} />
          )}
        </div>
      ))}
    </div>
  )
}
