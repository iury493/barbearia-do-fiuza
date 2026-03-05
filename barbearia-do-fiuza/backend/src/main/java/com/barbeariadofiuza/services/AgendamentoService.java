package com.barbeariadofiuza.services;

import com.barbeariadofiuza.dtos.*;
import com.barbeariadofiuza.entities.*;
import com.barbeariadofiuza.repositories.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AgendamentoService {

    private final AgendamentoRepository agendamentoRepository;
    private final ServicoRepository servicoRepository;

    public AgendamentoResponse criar(AgendamentoRequest req) {
        Servico s = servicoRepository.findById(req.getServicoId())
                .orElseThrow(() -> new RuntimeException("Serviço não encontrado"));
        Agendamento ag = Agendamento.builder()
                .clienteNome(req.getClienteNome())
                .clienteTelefone(req.getClienteTelefone())
                .servico(s).data(req.getData()).hora(req.getHora())
                .horaFim(req.getHora().plusMinutes(s.getDuracaoMinutos()))
                .build();
        return toResponse(agendamentoRepository.save(ag));
    }

    public List<AgendamentoResponse> listarPorDia(LocalDate data) {
        return agendamentoRepository.findByData(data).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<AgendamentoResponse> listarTodos() {
        return agendamentoRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public AgendamentoResponse cancelar(Long id) {
        Agendamento ag = agendamentoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Agendamento não encontrado"));
        ag.setStatus("CANCELADO");
        return toResponse(agendamentoRepository.save(ag));
    }

    public AgendamentoResponse reagendar(Long id, AgendamentoRequest req) {
        Agendamento ag = agendamentoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Agendamento não encontrado"));
        Servico s = servicoRepository.findById(req.getServicoId())
                .orElseThrow(() -> new RuntimeException("Serviço não encontrado"));
        ag.setData(req.getData()); ag.setHora(req.getHora());
        ag.setHoraFim(req.getHora().plusMinutes(s.getDuracaoMinutos()));
        ag.setServico(s); ag.setNotificacaoEnviada(false);
        return toResponse(agendamentoRepository.save(ag));
    }

    private AgendamentoResponse toResponse(Agendamento ag) {
        AgendamentoResponse r = new AgendamentoResponse();
        r.setId(ag.getId()); r.setClienteNome(ag.getClienteNome());
        r.setClienteTelefone(ag.getClienteTelefone());
        r.setServicoNome(ag.getServico().getNome());
        r.setServicoPreco(ag.getServico().getPreco());
        r.setData(ag.getData()); r.setHora(ag.getHora());
        r.setHoraFim(ag.getHoraFim()); r.setStatus(ag.getStatus());
        return r;
    }
}
