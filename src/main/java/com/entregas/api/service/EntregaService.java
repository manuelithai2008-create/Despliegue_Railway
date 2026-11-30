package com.entregas.api.service;

import com.entregas.api.dto.EntregaRequest;
import com.entregas.api.exception.RecursoNoEncontradoException;
import com.entregas.api.model.Entrega;
import com.entregas.api.model.EstadoEntrega;
import com.entregas.api.repository.EntregaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class EntregaService {

    private final EntregaRepository repo;

    public EntregaService(EntregaRepository repo) { this.repo = repo; }

    public Entrega crear(EntregaRequest r) {
        Entrega e = new Entrega();
        aplicar(e, r);
        return repo.save(e);
    }

    @Transactional(readOnly = true)
    public List<Entrega> listar(EstadoEntrega estado) {
        return estado == null ? repo.findAllByOrderByFechaCreacionDesc()
                              : repo.findByEstadoOrderByFechaCreacionDesc(estado);
    }

    @Transactional(readOnly = true)
    public Entrega obtener(Long id) {
        return repo.findById(id).orElseThrow(() -> new RecursoNoEncontradoException("No existe la entrega con id " + id));
    }

    @Transactional(readOnly = true)
    public Entrega obtenerPorCodigo(String codigo) {
        return repo.findByCodigoSeguimiento(codigo)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe la entrega con código " + codigo));
    }

    public Entrega actualizar(Long id, EntregaRequest r) {
        Entrega e = obtener(id);
        aplicar(e, r);
        return repo.save(e);
    }

    public Entrega cambiarEstado(Long id, EstadoEntrega nuevo) {
        Entrega e = obtener(id);
        e.setEstado(nuevo);
        e.setFechaEntrega(nuevo == EstadoEntrega.ENTREGADA ? LocalDateTime.now() : null);
        return repo.save(e);
    }

    public void eliminar(Long id) { repo.delete(obtener(id)); }

    private void aplicar(Entrega e, EntregaRequest r) {
        e.setDestinatario(r.destinatario());
        e.setDireccion(r.direccion());
        e.setCiudad(r.ciudad());
        e.setTelefono(r.telefono());
        e.setDescripcion(r.descripcion());
        e.setRepartidor(r.repartidor());
    }
}
