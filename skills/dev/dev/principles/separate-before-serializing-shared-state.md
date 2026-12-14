# Separate Before Serializing Shared State

**Quando usar:** quando atores concorrentes puderem escrever no mesmo arquivo, branch, chave ou objeto de estado. Primeiro elimine o compartilhamento. Serialize de forma estrutural só quando um único alvo de escrita compartilhado for um invariante real.

Quando atores concorrentes puderem escrever no mesmo arquivo, branch, chave ou objeto, pergunte primeiro: eles precisam mesmo de um objeto compartilhado, ou cada um está publicando fatos independentes? Por padrão, dê a cada ator o próprio arquivo, chave, branch ou diretório de estado. Junte os dados só no ponto em que o estado é lido. Dois workers escrevendo cada um o seu campo em um mesmo `state.json` ainda é mutação compartilhada.

Serialize o acesso só quando um único alvo de escrita compartilhado for um invariante real. Nesse caso, serialize de forma estrutural (um lockfile, um único escritor, fases sequenciais, compare-and-swap). Instruções não são controle de concorrência. E "precisamos de uma trava" é um mau cheiro que você deve checar primeiro.
