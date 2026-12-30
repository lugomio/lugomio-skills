# Fix Root Causes

**Quando usar:** ao depurar. Siga cada sintoma até o primeiro lugar em que o sistema errou e corrija lá. Uma guarda só é correção quando o estado que ela trata é legítimo.

Corrija a falha, não o lugar onde ela apareceu. A causa raiz é o primeiro lugar em que o sistema fez algo que não devia, ou deixou de tratar um estado que devia tratar.

- Reproduza primeiro. Pergunte "por quê" até a resposta ser uma decisão errada no código. Se travar, instrumente o código e leia o estado real.
- Pergunte se o estado que disparou o sintoma é legítimo. Se for legítimo, trate esse estado onde o código quebrou. Se esse estado nunca deveria existir, uma checagem ali só esconde o bug. Nesse caso, descubra o que produziu o estado. As formas mais comuns de esconder um bug são guardas, novas tentativas, erros engolidos, valores limitados à força e estado descartado.
- Corrija o padrão, não só o caso que você achou. Procure todos os lugares com a mesma falha.
- Se você precisou cavar fundo para achar o fato decisivo, proponha um sinal barato e sempre ligado que teria mostrado esse fato logo de cara.
