# Sistema de Gerenciamento de Tarefas

Aplicação web desenvolvida com Java e Spring Boot para gerenciamento de tarefas.

O sistema permite cadastrar, editar, excluir e buscar tarefas, além de possuir dashboard com estatísticas e interface moderna responsiva.

---

# Objetivo do Projeto

O objetivo do projeto é desenvolver uma aplicação web completa utilizando Java com Spring Boot, aplicando conceitos de API REST, CRUD, banco de dados relacional, frontend web e integração entre backend e interface gráfica.

---

# Tecnologias Utilizadas

- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- HTML5
- CSS3
- JavaScript
- Maven

---

# Funcionalidades

✅ Cadastro de tarefas  
✅ Edição de tarefas  
✅ Exclusão de tarefas  
✅ Busca em tempo real  
✅ Filtros combinados  
✅ Dashboard com estatísticas  
✅ Dark Mode  
✅ Interface responsiva  

---

# Banco de Dados

O sistema utiliza MySQL com integração via Spring Data JPA.

## Criar banco de dados

```sql
CREATE DATABASE tarefas;
```

---

# Configuração do application.properties

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/tarefas
spring.datasource.username=seu_usuario
spring.datasource.password=sua_senha

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

# Como Executar o Projeto

## Pré-requisitos

- Java 17
- MySQL
- Maven

---

## Clonar repositório

```bash
git clone https://github.com/NandoVlr/GerenciadorTarefas.git
```

---

## Entrar na pasta

```bash
cd GerenciadorTarefas
```

---

## Executar aplicação

```bash
mvn spring-boot:run
```

---

# Acessar Sistema

```text
http://localhost:8080
```

---

# Endpoints da API

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /tarefas | Listar tarefas |
| GET | /tarefas/{id} | Buscar tarefa por ID |
| POST | /tarefas | Criar tarefa |
| PUT | /tarefas/{id} | Atualizar tarefa |
| DELETE | /tarefas/{id} | Excluir tarefa |

---

# Exemplo JSON

```json
{
  "titulo": "Estudar Spring Boot",
  "descricao": "Criar API REST",
  "prioridade": "ALTA",
  "status": "PENDENTE"
}
```

---

# Regras de Negócio

- Toda tarefa deve possuir título
- Prioridades disponíveis:
  - ALTA
  - MEDIA
  - BAIXA
- Status disponíveis:
  - PENDENTE
  - ANDAMENTO
  - CONCLUIDA

---

# Dashboard

O sistema possui dashboard com estatísticas em tempo real:

- Total de tarefas
- Tarefas pendentes
- Tarefas em andamento
- Tarefas concluídas

---

# Interface do Sistema

## Funcionalidades visuais

- Layout moderno
- Cards de tarefas
- Dark mode
- Responsividade
- Dashboard
- Busca dinâmica

---

# Autor

Cleverson Fernando de Lacerda Vilar