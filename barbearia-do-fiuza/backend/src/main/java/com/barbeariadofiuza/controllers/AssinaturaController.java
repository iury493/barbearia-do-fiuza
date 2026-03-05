package com.barbeariadofiuza.controllers;

import com.barbeariadofiuza.dtos.AssinaturaRequest;
import com.barbeariadofiuza.entities.*;
import com.barbeariadofiuza.integrations.MercadoPagoService;
import com.barbeariadofiuza.repositories.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/assinaturas")
@RequiredArgsConstructor
public class AssinaturaController {

    private final AssinaturaRepository assinaturaRepository;
    private final PlanoRepository planoRepository;
    private final MercadoPagoService mercadoPagoService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> criar(@Valid @RequestBody AssinaturaRequest req) {
        Plano plano = planoRepository.findById(req.getPlanoId())
                .orElseThrow(() -> new RuntimeException("Plano não encontrado"));
        Map<String, Object> mpResp = mercadoPagoService.criarAssinatura(req, plano);
        Assinatura assinatura = Assinatura.builder()
                .plano(plano).clienteNome(req.getClienteNome())
                .clienteEmail(req.getClienteEmail()).telefone(req.getTelefone())
                .idAssinaturaMercadoPago(String.valueOf(mpResp.get("id")))
                .status("PENDENTE").build();
        assinaturaRepository.save(assinatura);
        return ResponseEntity.ok(Map.of(
            "assinaturaId", assinatura.getId(),
            "initPoint", mpResp.getOrDefault("init_point", "#"),
            "mercadoPagoId", mpResp.get("id")
        ));
    }

    @PostMapping("/webhook")
    public ResponseEntity<Void> webhook(@RequestBody Map<String, Object> payload) {
        mercadoPagoService.processarWebhook(payload);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Assinatura>> listar() {
        return ResponseEntity.ok(assinaturaRepository.findAll());
    }
}
