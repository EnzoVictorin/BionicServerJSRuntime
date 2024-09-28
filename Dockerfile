#syntax=docker/dockerfile:1

FROM node:16.13.2
ENV NODE_ENV=production

WORKDIR /usr/app

COPY ["package.json", "package-lock.json*", "./"]
RUN git config --global url."https://EnzoVictorin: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@github.com/".insteadOf ssh://git@github.com/
RUN mkdir node_modules
RUN npm ci --production
COPY . .

CMD [ "node", "index.js" ]
