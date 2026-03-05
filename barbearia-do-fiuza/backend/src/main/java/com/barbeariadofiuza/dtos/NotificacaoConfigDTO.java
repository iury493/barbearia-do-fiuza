package com.barbeariadofiuza.dtos;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class NotificacaoConfigDTO {
    @NotNull @Min(1)
    private Integer antecedenciaMinutos;
    @NotBlank
    private String mensagem;
}
