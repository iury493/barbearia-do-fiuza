package com.barbeariadofiuza.services;

import com.barbeariadofiuza.dtos.PlanoDTO;
import com.barbeariadofiuza.entities.Plano;
import com.barbeariadofiuza.repositories.PlanoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PlanoService {

    private final PlanoRepository planoRepository;

    public List<Plano> listarAtivos() { return planoRepository.findByAtivoTrue(); }
    public List<Plano> listarTodos()  { return planoRepository.findAll(); }

    public Plano criar(PlanoDTO dto) {
        return planoRepository.save(Plano.builder()
                .nome(dto.getNome()).descricao(dto.getDescricao())
                .precoMensal(dto.getPrecoMensal()).ativo(true).build());
    }

    public Plano atualizar(Long id, PlanoDTO dto) {
        Plano p = planoRepository.findById(id).orElseThrow();
        p.setNome(dto.getNome()); p.setDescricao(dto.getDescricao());
        p.setPrecoMensal(dto.getPrecoMensal());
        if (dto.getAtivo() != null) p.setAtivo(dto.getAtivo());
        return planoRepository.save(p);
    }

    public void deletar(Long id) {
        Plano p = planoRepository.findById(id).orElseThrow();
        p.setAtivo(false); planoRepository.save(p);
    }
}
