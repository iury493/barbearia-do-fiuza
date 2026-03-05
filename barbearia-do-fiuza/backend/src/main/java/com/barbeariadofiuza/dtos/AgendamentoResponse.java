package com.barbeariadofiuza.dtos;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class AgendamentoResponse {
    private Long id;
    private String clienteNome;
    private String clienteTelefone;
    private String servicoNome;
    private BigDecimal servicoPreco;
    private LocalDate data;
    private LocalTime hora;
    private LocalTime horaFim;
    private String status;
}
