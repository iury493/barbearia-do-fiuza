package com.barbeariadofiuza.services;

import com.barbeariadofiuza.dtos.NotificacaoConfigDTO;
import com.barbeariadofiuza.entities.NotificacaoConfig;
import com.barbeariadofiuza.repositories.NotificacaoConfigRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificacaoConfigService {

    private final NotificacaoConfigRepository repo;

    public NotificacaoConfig buscar() {
        return repo.findAll().stream().findFirst().orElseGet(() -> {
            NotificacaoConfig c = new NotificacaoConfig();
            c.setAntecedenciaMinutos(60);
            c.setMensagem("Olá {nome}! Seu agendamento às {hora} para {servico}. Barbearia do Fiuza.");
            return repo.save(c);
        });
    }

    public NotificacaoConfig salvar(NotificacaoConfigDTO dto) {
        NotificacaoConfig c = buscar();
        c.setAntecedenciaMinutos(dto.getAntecedenciaMinutos());
        c.setMensagem(dto.getMensagem());
        return repo.save(c);
    }
}
