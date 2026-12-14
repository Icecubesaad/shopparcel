FROM node:22-alpine
WORKDIR /repo
COPY package.json ./
COPY packages/shared/package.json packages/shared/package.json
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY packages/shared packages/shared
COPY apps/api apps/api
RUN npm install --omit=dev --workspace=@shopparcel/shared --workspace=@shopparcel/api
WORKDIR /repo/apps/api
ENV NODE_ENV=production PORT=4100
EXPOSE 4100
CMD ["npm","start"]
