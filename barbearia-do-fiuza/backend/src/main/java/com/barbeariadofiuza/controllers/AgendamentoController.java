package com.barbeariadofiuza.controllers;

import com.barbeariadofiuza.dtos.*;
import com.barbeariadofiuza.services.AgendamentoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/agendamentos")
@RequiredArgsConstructor
public class AgendamentoController {

    private final AgendamentoService agendamentoService;

    @PostMapping
    public ResponseEntity<AgendamentoResponse> criar(@Valid @RequestBody AgendamentoRequest req) {
        return ResponseEntity.ok(agendamentoService.criar(req));
    }

    @GetMapping
    public ResponseEntity<List<AgendamentoResponse>> listar(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return ResponseEntity.ok(data != null
                ? agendamentoService.listarPorDia(data) : agendamentoService.listarTodos());
    }

    @PutMapping("/{id}/cancelar")
    public ResponseEntity<AgendamentoResponse> cancelar(@PathVariable Long id) {
        return ResponseEntity.ok(agendamentoService.cancelar(id));
    }

    @PutMapping("/{id}/reagendar")
    public ResponseEntity<AgendamentoResponse> reagendar(@PathVariable Long id,
                                                          @Valid @RequestBody AgendamentoRequest req) {
        return ResponseEntity.ok(agendamentoService.reagendar(id, req));
    }
}
