package com.barbeariadofiuza.repositories;

import com.barbeariadofiuza.entities.Assinatura;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface AssinaturaRepository extends JpaRepository<Assinatura, Long> {
    List<Assinatura> findByStatus(String status);
    Optional<Assinatura> findByIdAssinaturaMercadoPago(String id);
}
