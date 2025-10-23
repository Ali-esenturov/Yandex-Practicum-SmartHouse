FROM node:20-alpine

WORKDIR /sensors-service

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 4001

CMD ["node", "dist/index.js"]
