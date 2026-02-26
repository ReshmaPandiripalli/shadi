import "dotenv/config";
import { defineConfig, env } from "@prisma/config";

export default defineConfig({
  // Direct string path as required by Prisma 7
  schema: "prisma/schema.prisma",
  datasource: {
    url: env("DATABASE_URL"),
  },
});