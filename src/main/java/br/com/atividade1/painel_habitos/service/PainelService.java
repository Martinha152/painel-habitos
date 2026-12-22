package br.com.atividade1.painel_habitos.service;

import br.com.atividade1.painel_habitos.model.Habito;
import br.com.atividade1.painel_habitos.model.PainelEstado;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class PainelService {

    private static final List<String> CATEGORIAS = List.of("Saúde", "Estudo", "Rotina", "Lazer");
    private PainelEstado estado;

    public PainelService() {
        this.estado = estadoInicial();
    }

    private PainelEstado estadoInicial() {
        PainelEstado novo = new PainelEstado();
        novo.setDataReferencia(LocalDate.now().toString());
        novo.setHabitos(List.of(
                new Habito(UUID.randomUUID().toString(), "Ler 15 páginas", "Estudo", false),
                new Habito(UUID.randomUUID().toString(), "Alongar-se pela manhã", "Saúde", false)
        ));
        return novo;
    }

    public synchronized PainelEstado obterEstado() {
        return estado;
    }

    public synchronized PainelEstado salvarEstado(PainelEstado entrada) {
        if (entrada == null) {
            return estado;
        }

        int meta = Math.max(500, Math.min(10000, entrada.getMetaAguaMl() == 0 ? 2000 : entrada.getMetaAguaMl()));
        int agua = Math.max(0, entrada.getAguaConsumidaMl());

        estado.setDataReferencia(
                (entrada.getDataReferencia() == null || entrada.getDataReferencia().isBlank())
                        ? LocalDate.now().toString()
                        : entrada.getDataReferencia()
        );
        estado.setMetaAguaMl(meta);
        estado.setAguaConsumidaMl(agua);
        estado.setHistoricoAgua(entrada.getHistoricoAgua() != null ? entrada.getHistoricoAgua() : List.of());

        String filtro = List.of("todos", "pendentes", "concluidos").contains(entrada.getFiltroAtual())
                ? entrada.getFiltroAtual()
                : "todos";
        estado.setFiltroAtual(filtro);

        String catFiltro = ("todas".equals(entrada.getCategoriaFiltro()) || CATEGORIAS.contains(entrada.getCategoriaFiltro()))
                ? entrada.getCategoriaFiltro()
                : "todas";
        estado.setCategoriaFiltro(catFiltro);

        if (entrada.getHabitos() != null) {
            List<Habito> limpos = entrada.getHabitos().stream()
                    .filter(h -> h != null && h.getTitulo() != null && !h.getTitulo().isBlank())
                    .map(h -> new Habito(
                            (h.getId() == null || h.getId().isBlank()) ? UUID.randomUUID().toString() : h.getId(),
                            h.getTitulo().trim().substring(0, Math.min(80, h.getTitulo().trim().length())),
                            CATEGORIAS.contains(h.getCategoria()) ? h.getCategoria() : "Rotina",
                            h.isConcluido()
                    ))
                    .toList();
            estado.setHabitos(limpos);
        }

        return estado;
    }

    public synchronized PainelEstado novoDia() {
        estado.setDataReferencia(LocalDate.now().toString());
        estado.setAguaConsumidaMl(0);
        estado.getHistoricoAgua().clear();
        estado.getHabitos().forEach(h -> h.setConcluido(false));
        return estado;
    }
}
