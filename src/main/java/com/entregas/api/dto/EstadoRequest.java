package com.entregas.api.dto;

import com.entregas.api.model.EstadoEntrega;
import jakarta.validation.constraints.NotNull;

public record EstadoRequest(@NotNull(message = "El estado es obligatorio") EstadoEntrega estado) {}
