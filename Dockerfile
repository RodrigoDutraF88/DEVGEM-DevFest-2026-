# Imagem leve com Python, usada só para servir arquivos estáticos
FROM python:3.12-slim

# Pasta de trabalho dentro do contêiner
WORKDIR /app

# Copia index.html (e o resto da pasta) para dentro da imagem
COPY . .

# O Cloud Run informa a porta pela variável PORT (padrão 8080)
ENV PORT=8080

# Sobe um servidor HTTP simples na porta que o Cloud Run pedir
CMD ["sh", "-c", "python -m http.server ${PORT}"]
