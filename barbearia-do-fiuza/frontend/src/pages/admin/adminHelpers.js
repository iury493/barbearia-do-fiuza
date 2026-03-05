
export const pageHeader = { display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:32,gap:16,flexWrap:"wrap" }
export const pageTitle = { fontSize:28,color:"var(--text-primary)",marginBottom:4,fontFamily:"var(--font-serif)" }
export const pageSub = { color:"var(--text-muted)",fontSize:14 }
export const btnPrimary = { background:"var(--gold)",color:"#111",border:"none",padding:"11px 20px",borderRadius:"var(--radius-sm)",fontSize:14,fontWeight:700,display:"flex",alignItems:"center",gap:6,cursor:"pointer",whiteSpace:"nowrap" }
export const btnCancel = { background:"transparent",border:"1px solid var(--border)",color:"var(--text-secondary)",padding:"11px 20px",borderRadius:"var(--radius-sm)",fontSize:14,cursor:"pointer" }
export const overlay = { position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:24 }
export const modalCard = { background:"var(--bg-card)",border:"1px solid var(--border)",borderRadius:"var(--radius)",padding:36,width:"100%",maxWidth:500,maxHeight:"90vh",overflowY:"auto" }
export const inputStyle = { background:"var(--bg-secondary)",border:"1px solid var(--border)",borderRadius:"var(--radius-sm)",padding:"12px 14px",color:"var(--text-primary)",fontSize:14,outline:"none",width:"100%",fontFamily:"var(--font-sans)" }
export const labelStyle = { fontSize:13,fontWeight:600,color:"var(--text-secondary)",display:"block",marginBottom:6 }
export const gold = { color:"var(--gold)",fontWeight:600 }
export const badge = (status) => ({
  display:"inline-flex",alignItems:"center",padding:"4px 10px",borderRadius:20,fontSize:12,fontWeight:600,
  background: ["AGENDADO","ATIVO","AUTHORIZED","authorized"].includes(status) ? "rgba(76,175,80,0.15)" : "rgba(229,85,85,0.15)",
  color: ["AGENDADO","ATIVO","AUTHORIZED","authorized"].includes(status) ? "#4CAF50" : "#E55"
})
export const tableWrapper = { background:"var(--bg-card)",border:"1px solid var(--border)",borderRadius:"var(--radius)",overflow:"hidden" }
export const tableHeader = { display:"grid",padding:"12px 20px",background:"rgba(201,168,106,0.08)",borderBottom:"1px solid var(--border)",fontSize:12,fontWeight:600,color:"var(--text-muted)",letterSpacing:"0.5px",textTransform:"uppercase" }
export const tableRow = { display:"grid",padding:"15px 20px",borderBottom:"1px solid var(--border)",alignItems:"center",fontSize:14,color:"var(--text-secondary)" }

