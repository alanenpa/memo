FROM node:24-alpine

WORKDIR /usr/src/app

COPY package.json package-lock.json ./

RUN npm ci --omit=dev

COPY . .

RUN npx prisma generate

ENV NODE_ENV=production

USER node

CMD ["node", "server.js"]