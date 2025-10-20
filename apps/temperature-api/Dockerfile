FROM node:20-alpine

WORKDIR /temperature-api

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 8081

CMD ["node", "dist/index.js"]
