### Autopilot-stack

Rode o playbook Autopilot-full, mas não faça merge.

1. **No lugar do passo 5, pare em verificado.** Pare quando cada PR estiver verificado e verde no head atual, depois entregue os PRs ao operador. Depois da entrega, ninguém faz push sem o sinal verde do operador. Todo prompt de batida do ciclo nomeia este arquivo, para que cada batida veja a regra de não fazer merge.
2. **Empilhe um PR só quando ele se apoia em outro PR.** Esta é a única exceção ao passo 3. Baseie o PR na branch do outro PR, no lugar do trunk, conforme `playbooks/opening-a-pr.md`. No lugar do rebase sobre o trunk do passo 2, cada PR faz rebase sobre a branch do PR pai, e a raiz da pilha faz rebase sobre o trunk. Um head novo no PR de baixo reempilha os PRs acima dele, e um PR cujo `git patch-id` o reempilhamento deixa inalterado mantém o veredito.

**Resposta:** liste cada PR com o veredito dele, no lugar do que recebeu merge.
