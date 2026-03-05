package com.barbeariadofiuza.dtos;

import lombok.Data;
import java.time.LocalTime;

@Data
public class HorarioConfigDTO {
    private Long id;
    private Integer diaSemana;
    private LocalTime horaInicio;
    private LocalTime horaFim;
    private LocalTime intervaloInicio;
    private LocalTime intervaloFim;
    private Boolean ativo = true;
}
