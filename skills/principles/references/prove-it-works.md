# Prove It Works

**Quando usar:** depois de concluir uma tarefa, antes de dizer que está pronto. Verifique no artefato real (rode a funcionalidade, leia o valor de fato, inspecione o diff). Não vale verificar em um substituto, em um autorrelato ou em 'compila'.

Verifique toda saída checando a coisa real diretamente: rode a funcionalidade, leia o valor de fato, inspecione o diff. Substitutos não contam: data de modificação de arquivo, autorrelatos, saída em cache, "compila". Quando uma checagem falhar, desconfie primeiro do seu jeito de observar, e só depois do sistema.

Sempre que puder, coloque a checagem em um script. Um script determinístico que refaz a comparação é melhor que uma olhada única. Deixe a saída do script onde o humano possa ver. Faça commit do script só quando o rastro precisar ser auditável depois.

Provar não é rodar tudo. No meio do trabalho, a prova são os testes leves mais o comportamento que mudou rodando de verdade. Os testes pesados rodam uma vez, quando a tarefa termina, como manda a skill `lugom:checks`.
