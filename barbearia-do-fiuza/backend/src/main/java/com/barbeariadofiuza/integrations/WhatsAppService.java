package com.barbeariadofiuza.integrations;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class WhatsAppService {

    @Value("${whatsapp.api.url}")
    private String apiUrl;

    @Value("${whatsapp.phone.id}")
    private String phoneId;

    @Value("${whatsapp.token}")
    private String token;

    private final RestTemplate restTemplate;

    public void enviarMensagem(String telefone, String mensagem) {
        if (phoneId == null || phoneId.isBlank() || token == null || token.isBlank()) {
            log.warn("[WhatsApp] Não configurado. Mensagem para {} não enviada: {}", telefone, mensagem);
            return;
        }
        String url = apiUrl + "/" + phoneId + "/messages";
        String tel = formatarTelefone(telefone);
        Map<String, Object> body = Map.of(
            "messaging_product", "whatsapp",
            "to", tel,
            "type", "text",
            "text", Map.of("body", mensagem)
        );
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);
        headers.setContentType(MediaType.APPLICATION_JSON);
        try {
            ResponseEntity<String> resp = restTemplate.postForEntity(url, new HttpEntity<>(body, headers), String.class);
            log.info("[WhatsApp] Enviado para {}. Status: {}", tel, resp.getStatusCode());
        } catch (Exception e) {
            log.error("[WhatsApp] Erro ao enviar para {}: {}", tel, e.getMessage());
        }
    }

    private String formatarTelefone(String telefone) {
        String n = telefone.replaceAll("[^0-9]", "");
        return n.startsWith("55") ? n : "55" + n;
    }
}
