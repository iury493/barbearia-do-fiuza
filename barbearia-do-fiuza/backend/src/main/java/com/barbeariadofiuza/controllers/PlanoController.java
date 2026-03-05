package com.barbeariadofiuza.controllers;

import com.barbeariadofiuza.dtos.PlanoDTO;
import com.barbeariadofiuza.entities.Plano;
import com.barbeariadofiuza.services.PlanoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/planos")
@RequiredArgsConstructor
public class PlanoController {

    private final PlanoService planoService;

    @GetMapping
    public ResponseEntity<List<Plano>> listar(@RequestParam(required = false) Boolean todos) {
        return ResponseEntity.ok(Boolean.TRUE.equals(todos)
                ? planoService.listarTodos() : planoService.listarAtivos());
    }

    @PostMapping
    public ResponseEntity<Plano> criar(@Valid @RequestBody PlanoDTO dto) {
        return ResponseEntity.ok(planoService.criar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Plano> atualizar(@PathVariable Long id, @Valid @RequestBody PlanoDTO dto) {
        return ResponseEntity.ok(planoService.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        planoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
