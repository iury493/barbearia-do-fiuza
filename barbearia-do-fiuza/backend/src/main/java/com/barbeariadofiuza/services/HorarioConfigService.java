package com.barbeariadofiuza.services;

import com.barbeariadofiuza.dtos.HorarioConfigDTO;
import com.barbeariadofiuza.entities.HorarioConfig;
import com.barbeariadofiuza.repositories.HorarioConfigRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HorarioConfigService {

    private final HorarioConfigRepository repo;

    public List<HorarioConfig> listar() { return repo.findAll(); }

    public HorarioConfig salvar(HorarioConfigDTO dto) {
        HorarioConfig h = dto.getId() != null
                ? repo.findById(dto.getId()).orElse(new HorarioConfig())
                : new HorarioConfig();
        h.setDiaSemana(dto.getDiaSemana()); h.setHoraInicio(dto.getHoraInicio());
        h.setHoraFim(dto.getHoraFim()); h.setIntervaloInicio(dto.getIntervaloInicio());
        h.setIntervaloFim(dto.getIntervaloFim());
        h.setAtivo(dto.getAtivo() != null ? dto.getAtivo() : true);
        return repo.save(h);
    }

    public void deletar(Long id) { repo.deleteById(id); }
}
