package com.barbeariadofiuza.repositories;

import com.barbeariadofiuza.entities.Agendamento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface AgendamentoRepository extends JpaRepository<Agendamento, Long> {

    List<Agendamento> findByData(LocalDate data);

    List<Agendamento> findByDataAndStatus(LocalDate data, String status);

    List<Agendamento> findByDataBetweenAndStatus(LocalDate inicio, LocalDate fim, String status);

    @Query("SELECT a FROM Agendamento a WHERE a.data = :data AND a.status = 'AGENDADO' " +
           "AND NOT (a.horaFim <= :inicio OR a.hora >= :fim)")
    List<Agendamento> findConflitos(@Param("data") LocalDate data,
                                    @Param("inicio") LocalTime inicio,
                                    @Param("fim") LocalTime fim);

    List<Agendamento> findByDataAndStatusAndNotificacaoEnviadaFalse(LocalDate data, String status);
}
