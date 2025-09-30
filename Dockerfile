FROM node:18-alpine

WORKDIR /app

COPY app-node.js .

CMD ["node", "app-node.js"]

