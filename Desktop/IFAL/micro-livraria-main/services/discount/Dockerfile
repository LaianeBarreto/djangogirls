# services/discount/Dockerfile

# 1. Usa uma imagem base leve e estável do Node.js
FROM node:18-alpine

# 2. Define o diretório de trabalho. (Pode ser /usr/app ou /usr/src/app)
# Vamos manter o /usr/app como sugerido.
WORKDIR /usr/app

# 3. Copia o package.json do serviço e instala as dependências
COPY services/discount/package.json .
RUN npm install --omit=dev

# 4. Copia os arquivos de definição (.proto)
# CORREÇÃO: Copia a pasta 'proto' da raiz do projeto (o contexto)
# DIRETAMENTE PARA O CAMINHO ABSOLUTO /usr/proto
COPY proto /usr/proto

# 5. Copia o código principal
COPY services/discount/index.js .

# 6. Define a porta que o container irá expor (porta gRPC)
EXPOSE 3004

# 7. Comando para rodar o serviço
CMD [ "node", "index.js" ]