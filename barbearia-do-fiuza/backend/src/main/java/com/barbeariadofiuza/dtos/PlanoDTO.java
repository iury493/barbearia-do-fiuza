package com.barbeariadofiuza.dtos;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class PlanoDTO {
    @NotBlank(message = "Nome obrigatório")
    private String nome;
    private String descricao;
    @NotNull(message = "Preço obrigatório") @DecimalMin("0.01")
    private BigDecimal precoMensal;
    private Boolean ativo = true;
}
