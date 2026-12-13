---
name: principle-prove-it-works
description: "Aplique depois de concluir uma tarefa, antes de declarar pronto. Verifique no artefato real (rode a funcionalidade, leia o valor de fato, inspecione o diff), não em um substituto, em um autorrelato ou em 'compila'."
disable-model-invocation: true
---

# Prove It Works

Verifique toda saída checando a coisa real diretamente: rode a funcionalidade, leia o valor de fato, inspecione o diff. Substitutos (data de modificação de arquivo, autorrelatos, saída em cache, "compila") não contam. Quando uma checagem falhar, desconfie do método de observação antes do sistema.

Coloque a checagem em script quando puder. Um script determinístico que refaz a comparação vence uma olhada única. Mantenha a saída dele onde o humano possa ver, e faça commit dele só quando o rastro precisar ser auditável depois.
