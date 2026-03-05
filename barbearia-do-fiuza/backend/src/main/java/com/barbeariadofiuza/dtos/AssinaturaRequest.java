package com.barbeariadofiuza.dtos;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class AssinaturaRequest {
    @NotNull(message = "Plano obrigatório")
    private Long planoId;
    @NotBlank(message = "Nome obrigatório")
    private String clienteNome;
    @NotBlank(message = "Email obrigatório") @Email
    private String clienteEmail;
    private String telefone;
}
