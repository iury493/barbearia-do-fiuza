package com.barbeariadofiuza.controllers;

import com.barbeariadofiuza.dtos.*;
import com.barbeariadofiuza.entities.*;
import com.barbeariadofiuza.services.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/config")
@RequiredArgsConstructor
public class ConfigController {

    private final HorarioConfigService horarioConfigService;
    private final NotificacaoConfigService notificacaoConfigService;

    @GetMapping("/horarios")
    public ResponseEntity<List<HorarioConfig>> listarHorarios() {
        return ResponseEntity.ok(horarioConfigService.listar());
    }

    @PostMapping("/horarios")
    public ResponseEntity<HorarioConfig> salvarHorario(@RequestBody HorarioConfigDTO dto) {
        return ResponseEntity.ok(horarioConfigService.salvar(dto));
    }

    @DeleteMapping("/horarios/{id}")
    public ResponseEntity<Void> deletarHorario(@PathVariable Long id) {
        horarioConfigService.deletar(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/notificacao")
    public ResponseEntity<NotificacaoConfig> buscarNotificacao() {
        return ResponseEntity.ok(notificacaoConfigService.buscar());
    }

    @PutMapping("/notificacao")
    public ResponseEntity<NotificacaoConfig> salvarNotificacao(@Valid @RequestBody NotificacaoConfigDTO dto) {
        return ResponseEntity.ok(notificacaoConfigService.salvar(dto));
    }
}
