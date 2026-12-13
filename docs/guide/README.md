# O guia do lugom

O lugom funciona melhor quando você para de microgerenciar o agente. Você descreve o que quer e como vai saber que está pronto. O `/lugom:dev` escolhe o playbook, roda as outras skills conforme os passos precisam delas e mostra as evidências. Este guia ensina esse hábito com prompts realistas.

Veja o que você vai aprender:

1. [Configure o lugom](./01-setup.md). Instale o plugin e escolha seus modelos.
2. [Encaminhe o trabalho pelo `/lugom:dev`](./02-dev.md). Dê um objetivo a ele e veja-o escolher um playbook.
3. [Entenda o código](./03-understand.md). Uma investigação somente leitura, depois `/lugom:how`, `/lugom:why`, `/lugom:teach` e `/lugom:recall` antes de editar qualquer coisa.
4. [Projete a mudança](./04-design.md). `/lugom:architect`, `/lugom:arena`, `/lugom:swarm`, `/lugom:interrogate`, protótipos e planos antes que o código trave um formato.
5. [Construa e limpe a mudança](./05-build-and-clean.md). Os playbooks de construção, `/lugom:tdd`, `/lugom:unslop` e `/lugom:no-comments`.
6. [Verifique e entregue](./06-verify-and-ship.md). Prove o comportamento no app real, verifique formalmente o que os testes raramente alcançam, examine números com `/lugom:benchmark-checklist`, depois abra um PR focado e leve-o até o merge.
7. [Rode trabalho enquanto você dorme](./07-overnight.md). Confiança antes dos loops, um contrato para a noite, um log de decisões que você pode auditar, e subagentes e tarefas agendadas que escalam além de um agente.
8. [Conduza com nomes de princípios](./08-principles.md). Os 24 nomes que redirecionam um agente no meio da tarefa.
9. [Deixe com a sua cara](./09-make-it-yours.md). Seu próprio modo, `/lugom:correct` para erros repetidos e como testar uma mudança em uma skill.
10. [Receitas e armadilhas](./10-recipes-and-pitfalls.md). Prompts para copiar e erros para evitar.

Leia as páginas em ordem na primeira vez. Depois disso, cada página se sustenta sozinha.

Quando você travar, ou não souber qual skill serve, digite [`/lugom:dev-help`](../../skills/dev/dev-help/SKILL.md) com a sua pergunta:

```text
/lugom:dev-help qual skill eu uso para revisar este branch?
```

Ela responde, entrega um prompt para você enviar e aponta a skill ou a página do guia de onde a resposta veio. Ela não começa o trabalho, porque uma execução do lugom gasta tokens de verdade, então você envia o prompt quando estiver pronto. Ela só roda quando você a digita.

## Se você só for lembrar de uma coisa

Dê ao agente um objetivo e um jeito de conferi-lo, com as suas palavras:

```text
/lugom:dev o export grava linhas duplicadas quando uma nova tentativa chega no meio da execução. reproduza primeiro, depois corrija e verifique.
```

Você não precisa nomear um playbook nem listar skills. "reproduza primeiro" e um resultado conferível são todo o sinal de roteamento de que o `/lugom:dev` precisa. Ele casa com o playbook Bug fix, copia os passos para uma lista de tarefas e chama as skills certas conforme cada passo dispara.

Próximo: [Configure o lugom](./01-setup.md).
