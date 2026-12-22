package br.com.atividade1.painel_habitos.model;

import java.util.ArrayList;
import java.util.List;

public class PainelEstado {
    private String dataReferencia;
    private int metaAguaMl = 2000;
    private int aguaConsumidaMl = 0;
    private List<Integer> historicoAgua = new ArrayList<>();
    private String filtroAtual = "todos";
    private String categoriaFiltro = "todas";
    private List<Habito> habitos = new ArrayList<>();

    public String getDataReferencia() {
        return dataReferencia;
    }

    public void setDataReferencia(String dataReferencia) {
        this.dataReferencia = dataReferencia;
    }

    public int getMetaAguaMl() {
        return metaAguaMl;
    }

    public void setMetaAguaMl(int metaAguaMl) {
        this.metaAguaMl = metaAguaMl;
    }

    public int getAguaConsumidaMl() {
        return aguaConsumidaMl;
    }

    public void setAguaConsumidaMl(int aguaConsumidaMl) {
        this.aguaConsumidaMl = aguaConsumidaMl;
    }

    public List<Integer> getHistoricoAgua() {
        return historicoAgua;
    }

    public void setHistoricoAgua(List<Integer> historicoAgua) {
        this.historicoAgua = historicoAgua;
    }

    public String getFiltroAtual() {
        return filtroAtual;
    }

    public void setFiltroAtual(String filtroAtual) {
        this.filtroAtual = filtroAtual;
    }

    public String getCategoriaFiltro() {
        return categoriaFiltro;
    }

    public void setCategoriaFiltro(String categoriaFiltro) {
        this.categoriaFiltro = categoriaFiltro;
    }

    public List<Habito> getHabitos() {
        return habitos;
    }

    public void setHabitos(List<Habito> habitos) {
        this.habitos = habitos;
    }
}