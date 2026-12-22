package br.com.atividade1.painel_habitos.dto;

import java.util.List;

public record PainelEstadoResponseDTO(
        String dataReferencia,
        int metaAguaMl,
        int aguaConsumidaMl,
        List<Integer> historicoAgua,
        String filtroAtual,
        String categoriaFiltro,
        List<HabitoDTO> habitos
) {
}
