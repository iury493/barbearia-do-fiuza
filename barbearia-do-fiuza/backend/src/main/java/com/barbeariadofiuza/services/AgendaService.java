package com.barbeariadofiuza.services;

import com.barbeariadofiuza.entities.*;
import com.barbeariadofiuza.repositories.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.*;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AgendaService {

    private final HorarioConfigRepository horarioConfigRepository;
    private final AgendamentoRepository agendamentoRepository;
    private final ServicoRepository servicoRepository;

    public List<LocalDate> getDiasDisponiveis(Long servicoId) {
        List<LocalDate> dias = new ArrayList<>();
        LocalDate hoje = LocalDate.now();
        for (int i = 1; i <= 30; i++) {
            LocalDate dia = hoje.plusDays(i);
            int ds = dia.getDayOfWeek().getValue() + 1;
            if (ds == 8) ds = 1;
            Optional<HorarioConfig> cfg = horarioConfigRepository.findByDiaSemanaAndAtivoTrue(ds);
            if (cfg.isPresent() && !calcularHorariosLivres(dia, cfg.get(), servicoId).isEmpty()) {
                dias.add(dia);
            }
        }
        return dias;
    }

    public List<LocalTime> getHorariosDisponiveis(Long servicoId, LocalDate data) {
        int ds = data.getDayOfWeek().getValue() + 1;
        if (ds == 8) ds = 1;
        Optional<HorarioConfig> cfg = horarioConfigRepository.findByDiaSemanaAndAtivoTrue(ds);
        return cfg.map(c -> calcularHorariosLivres(data, c, servicoId)).orElse(Collections.emptyList());
    }

    private List<LocalTime> calcularHorariosLivres(LocalDate data, HorarioConfig config, Long servicoId) {
        Servico servico = servicoRepository.findById(servicoId).orElseThrow();
        int dur = servico.getDuracaoMinutos();
        List<LocalTime> horarios = new ArrayList<>();
        LocalTime cursor = config.getHoraInicio();

        while (!cursor.plusMinutes(dur).isAfter(config.getHoraFim())) {
            LocalTime fim = cursor.plusMinutes(dur);

            boolean noIntervalo = config.getIntervaloInicio() != null && config.getIntervaloFim() != null
                    && cursor.isBefore(config.getIntervaloFim())
                    && fim.isAfter(config.getIntervaloInicio());

            boolean temConflito = !agendamentoRepository.findConflitos(data, cursor, fim).isEmpty();

            boolean noPassado = data.isEqual(LocalDate.now()) && cursor.isBefore(LocalTime.now().plusMinutes(30));

            if (!noIntervalo && !temConflito && !noPassado) {
                horarios.add(cursor);
            }
            cursor = cursor.plusMinutes(dur);
        }
        return horarios;
    }
}
