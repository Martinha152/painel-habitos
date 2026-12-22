package br.com.atividade1.painel_habitos.exception;

import java.time.Instant;
import java.util.Map;

public record ErroRespostaDTO(
        Instant timestamp,
        int status,
        String erro,
        String mensagem,
        Map<String, String> campos
) {
}
