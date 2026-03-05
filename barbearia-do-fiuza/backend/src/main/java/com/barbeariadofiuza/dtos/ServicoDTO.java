package com.barbeariadofiuza.dtos;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class ServicoDTO {
    @NotBlank(message = "Nome obrigatório")
    private String nome;
    private String descricao;
    @NotNull(message = "Preço obrigatório") @DecimalMin("0.01")
    private BigDecimal preco;
    @NotNull(message = "Duração obrigatória") @Min(1)
    private Integer duracaoMinutos;
    private Boolean ativo = true;
}
