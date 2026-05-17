package com.projeto.tarefas.repository;

import com.projeto.tarefas.model.Tarefa;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface TarefaRepository extends JpaRepository<Tarefa, Long> {

    List<Tarefa> findByTituloContainingIgnoreCase(String titulo);
}