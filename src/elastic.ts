import { Client } from "@elastic/elasticsearch";
import dotenv from 'dotenv'
dotenv.config()
export const es = new Client({
  node: "http://localhost:9200",
  auth: {
    apiKey: process.env.ELASTIC_API_KEY as string
  }
});