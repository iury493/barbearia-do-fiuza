package com.barbeariadofiuza.dtos;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class AgendamentoRequest {
    @NotBlank(message = "Nome obrigatório")
    private String clienteNome;
    @NotBlank(message = "Telefone obrigatório")
    private String clienteTelefone;
    @NotNull(message = "Serviço obrigatório")
    private Long servicoId;
    @NotNull(message = "Data obrigatória")
    private LocalDate data;
    @NotNull(message = "Hora obrigatória")
    private LocalTime hora;
}
