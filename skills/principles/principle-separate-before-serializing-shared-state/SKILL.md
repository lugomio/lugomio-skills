---
name: principle-separate-before-serializing-shared-state
description: "Aplique quando atores concorrentes puderem escrever no mesmo arquivo, branch, chave ou objeto de estado. Elimine o compartilhamento primeiro; serialize de forma estrutural só quando um único alvo de escrita compartilhado for um invariante real."
disable-model-invocation: true
---

# Separate Before Serializing Shared State

Quando atores concorrentes puderem escrever no mesmo arquivo, branch, chave ou objeto, pergunte primeiro se eles precisam de um objeto compartilhado ou se estão publicando fatos independentes. Por padrão, dê a cada ator o próprio arquivo, chave, branch ou diretório de estado, e junte só onde o estado é lido. Dois workers escrevendo cada um o seu campo em um mesmo `state.json` ainda é mutação compartilhada.

Só quando um único alvo de escrita compartilhado for um invariante real, serialize o acesso de forma estrutural (um lockfile, um único escritor, fases sequenciais, compare-and-swap). Instruções não são controle de concorrência, e "precisamos de uma trava" é um mau cheiro a checar primeiro.
