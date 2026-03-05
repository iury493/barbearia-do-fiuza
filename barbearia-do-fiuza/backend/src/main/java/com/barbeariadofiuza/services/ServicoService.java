package com.barbeariadofiuza.services;

import com.barbeariadofiuza.dtos.ServicoDTO;
import com.barbeariadofiuza.entities.Servico;
import com.barbeariadofiuza.repositories.ServicoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ServicoService {

    private final ServicoRepository servicoRepository;

    public List<Servico> listarAtivos() { return servicoRepository.findByAtivoTrue(); }
    public List<Servico> listarTodos()  { return servicoRepository.findAll(); }

    public Servico buscarPorId(Long id) {
        return servicoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Serviço não encontrado: " + id));
    }

    public Servico criar(ServicoDTO dto) {
        return servicoRepository.save(Servico.builder()
                .nome(dto.getNome()).descricao(dto.getDescricao())
                .preco(dto.getPreco()).duracaoMinutos(dto.getDuracaoMinutos())
                .ativo(dto.getAtivo() != null ? dto.getAtivo() : true).build());
    }

    public Servico atualizar(Long id, ServicoDTO dto) {
        Servico s = buscarPorId(id);
        s.setNome(dto.getNome()); s.setDescricao(dto.getDescricao());
        s.setPreco(dto.getPreco()); s.setDuracaoMinutos(dto.getDuracaoMinutos());
        if (dto.getAtivo() != null) s.setAtivo(dto.getAtivo());
        return servicoRepository.save(s);
    }

    public void deletar(Long id) {
        Servico s = buscarPorId(id); s.setAtivo(false); servicoRepository.save(s);
    }
}
