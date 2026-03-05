package com.barbeariadofiuza.repositories;

import com.barbeariadofiuza.entities.HorarioConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface HorarioConfigRepository extends JpaRepository<HorarioConfig, Long> {
    List<HorarioConfig> findByAtivoTrue();
    Optional<HorarioConfig> findByDiaSemanaAndAtivoTrue(Integer diaSemana);
}
