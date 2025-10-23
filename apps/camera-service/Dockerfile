FROM node:20-alpine

WORKDIR /camera-service

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 4004

CMD ["node", "dist/server.js"]
