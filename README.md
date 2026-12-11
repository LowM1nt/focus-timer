# Focus Timer

Timer de foco (Pomodoro) com lista de tarefas e estatísticas do dia — React + TypeScript + Vite. Sem conta, sem servidor: tudo fica no navegador, em `localStorage`.

## O que faz

- **Timer Pomodoro**: 25 min de foco, 5 min de pausa curta; a cada 4 sessões de foco, uma pausa longa de 15 min.
- **Tarefas**: crie tarefas, marque como concluída, remova e associe sessões de foco a uma tarefa (clica no nome da tarefa para deixá-la "em foco").
- **Estatísticas do dia**: sessões de foco e minutos acumulados hoje, zerando automaticamente no dia seguinte.

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm test         # testes (Vitest)
npm run build    # build de produção
```

Requer Node 20+.

## O que aprendi

- Separar a lógica pura (regras do Pomodoro, tarefas, estatísticas) da interface deixa o código testável sem renderizar nada: `src/lib/timer.ts`, `src/lib/tasks.ts` e `src/lib/stats.ts` são funções puras cobertas por testes.
- `useEffect` com `setInterval` precisa limpar o intervalo no retorno, senão o timer continua rodando depois de pausado.
- Persistir em `localStorage` com `try/catch`: em modo privado o acesso pode falhar, e o app não deve quebrar por isso.
- Acessibilidade básica não é opcional: `role="progressbar"`, `aria-live` no tempo restante e `aria-selected` nas abas de fase.

## Estrutura

```
src/
  main.tsx            # entrada
  App.tsx             # estado do timer, tarefas e estatísticas
  styles.css
  components/
    TimerDisplay.tsx  # abas de fase, tempo, barra de progresso, controles
    TaskList.tsx      # criar, concluir, remover e selecionar tarefas
  lib/
    timer.ts          # fases, durações, formatação, próxima fase
    tasks.ts          # operações puras sobre a lista de tarefas
    stats.ts          # estatísticas do dia + localStorage
tests/
  timer.test.ts
  tasks.test.ts
  stats.test.ts
```

## Licença

MIT.
