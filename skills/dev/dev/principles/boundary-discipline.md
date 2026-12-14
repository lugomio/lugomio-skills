# Boundary Discipline

**Quando usar:** ao montar validação, tratamento de erros ou adaptadores de framework. Coloque as guardas nas fronteiras do sistema (CLI, configuração, rede, APIs externas). Converta os dados externos em tipos de domínio nesse ponto. Dentro do sistema, confie nos tipos. Mantenha a lógica de negócio em funções puras.

Valide, estreite tipos e trate erros no ponto em que os dados cruzam uma fronteira do sistema (argumentos de CLI, arquivos de configuração, APIs externas, rede). Do lado de dentro, confie nos tipos: não valide de novo e não faça checagens de nulo redundantes. Converta os dados brutos em tipos de domínio na fronteira. Não deixe tipos de transporte e de framework aparecerem na superfície pública. A lógica de negócio fica em funções puras, que não dependem de framework. A casca que chama essas funções é fina.

Dado externo não tem tipo até ser convertido. JSON, payloads de RPC, argumentos de CLI, configuração, variáveis de ambiente e linhas de banco de dados passam por uma função de conversão na fronteira. Essa função devolve o modelo tipado.

Faça dois testes. Primeiro: este dado está cruzando uma fronteira agora? Se não está, a validação é redundante. Segundo: isto pode ser uma função pura que a casca só chama? Se pode, extraia.
