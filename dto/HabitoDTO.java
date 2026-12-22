package br.com.atividade1.painel_habitos.dto;
import java.util.List;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record HabitoDTO(
        String id,
        @NotBlank(message = "O título do hábito é obrigatório")
        @Size(max = 80, message = "O título deve ter no máximo 80 caracteres")
        String titulo,
        @NotBlank(message = "A categoria é obrigatória")
        String categoria,
        boolean concluido
) 
{
}
