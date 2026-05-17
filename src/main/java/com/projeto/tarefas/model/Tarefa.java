package com.projeto.tarefas.model;

import jakarta.persistence.*;

@Entity
public class Tarefa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;
    private String descricao;
        @Enumerated(EnumType.STRING)
    private Prioridade prioridade;

    @Enumerated(EnumType.STRING)
    private Status status;

    public Tarefa() {
    }

    public enum Prioridade {
    ALTA,
    MEDIA,
    BAIXA
    }
    
    public enum Status {
    PENDENTE,
    ANDAMENTO,
    CONCLUIDA
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public Prioridade getPrioridade() {
    return prioridade;
    }

    public void setPrioridade(Prioridade prioridade) {
    this.prioridade = prioridade;
    }

    public Status getStatus() {
    return status;
    }

    public void setStatus(Status status) {
    this.status = status;
    }
    
}