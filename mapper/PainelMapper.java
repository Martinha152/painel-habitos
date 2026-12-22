package br.com.atividade1.painel_habitos.mapper;

import br.com.atividade1.painel_habitos.dto.HabitoDTO;
import br.com.atividade1.painel_habitos.dto.PainelEstadoRequestDTO;
import br.com.atividade1.painel_habitos.dto.PainelEstadoResponseDTO;
import br.com.atividade1.painel_habitos.model.Habito;
import br.com.atividade1.painel_habitos.model.PainelEstado;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class PainelMapper {

    public Habito toHabitoEntity(HabitoDTO dto) {
        if (dto == null) {
            return null;
        }
        return new Habito(
                dto.id(),
                dto.titulo(),
                dto.categoria(),
                dto.concluido()
        );
    }

    public HabitoDTO toHabitoDTO(Habito habito) {
        return new HabitoDTO(
                habito.getId(),
                habito.getTitulo(),
                habito.getCategoria(),
                habito.isConcluido()
        );
    }

    public PainelEstado toEntity(PainelEstadoRequestDTO dto) {
        if (dto == null) {
            return null;
        }

        PainelEstado estado = new PainelEstado();
        estado.setDataReferencia(dto.dataReferencia());
        estado.setMetaAguaMl(dto.metaAguaMl());
        estado.setAguaConsumidaMl(dto.aguaConsumidaMl());
        estado.setHistoricoAgua(dto.historicoAgua());
        estado.setFiltroAtual(dto.filtroAtual());
        estado.setCategoriaFiltro(dto.categoriaFiltro());

        if (dto.habitos() != null) {
            List<Habito> habitos = dto.habitos().stream()
                    .map(this::toHabitoEntity)
                    .toList();
            estado.setHabitos(habitos);
        }

        return estado;
    }

    public PainelEstadoResponseDTO toResponseDTO(PainelEstado estado) {
        List<HabitoDTO> habitosDto = estado.getHabitos() == null
                ? List.of()
                : estado.getHabitos().stream()
                        .map(this::toHabitoDTO)
                        .toList();

        return new PainelEstadoResponseDTO(
                estado.getDataReferencia(),
                estado.getMetaAguaMl(),
                estado.getAguaConsumidaMl(),
                estado.getHistoricoAgua(),
                estado.getFiltroAtual(),
                estado.getCategoriaFiltro(),
                habitosDto
        );
    }
}
