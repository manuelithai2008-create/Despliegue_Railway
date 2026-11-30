package com.entregas.api.dto;

import jakarta.validation.constraints.NotBlank;

public record EntregaRequest(
        @NotBlank(message = "El destinatario es obligatorio") String destinatario,
        @NotBlank(message = "La dirección es obligatoria") String direccion,
        @NotBlank(message = "La ciudad es obligatoria") String ciudad,
        String telefono,
        String descripcion,
        String repartidor) {}
