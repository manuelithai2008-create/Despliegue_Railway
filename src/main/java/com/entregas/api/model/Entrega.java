package com.entregas.api.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "entregas")
public class Entrega {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, updatable = false)
    private String codigoSeguimiento;

    @Column(nullable = false)
    private String destinatario;

    @Column(nullable = false)
    private String direccion;

    @Column(nullable = false)
    private String ciudad;

    private String telefono;
    private String descripcion;
    private String repartidor;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EstadoEntrega estado = EstadoEntrega.PENDIENTE;

    private LocalDateTime fechaCreacion;
    private LocalDateTime fechaActualizacion;
    private LocalDateTime fechaEntrega;

    @PrePersist
    void alCrear() {
        codigoSeguimiento = "ENT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        fechaCreacion = fechaActualizacion = LocalDateTime.now();
    }

    @PreUpdate
    void alActualizar() { fechaActualizacion = LocalDateTime.now(); }

    public Long getId() { return id; }
    public String getCodigoSeguimiento() { return codigoSeguimiento; }
    public String getDestinatario() { return destinatario; }
    public void setDestinatario(String v) { this.destinatario = v; }
    public String getDireccion() { return direccion; }
    public void setDireccion(String v) { this.direccion = v; }
    public String getCiudad() { return ciudad; }
    public void setCiudad(String v) { this.ciudad = v; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String v) { this.telefono = v; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String v) { this.descripcion = v; }
    public String getRepartidor() { return repartidor; }
    public void setRepartidor(String v) { this.repartidor = v; }
    public EstadoEntrega getEstado() { return estado; }
    public void setEstado(EstadoEntrega v) { this.estado = v; }
    public LocalDateTime getFechaCreacion() { return fechaCreacion; }
    public LocalDateTime getFechaActualizacion() { return fechaActualizacion; }
    public LocalDateTime getFechaEntrega() { return fechaEntrega; }
    public void setFechaEntrega(LocalDateTime v) { this.fechaEntrega = v; }
}
