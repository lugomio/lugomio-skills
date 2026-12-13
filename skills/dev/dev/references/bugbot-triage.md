# Triagem do Bugbot

Use esta referência quando o playbook Babysit (`../playbooks/babysit.md`) tratar comentários do Bugbot ou de automações de revisão. O objetivo não é ignorar o Bugbot por padrão. O objetivo é parar de tratar todo comentário como uma mudança de código obrigatória.

## Rubrica de decisão

Classifique cada thread do Bugbot antes de agir:

- `fix`: o comentário identifica um problema plausível de correção, segurança, privacidade, perda de dados, autenticação, cobrança, migração, idempotência, corrida ou comportamento entregue. Corrija-o no PR dono mais baixo, depois responda com o SHA do commit e resolva a thread.
- `dismiss`: o comentário casa com um padrão ruidoso documentado e de baixo risco, e o código ou o contexto atual prova que a preocupação não precisa de mudança de código. Responda com uma razão curta e resolva a thread.
- `ask`: o comentário é novo, de alta severidade, ligado a segurança, privacidade ou dados, ou ambíguo. Pergunte ao usuário em vez de adivinhar.

Na dúvida, pergunte. Pular um comentário ruidoso de qualidade de código sai barato; pular um bug real de dados ou de segurança, não.

## Formato de padrão aprendido

Adicione padrões futuros neste formato:

```markdown
### <nome curto do padrão>

- Confiança: candidate | recurring | strong
- Dispense quando: <condições que precisam ser verdadeiras>
- Não dispense quando: <limites de risco>
- Sinal de exemplo: <frases ou contexto de código que identificam o padrão>
- Fonte: <URL do PR ou comentário, ou nota histórica curta>
```

Use `candidate` para um ou dois exemplos. Use `recurring` depois de vários descartes reais. Use `strong` só quando o padrão for estreito, verificado repetidas vezes e de baixo risco.

## Candidatos recorrentes a descarte

### Mudanças visuais intencionais de UI ou de design system

- Confiança: candidate
- Dispense quando: a descrição do PR, as capturas de tela, a revisão de design ou o código próximo tornam a mudança visual explícita, e o comentário do Bugbot só repete que um padrão visual compartilhado mudou.
- Não dispense quando: o comentário aponta para acessibilidade, visibilidade de foco, navegação por teclado, contraste de cores ou um contrato de API de componente que o PR não mudou de propósito.
- Sinal de exemplo: comentários sobre contornos de foco, tamanhos de botão, espaçamento ou padrões visuais de componentes compartilhados, em que o dono responde "intentional" ou "intended".

### Uso mais acima na pilha, ou local à pilha, que o Bugbot não enxerga

- Confiança: candidate
- Dispense quando: o Bugbot marca um export, componente, helper ou arquivo como não usado, e a lista e os diffs de PRs da forja ativa, os diffs de cima da pilha ou o contexto do PR mostram que ele é usado por um PR posterior da pilha.
- Não dispense quando: o PR atual não faz parte de uma pilha, o símbolo é API pública ou o suposto uso mais acima não pode ser verificado.
- Sinal de exemplo: "Exported component is never used" com uma resposta humana como "used upstack".

### Duplicação temporária durante implementação em paralelo

- Confiança: candidate
- Dispense quando: o PR duplica de propósito uma pequena quantidade de código para manter um caminho novo em paralelo a um caminho antigo que está sendo apagado, substituído ou posto à prova.
- Não dispense quando: o código duplicado muda segurança, cobrança, acesso a dados ou comportamento de API, ou quando uma abstração compartilhada e duradoura claramente reduziria o risco.
- Sinal de exemplo: "Significant duplication" ou "duplicated validation logic", em que o dono explica que o caminho antigo será apagado ou que a lógica duplicada é local de propósito.

### Um invariante existente de framework ou de componente cobre o aviso

- Confiança: candidate
- Dispense quando: a preocupação já é garantida por um componente compartilhado, um contrato de framework, um invariante de tipo ou uma única fonte de verdade visível no diff atual ou no código próximo.
- Não dispense quando: o invariante é presumido mas não imposto, depende de tempo ou cruza limites assíncronos ou de estado em que os valores podem divergir.
- Sinal de exemplo: comentários sobre falta de max-height em um popover interno quando o popover compartilhado impõe os limites da viewport, ou sobre valores anuláveis em que o valor local checado e o valor passado têm a mesma origem.

### Acompanhamento declarado pelo dono ou limpeza adiada

- Confiança: candidate
- Dispense quando: o dono do PR diz explicitamente que o problema é um acompanhamento conhecido, o PR atual não piora o comportamento e o comentário não trata de uma área de alto risco.
- Não dispense quando: o agente está agindo sem a palavra do dono, o problema é comportamento de produto de severidade média ou alta, ou adiar faria o merge de uma regressão nova.
- Sinal de exemplo: "I'll worry about that later" ou "we'll delete this eventually".

### Comentários retirados pelo próprio bot ou de regra com falso positivo explícito

- Confiança: recurring
- Dispense quando: o corpo do comentário ou uma resposta posterior do Bugbot diz explicitamente que o achado foi retirado, está em conformidade ou é um falso positivo, e o agente consegue verificar localmente a regra em questão.
- Não dispense quando: a única evidência é um humano dizendo "false positive" em um problema de alto risco, sem explicação.
- Sinal de exemplo: um comentário de regra de nome de arquivo cujo corpo diz que o arquivo já está em conformidade.

## Pergunte por padrão

Não descarte automaticamente estas categorias, mesmo que um PR anterior tenha descartado algo parecido:

- Achados de segurança, privacidade, autenticação, cobrança, retenção de dados, dados de treinamento e limites de permissão.
- Achados de alta severidade.
- Achados de migração, esquema, idempotência, concorrência e comportamento entre sistemas.
- Comentários em que a correção sugerida é pequena e claramente reduz o risco sem mudar a intenção do produto.

Dados históricos mostraram que humanos às vezes descartam comentários de segurança e de fluxo de dados. Trate esses casos como decisões de julgamento do dono, não como regras de descarte para o time todo.

## Aprendizados candidatos de babysits recentes

Acrescente aqui novos aprendizados candidatos, durante ou depois de um babysit, quando parecerem úteis ao time mas ainda não maduros. Prefira promover os candidatos recorrentes para a seção acima quando vários PRs confirmarem o padrão.

### Reimplementações manuais de comportamento nativo do navegador

- Confiança: candidate
- Dispense quando: praticamente nunca. Quando um diff troca um comportamento nativo do navegador por um equivalente manual (sticky nativo → clones posicionados por JS, alvo de rolagem nativo → eventos de wheel e touch repassados, oclusão por ordem de pintura → máscaras ou clip-path), os achados de bug de lógica do Bugbot contra esse código têm sido legítimos de forma consistente.
- Não dispense quando: o achado trata de lacunas no repasse de eventos (deltaMode do wheel, arrastes de toque, encadeamento de rolagem nas bordas, tolerância de toque), de divergência de hit-testing em máscaras ou clips, ou de corridas de tempo entre observer e estado do React nesse tipo de código. Por padrão, corrija.
- Sinal de exemplo: "masks do not affect hit-testing", "overlay blocks wheel scroll", "ignores deltaMode", "runs in the IntersectionObserver callback before React applies state".
- Fonte: um PR de oclusão de sticky: seis passadas do Bugbot, cerca de dezoito achados, todos corrigidos em vez de descartados.

### Alegações de deriva em teste de contrato são baratas de verificar: rode o teste primeiro

- Confiança: candidate
- Dispense quando: nunca dispense a verificação em si; ela custa um comando. Quando um PR
  traz um teste de contrato que fixa prosa de protocolo ou de documentação (regexes sobre
  um SKILL.md, snapshot da redação de um documento), e o Bugbot alega que "o teste não
  bate mais com o documento" (ou o contrário), rode esse teste na ponta do PR antes de
  classificar. Uma execução vermelha confirma a alegação empiricamente; uma execução verde
  é uma refutação concreta para a resposta de descarte.
- Não dispense quando: n/a; isto é um atalho de verificação, não um padrão de
  descarte. Note que as heurísticas de tender ao descarte em passadas repetidas errariam
  aqui: testes que fixam prosa derivam justamente PORQUE as rodadas anteriores de correção
  editam a prosa.
- Sinal de exemplo: "Contract test omits the pre-fix wait" em um PR cujos commits
  anteriores de correção reescreveram a passagem fixada; a execução do teste na ponta
  falhou exatamente na asserção citada.
- Fonte: um PR de fixação de prosa com oito passadas do Bugbot; a alegação era real na
  passada 7, embora todas as anteriores tivessem sido corrigidas e resolvidas.

### Achado obsoleto de revisão de segurança, já corrigido depois no mesmo PR

- Confiança: candidate
- Dispense quando: uma revisão de segurança feita por agente (ou similar) alega a falta de uma chamada de autorização ou de validação, e a ponta atual do PR claramente inclui exatamente essa barreira (com testes), normalmente adicionada em um commit posterior de endurecimento, depois que a revisão rodou.
- Não dispense quando: o helper citado não faz nada para o principal em discussão, a checagem roda depois do efeito colateral que ela protege, ou falta cobertura para o principal alegado.
- Sinal de exemplo: um achado HIGH de "missing authorization check" enquanto exatamente essa guarda já é chamada antes do efeito colateral na ponta.
- Fonte: um PR de endpoint de webhook cujo commit de endurecimento é posterior à execução da revisão.

### Alargar uma condição de erro deliberadamente estreita mascararia o erro real

- Confiança: candidate
- Dispense quando: o achado pede para alargar uma condição de erro estreita (um
  `errno` específico, um código de erro ou uma classe de status) para um pega-tudo, e essa
  estreiteza codifica uma distinção real. A forma canônica é uma alternativa de dependência
  condicionada a `ENOENT`: "o binário não está instalado" é uma situação diferente de
  "o comando rodou e falhou". Tentar de novo a cada saída diferente de zero rodaria de novo
  uma falha legítima (não encontrado, autenticação expirada, rede) contra a alternativa
  e depois relataria o erro da alternativa, escondendo o verdadeiro.
- Não dispense quando: a condição estreita deixa passar um caso da MESMA categoria
  (outro errno de "binário inutilizável", como `EACCES`, outra falha no nível do
  transporte), o caminho não tratado perde dados ou deixa estado parcial, ou a nova
  tentativa é idempotente E o erro original ainda é exposto.
- Sinal de exemplo: "only retries when X fails with ENOENT … never tries the
  fallback even when a working Y exists", apontando para um código cuja alternativa
  existe para uma dependência ausente, e não para uma operação que falhou.
- Fonte: um PR de renomeação de CLI cuja alternativa existia para um binário ausente,
  e não para um comando que falhou.
