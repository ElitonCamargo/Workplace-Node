import Redis from "ioredis";
import dotenv from 'dotenv';

dotenv.config();

const env = process.env;


const redis = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT
});

redis.on("connect", () => {
  console.log("✅ Conectado ao Redis com sucesso!");
});

redis.on("error", (err) => {
  console.error("❌ Erro ao conectar ao Redis:", err);
});

export default redis;
