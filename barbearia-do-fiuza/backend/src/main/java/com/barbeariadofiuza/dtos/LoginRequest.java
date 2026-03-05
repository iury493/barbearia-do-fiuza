package com.barbeariadofiuza.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {
    @NotBlank(message = "Email obrigatório")
    private String email;
    @NotBlank(message = "Senha obrigatória")
    private String senha;
}
