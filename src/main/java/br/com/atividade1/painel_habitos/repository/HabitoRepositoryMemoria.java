package br.com.atividade1.painel_habitos.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Repository;
import br.com.atividade1.painel_habitos.model.Habito;

@Repository
public class HabitoRepositoryMemoria implements HabitoRepository {

    private final Map<Long, Habito> armazenamento = new ConcurrentHashMap<>();
    private final AtomicLong sequenciaId = new AtomicLong(1);

    @Override
    public List<Habito> findAll() {
        return new ArrayList<>(armazenamento.values());
    }

    @Override
    public Optional<Habito> findById(Long id) {
        return Optional.ofNullable(armazenamento.get(id));
    }

    @Override
    public Habito save(Habito habito) {
        // Ajuste o getter/setter de ID conforme o seu model Habito
        armazenamento.put(sequenciaId.getAndIncrement(), habito);
        return habito;
    }

    @Override
    public void deleteById(Long id) {
        armazenamento.remove(id);
    }
}


