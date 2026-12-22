# Painel de controle de hábitos e hidratação diária.

**O painel de controle de hábitos e hidratação diária** tem foco em metas pessoais, como consumo de água e rotina de atividades. Ele é ideal porque exige poucas tabelas ou estruturas de dados, permitindo uma interface limpa e entrega feedback visual imediato para quem usa.

## Identificação
- **Integrante:** Marta Souto de Santana Lima
- **Disciplina:** Projeto de Aplicações Web (Entrega #01 — `ex#01`)
- **Docente:** Professor Mestre Wágner de Oliveira Lima Palmeira de Araújo
- **Destino de envio:** `wagner.araujo@cesmac.edu.br`

## Explicação do MVP
Aplicação web para acompanhamento diário de hábitos e hidratação, com:
- Gestão de hábitos.  **Criação** - adicionar novos hábitos com nome e categoria; **Edição/Atualizar** - marcar/desmarcar o hábito como feito no dia ou atualizar seu título e categoria; **Ler/Visualizar** - listar os hábitos cadastrados e destacar visualmente os já concluídos conclusão; **Excluir** - remover hábitos que não fazem mais parte da rotina, com confirmação simples; **Filtrar** - Filtrar a lista por status (Todos, Pendentes, Concluídos) ou por categoria (saúde, estudo, rotina e lazer); **Exibir** um indicador percentual dinâmico que recalcula automaticamente conforme os hábitos são marcados e a meta de água avança.
- Registo de hidratação diária, meta e controlo de alterações. Definir ou alterar a meta diária de consumo de água (padrão inicial de 2.000 ml); Somar quantidades pré-definidas (+200 ml para copo, +500 ml para garrafa) com atualização imediata da barra de progresso; e	Botão para desfazer o último registro em caso de clique acidental.
- Persistência local no navegador via `localStorage` e exportação/importação de dados em JSON.**Salvar** automaticamente todas as alterações no navegador (localStorage) ou via API simples para que os dados não sumam ao recarregar a página. Botão Iniciar Novo Dia (ou reset automático pela data do sistema) que desmarca os hábitos e zera o contador de água mantendo a lista cadastrada.

## Arquitetura atual
- `src/main/java/br/com/atividade1/painel_habitos/PainelHabitosApplication.java`
- `controller/` (`PainelController.java`)
- `model/` (`Habito.java`, `PainelEstado.java`)
- `service/` (`PainelService.java`)
- `src/main/resources/static/` (`index.html`, `script.js`, `style.css`)
- `src/test/java/.../PainelHabitosApplicationTests.java`

## Estado do ambiente e compilação offline
- Compilação local validada em modo offline com `mvn -o test-compile` (**`BUILD SUCCESS`**).
- **Restrição de rede conhecida:** o proxy local (`407`) bloqueia transferências automáticas do Maven, impedindo a resolução completa de artefactos em falta para o `spring-boot-maven-plugin:4.2.0` em modo offline.

## Pendências e evolução (`ex#02`)
- Camada `repository` para persistência em base de dados.
- Camada `dto` e `mapper` para separar contratos HTTP do domínio.
- Validações de entrada e tratamento consistente de erros na API REST.
- Documentação interativa com Swagger/OpenAPI assim que o cache/repositório Maven estiver disponível.
