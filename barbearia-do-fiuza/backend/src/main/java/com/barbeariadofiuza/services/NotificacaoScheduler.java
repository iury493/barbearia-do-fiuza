package com.barbeariadofiuza.services;

import com.barbeariadofiuza.entities.*;
import com.barbeariadofiuza.integrations.WhatsAppService;
import com.barbeariadofiuza.repositories.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import java.time.*;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificacaoScheduler {

    private final AgendamentoRepository agendamentoRepository;
    private final NotificacaoConfigRepository notificacaoConfigRepository;
    private final WhatsAppService whatsAppService;

    @Scheduled(fixedDelay = 60000)
    public void enviarNotificacoes() {
        NotificacaoConfig config = notificacaoConfigRepository.findAll().stream().findFirst().orElse(null);
        if (config == null) return;

        LocalDate hoje = LocalDate.now();
        LocalDateTime agora = LocalDateTime.now();

        List<Agendamento> pendentes = agendamentoRepository
                .findByDataAndStatusAndNotificacaoEnviadaFalse(hoje, "AGENDADO");

        for (Agendamento ag : pendentes) {
            LocalDateTime horaAg = LocalDateTime.of(ag.getData(), ag.getHora());
            LocalDateTime limite = horaAg.minusMinutes(config.getAntecedenciaMinutos());
            if (!agora.isBefore(limite) && agora.isBefore(horaAg)) {
                String msg = config.getMensagem()
                        .replace("{nome}", ag.getClienteNome())
                        .replace("{hora}", ag.getHora().toString().substring(0, 5))
                        .replace("{servico}", ag.getServico().getNome());
                whatsAppService.enviarMensagem(ag.getClienteTelefone(), msg);
                ag.setNotificacaoEnviada(true);
                agendamentoRepository.save(ag);
                log.info("Notificação enviada para {}", ag.getClienteNome());
            }
        }
    }
}
