package com.barbeariadofiuza.controllers;

import com.barbeariadofiuza.dtos.ServicoDTO;
import com.barbeariadofiuza.entities.Servico;
import com.barbeariadofiuza.services.ServicoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/servicos")
@RequiredArgsConstructor
public class ServicoController {

    private final ServicoService servicoService;

    @GetMapping
    public ResponseEntity<List<Servico>> listar(@RequestParam(required = false) Boolean todos) {
        return ResponseEntity.ok(Boolean.TRUE.equals(todos)
                ? servicoService.listarTodos() : servicoService.listarAtivos());
    }

    @PostMapping
    public ResponseEntity<Servico> criar(@Valid @RequestBody ServicoDTO dto) {
        return ResponseEntity.ok(servicoService.criar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Servico> atualizar(@PathVariable Long id, @Valid @RequestBody ServicoDTO dto) {
        return ResponseEntity.ok(servicoService.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        servicoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
