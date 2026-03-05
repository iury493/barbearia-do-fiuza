package com.barbeariadofiuza.integrations;

import com.barbeariadofiuza.dtos.AssinaturaRequest;
import com.barbeariadofiuza.entities.*;
import com.barbeariadofiuza.repositories.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class MercadoPagoService {

    @Value("${mercadopago.access.token}")
    private String accessToken;

    private final RestTemplate restTemplate;
    private final AssinaturaRepository assinaturaRepository;

    public Map<String, Object> criarAssinatura(AssinaturaRequest request, Plano plano) {
        if (accessToken == null || accessToken.isBlank()) {
            log.warn("[MercadoPago] Token não configurado. Simulando resposta.");
            String fakeId = "TEST_" + UUID.randomUUID();
            return Map.of("id", fakeId, "init_point", "https://www.mercadopago.com.br/");
        }
        String url = "https://api.mercadopago.com/preapproval";
        Map<String, Object> body = new HashMap<>();
        body.put("back_url", "http://localhost:3000/planos/sucesso");
        body.put("reason", "Assinatura " + plano.getNome() + " - Barbearia do Fiuza");
        body.put("payer_email", request.getClienteEmail());
        body.put("status", "pending");
        body.put("auto_recurring", Map.of(
            "frequency", 1, "frequency_type", "months",
            "transaction_amount", plano.getPrecoMensal(), "currency_id", "BRL"
        ));
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(accessToken);
        headers.setContentType(MediaType.APPLICATION_JSON);
        try {
            ResponseEntity<Map> resp = restTemplate.postForEntity(url, new HttpEntity<>(body, headers), Map.class);
            return resp.getBody();
        } catch (Exception e) {
            log.error("[MercadoPago] Erro: {}", e.getMessage());
            throw new RuntimeException("Erro ao criar assinatura no Mercado Pago: " + e.getMessage());
        }
    }

    public void processarWebhook(Map<String, Object> payload) {
        String type = (String) payload.get("type");
        if (!"subscription_preapproval".equals(type)) return;
        Map<String, Object> data = (Map<String, Object>) payload.get("data");
        if (data == null) return;
        String mpId = String.valueOf(data.get("id"));
        String status = (String) payload.getOrDefault("status", "authorized");
        assinaturaRepository.findByIdAssinaturaMercadoPago(mpId).ifPresent(a -> {
            a.setStatus(status.toUpperCase());
            if ("authorized".equalsIgnoreCase(status)) {
                a.setDataInicio(LocalDate.now());
                a.setDataFim(LocalDate.now().plusMonths(1));
            }
            assinaturaRepository.save(a);
            log.info("[MercadoPago] Assinatura {} atualizada para {}", mpId, status);
        });
    }
}
