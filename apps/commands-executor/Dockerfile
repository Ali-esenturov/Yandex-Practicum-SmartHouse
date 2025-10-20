FROM node:20-alpine

WORKDIR /commands-executor

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 4003

CMD ["node", "dist/index.js"]
