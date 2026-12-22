package br.com.atividade1.painel_habitos.repository;

import br.com.atividade1.painel_habitos.model.Habito;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HabitoRepository extends JpaRepository<Habito, String> {
}

