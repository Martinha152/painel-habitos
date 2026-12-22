package br.com.atividade1.painel_habitos.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;
import br.com.atividade1.painel_habitos.model.Habito;

@Repository
public interface HabitoRepository {
    List<Habito> findAll();
    Optional<Habito> findById(Long id);
    Habito save(Habito habito);
    void deleteById(Long id);
}


