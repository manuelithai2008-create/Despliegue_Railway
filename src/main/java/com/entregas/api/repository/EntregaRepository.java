package com.entregas.api.repository;

import com.entregas.api.model.Entrega;
import com.entregas.api.model.EstadoEntrega;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface EntregaRepository extends JpaRepository<Entrega, Long> {
    Optional<Entrega> findByCodigoSeguimiento(String codigo);
    List<Entrega> findByEstadoOrderByFechaCreacionDesc(EstadoEntrega estado);
    List<Entrega> findAllByOrderByFechaCreacionDesc();
}
