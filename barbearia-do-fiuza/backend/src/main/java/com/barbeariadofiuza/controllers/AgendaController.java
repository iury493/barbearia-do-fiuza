package com.barbeariadofiuza.controllers;

import com.barbeariadofiuza.services.AgendaService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.*;
import java.util.List;

@RestController
@RequestMapping("/agenda")
@RequiredArgsConstructor
public class AgendaController {

    private final AgendaService agendaService;

    @GetMapping("/dias-disponiveis")
    public ResponseEntity<List<LocalDate>> getDias(@RequestParam Long servicoId) {
        return ResponseEntity.ok(agendaService.getDiasDisponiveis(servicoId));
    }

    @GetMapping("/horarios-disponiveis")
    public ResponseEntity<List<LocalTime>> getHorarios(
            @RequestParam Long servicoId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return ResponseEntity.ok(agendaService.getHorariosDisponiveis(servicoId, data));
    }
}
