import { create } from 'zustand'
export const useAgendamentoStore = create((set) => ({
  servico: null, data: null, hora: null, nome: '', telefone: '',
  setServico: (v) => set({ servico: v }),
  setData: (v) => set({ data: v }),
  setHora: (v) => set({ hora: v }),
  setNome: (v) => set({ nome: v }),
  setTelefone: (v) => set({ telefone: v }),
  reset: () => set({ servico: null, data: null, hora: null, nome: '', telefone: '' })
}))
