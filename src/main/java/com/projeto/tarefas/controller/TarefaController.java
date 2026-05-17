package com.projeto.tarefas.controller;

import com.projeto.tarefas.exception.RecursoNaoEncontradoException;
import com.projeto.tarefas.model.Tarefa;
import com.projeto.tarefas.repository.TarefaRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tarefas")
public class TarefaController {

    private final TarefaRepository repository;

    public TarefaController(TarefaRepository repository) {
        this.repository = repository;
    }

    // CREATE
    @PostMapping
    public Tarefa criar(@RequestBody Tarefa tarefa) {
        return repository.save(tarefa);
    }

    // READ
    @GetMapping
    public List<Tarefa> listar() {
        return repository.findAll();
        
    }
    @GetMapping("/buscar")
    public List<Tarefa> buscarPorTitulo(@RequestParam String titulo) {
    return repository.findByTituloContainingIgnoreCase(titulo);
    }

    // UPDATE
    @GetMapping("/{id}")
    public Tarefa buscarPorId(@PathVariable Long id) {
    return repository.findById(id)
        .orElseThrow(() -> new RecursoNaoEncontradoException("Tarefa não encontrada"));
    }
    @PutMapping("/{id}")
    public Tarefa atualizar(@PathVariable Long id, @RequestBody Tarefa novaTarefa) {
    Tarefa tarefa = repository.findById(id)
        .orElseThrow(() -> new RecursoNaoEncontradoException("Tarefa não encontrada"));

    tarefa.setTitulo(novaTarefa.getTitulo());
    tarefa.setDescricao(novaTarefa.getDescricao());
    tarefa.setPrioridade(novaTarefa.getPrioridade());
    tarefa.setStatus(novaTarefa.getStatus());

    return repository.save(tarefa);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        repository.deleteById(id);
    }

 
}