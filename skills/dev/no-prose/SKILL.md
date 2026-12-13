---
name: no-prose
description: "Audite a prosa não estruturada voltada a agentes, troque as regras que podem ser impostas por código, tipos, lints e testes, e pode o texto restante por ablação cega. Use com /no-prose."
disable-model-invocation: true
---

# No prose

Audite o texto não estruturado voltado a agentes dentro do escopo, troque as regras que podem ser impostas por código executável, tipos, lints ou testes, e mantenha só a prosa que prova o próprio valor sob ablação cega.

O escopo é, por padrão, a raiz do repositório, ou os diretórios e arquivos que quem chamou nomear.

## 1. Inventarie e classifique

Liste todo arquivo não estruturado voltado a agentes dentro do escopo, incluindo `AGENTS.md`, `CLAUDE.md`, `.claude/rules/**`, `.claude/skills/**` e documentos de arquitetura ou de especificação. Para auditorias de vários arquivos, registre o tamanho em bytes de cada arquivo e o total de bytes antes e depois das edições. Classifique cada afirmação individual, não só arquivos inteiros, em: repete código ou tipos, pode ser imposta mecanicamente, ou decisão de julgamento irredutível.

## 2. Imponha primeiro e apague a prosa morta

Aplique a skill **principle-encode-lessons-in-structure** antes de fazer ablação de qualquer prosa.

1. Apague as afirmações que repetem código, tipos, scripts de pacote ou regras que um linter ou uma checagem de compilador existente já impõe.
2. Converta as demais afirmações do escopo que podem ser impostas mecanicamente em tipos, APIs tipadas, lints cujas mensagens de erro nomeiam o substituto, ou testes. Verifique que cada checagem nova falha em uma violação real, depois apague por completo a prosa substituída. Nunca deixe prosa duplicada ao lado da checagem.
3. Nunca apague uma regra operacional, de tempo de execução ou de segurança com base em um esboço especulativo de código que você não inspecionou nem editou. Mantenha as salvaguardas operacionais, de risco e de política até que exista código real que as imponha e que passe na verificação.
4. Encolha os arquivos de raiz sempre carregados, como `AGENTS.md` e `CLAUDE.md`, até os sobreviventes concisos que as checagens não conseguem pegar. Mantenha as decisões de julgamento específicas de tarefa em skills sob demanda ou em regras com escopo de caminho, em vez de movê-las para arquivos de raiz sempre carregados.

Se nenhuma prosa sobreviver ao Passo 2, ou se você estiver revisando um único arquivo curto cujos únicos sobreviventes são salvaguardas operacionais ou de política concisas e não codificáveis, pare aqui e responda de forma concisa, sem adicionar uma seção de ablação nem cerimônia de contagem de bytes. Quando quem chamou pediu só uma auditoria e você podou arquivos em vários documentos, feche com um ponteiro breve de próximo passo para o Passo 3, para a prosa sobrevivente, em vez de encher a resposta com um plano não executado.

## 3. Rode um eval de ablação cega sobre a prosa sobrevivente

Siga o [playbook Eval](../dev/playbooks/eval.md) da skill **dev** para a higiene de cegamento e de avaliação sempre que restar prosa sobrevivente a justificar.

1. Escolha 1 ou 2 tarefas reais e representativas do repositório, cada uma com uma rubrica objetiva e testes automatizados de estresse ou de sonda.
2. Pré-registre a regra de poda antes de rodar qualquer braço. Por exemplo, descarte o conjunto de texto maior, a menos que a mediana dele supere a do conjunto menor em pelo menos 2 pontos, sem regressões de sonda.
3. Rode 3 réplicas novas e isoladas por condição, em commits limpos que diferem só no texto em teste:
   - A Condição A tem as instruções e as skills atuais completas.
   - A Condição B tem só instruções de domínio.
   - A Condição C tem só instruções mínimas de raiz, com zero skills e zero documentos extras.
4. Audite a transcrição bruta de cada execução atrás de aberturas reais de arquivo e de vazamentos. Distinga os arquivos que o agente de fato abriu dos que só estavam no prompt de sistema, e sinalize toda leitura, entre condições, de histórico do git, de branches irmãs ou de outras execuções.
5. Avalie só diffs cegos e artefatos construídos. Remova nomes de branch, SHAs de commit e notas de agente antes de avaliar. Pontue com testes de sonda automatizados mais um modelo juiz separado, diferente do seu, contrabalançando a ordem nas comparações em pares.

## 4. Relate, pode pela regra e codifique as falhas

1. Relate o placar das Condições A, B e C, com medianas, variações entre réplicas, taxas de aprovação das sondas e tamanhos em bytes antes e depois.
2. Liste todo documento e toda skill que nunca foram abertos, todo vazamento ou defeito de cegamento encontrado em transcrições ou artefatos, e todo caso em que texto a mais ajudou ou atrapalhou.
3. Apague todo documento, regra ou skill que falhar na regra de poda pré-registrada. Nunca racionalize a manutenção de uma prosa que não atingiu o critério.
4. Converta todo modo de falha recorrente visto entre as réplicas em um teste, tipo ou lint, em vez de adicionar prosa nova.
