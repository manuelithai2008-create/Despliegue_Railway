package com.entregas.api.controller;

import com.entregas.api.dto.EntregaRequest;
import com.entregas.api.dto.EstadoRequest;
import com.entregas.api.model.Entrega;
import com.entregas.api.model.EstadoEntrega;
import com.entregas.api.service.EntregaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/entregas")
public class EntregaController {

    private final EntregaService service;

    public EntregaController(EntregaService service) { this.service = service; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Entrega crear(@Valid @RequestBody EntregaRequest r) { return service.crear(r); }

    @GetMapping
    public List<Entrega> listar(@RequestParam(required = false) EstadoEntrega estado) { return service.listar(estado); }

    @GetMapping("/{id}")
    public Entrega obtener(@PathVariable Long id) { return service.obtener(id); }

    @GetMapping("/seguimiento/{codigo}")
    public Entrega seguimiento(@PathVariable String codigo) { return service.obtenerPorCodigo(codigo); }

    @PutMapping("/{id}")
    public Entrega actualizar(@PathVariable Long id, @Valid @RequestBody EntregaRequest r) { return service.actualizar(id, r); }

    @PatchMapping("/{id}/estado")
    public Entrega cambiarEstado(@PathVariable Long id, @Valid @RequestBody EstadoRequest r) {
        return service.cambiarEstado(id, r.estado());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) { service.eliminar(id); }
}
