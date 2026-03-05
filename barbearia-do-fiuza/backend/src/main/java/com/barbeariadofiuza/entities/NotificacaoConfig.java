package com.barbeariadofiuza.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "notificacoes_config")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificacaoConfig {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "antecedencia_minutos", nullable = false)
    private Integer antecedenciaMinutos;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String mensagem;
}
