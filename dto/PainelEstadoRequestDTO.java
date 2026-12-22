package br.com.atividade1.painel_habitos.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import java.util.List;

public record PainelEstadoRequestDTO(
        @NotBlank(message = "A data de referência é obrigatória")
        String dataReferencia,
        @Min(value = 500, message = "A meta de água deve ser de no mínimo 500 ml")
        @Max(value = 10000, message = "A meta de água deve ser de no máximo 10000 ml")
        int metaAguaMl,
        @Min(value = 0, message = "A água consumida não pode ser negativa")
        int aguaConsumidaMl,
        List<Integer> historicoAgua,
        String filtroAtual,
        String categoriaFiltro,
        @Valid
        List<HabitoDTO> habitos
) {
}
