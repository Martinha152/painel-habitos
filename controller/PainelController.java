package br.com.atividade1.painel_habitos.controller;

import br.com.atividade1.painel_habitos.dto.PainelEstadoRequestDTO;
import br.com.atividade1.painel_habitos.dto.PainelEstadoResponseDTO;
import br.com.atividade1.painel_habitos.mapper.PainelMapper;
import br.com.atividade1.painel_habitos.model.PainelEstado;
import br.com.atividade1.painel_habitos.service.PainelService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/painel")
public class PainelController {

    private final PainelService service;
    private final PainelMapper mapper;

    public PainelController(PainelService service, PainelMapper mapper) {
        this.service = service;
        this.mapper = mapper;
    }

     @GetMapping
    public ResponseEntity<PainelEstadoResponseDTO> getEstado() {
        PainelEstado estado = service.obterEstado();
        return ResponseEntity.ok(mapper.toResponseDTO(estado));
    }

    @PutMapping
    public ResponseEntity<PainelEstadoResponseDTO> atualizarEstado( @Valid @RequestBody PainelEstadoRequestDTO request) {
        PainelEstado estadoAtualizado = service.salvarEstado(mapper.toEntity(request));
        return ResponseEntity.ok(mapper.toResponseDTO(estadoAtualizado));
    }

    @PostMapping("/novo-dia")
    public ResponseEntity<PainelEstadoResponseDTO> iniciarNovoDia() {
        PainelEstado novoEstado = service.novoDia();
        return ResponseEntity.ok(mapper.toResponseDTO(novoEstado));
    }
}
