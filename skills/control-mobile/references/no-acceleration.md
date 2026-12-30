# Android virtual sem aceleração

Um contêiner ou uma máquina virtual quase nunca dá aceleração ao Android. Ele liga mesmo assim, com o processador emulado, e fica lento. Use esse Android para a prova, não para cada mudança.

## O que esperar

Medido com 4 processadores e 16 GB de memória:

| Passo | Tempo |
| - | - |
| Baixar o que falta | 45 s, em uma rede rápida |
| Ligar a imagem leve | 8 min na primeira vez, de 5 a 8 min nas seguintes |
| Ligar a imagem completa do Android 14 | cerca de 10 min |
| Instalar um pacote de 38 MB | de 1 a 2 min e meio |
| Abrir o aplicativo até a tela desenhar | de 45 s a 1 min e meio |
| Primeiro comando da ferramenta que usa o aparelho, que instala os ajudantes dela | de 1 min e meio a 3 min |
| Ler a tela | de 0,4 s, com o aparelho calmo, a 14 s |
| Tocar, digitar um e-mail ou fotografar | de 2 a 5 s |
| Abrir o teclado da imagem completa pela primeira vez | até 30 s |

## Usar

- Rode `scripts/android-virtual.sh` em segundo plano e faça outra parte do trabalho enquanto ele liga.
- Prefira um aparelho criado por esse script. Sem aceleração, o Android estoura os próprios prazos, fecha serviços do sistema e reinicia no meio do teste. Com `--patch-image`, o script multiplica esses prazos antes da primeira partida. O Android 11 e os mais antigos não aceitam o ajuste, e a imagem completa do 11 ficou caindo e voltando: use o 12 ou um mais novo.
- Fique com a imagem leve enquanto constrói. Ela é feita para teste automatizado: vem sem teclado, sem barra do sistema, sem as telas de configuração e sem a loja. Antes de fechar a fase, repita o caminho com `--full`: só ela mostra o que fica atrás da barra ou do teclado.
- Deixe o aparelho ligado até o fim da sessão. Sem aceleração, o retrato (`snapshot save`) grava e depois não carrega.
- Não rode build nem suíte de testes ao lado: falta processador para os dois.
- Foto escurecida é um aviso do sistema por cima. Mande esperar. A outra opção fecha o processo que não respondeu.
- Enquanto o aplicativo liga, o aparelho fica ocupado, e o comando que abre pode sair com erro de prazo mesmo tendo aberto. No script, deixe essa falha passar: quem decide se a tela abriu é a espera por um texto dela, com prazo de 90 s.
- Se outro comando passar do prazo, leia a tela antes de repetir: ele pode ter agido mesmo assim.
- Um servidor na mesma máquina responde, dentro do Android virtual, em `10.0.2.2`.
