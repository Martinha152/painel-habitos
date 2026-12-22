package br.com.atividade1.painel_habitos.model;

public class Habito {
    private String id;
    private String titulo;
    private String categoria;
    private boolean concluido;

    public Habito() {
    }

    public Habito(String id, String titulo, String categoria, boolean concluido) {
        this.id = id;
        this.titulo = titulo;
        this.categoria = categoria;
        this.concluido = concluido;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public boolean isConcluido() {
        return concluido;
    }

    public void setConcluido(boolean concluido) {
        this.concluido = concluido;
    }
}