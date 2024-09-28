#syntax=docker/dockerfile:1

FROM node:16.13.2
ENV NODE_ENV=production

WORKDIR /usr/app

COPY ["package.json", "package-lock.json*", "./"]
RUN mkdir node_modules
RUN npm ci --production
COPY . .

CMD [ "node", "index.js" ]
