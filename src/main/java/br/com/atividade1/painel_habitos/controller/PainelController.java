package br.com.atividade1.painel_habitos.controller;

import br.com.atividade1.painel_habitos.model.PainelEstado;
import br.com.atividade1.painel_habitos.service.PainelService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/painel")
public class PainelController {

    private final PainelService service;

    public PainelController(PainelService service) {
        this.service = service;
    }

    @GetMapping
    public PainelEstado getEstado() {
        return service.obterEstado();
    }

    @PutMapping
    public PainelEstado atualizarEstado(@RequestBody PainelEstado estado) {
        return service.salvarEstado(estado);
    }

    @PostMapping("/novo-dia")
    public PainelEstado iniciarNovoDia() {
        return service.novoDia();
    }
}
