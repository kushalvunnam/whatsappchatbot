import { MongoClient } from "mongodb";
import fs from "fs";
import path from "path";

const MONGODB_URI = process.env.MONGODB_URI || "";
const MONGODB_DB = process.env.MONGODB_DB || "tryme_ai";

let cachedClient: MongoClient | null = null;
let cachedDb: any = null;

// Local fallback database file
const FALLBACK_FILE_PATH = path.join(process.cwd(), "db_fallback.json");

// Helper to read local database fallback
function readFallbackDb() {
  try {
    if (!fs.existsSync(FALLBACK_FILE_PATH)) {
      fs.writeFileSync(FALLBACK_FILE_PATH, JSON.stringify({ leads: [], orders: [] }, null, 2));
    }
    const data = fs.readFileSync(FALLBACK_FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Failed to read fallback db file, using in-memory mock.", err);
    return { leads: [], orders: [] };
  }
}

// Helper to write local database fallback
function writeFallbackDb(data: any) {
  try {
    fs.writeFileSync(FALLBACK_FILE_PATH, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Failed to write to fallback db file", err);
  }
}

export async function connectToDatabase() {
  // If MongoDB URI is not provided, return a mock database client
  if (!MONGODB_URI) {
    return {
      client: null,
      db: {
        collection: (name: string) => {
          return {
            insertOne: async (doc: any) => {
              const dbData = readFallbackDb();
              if (!dbData[name]) dbData[name] = [];
              const newDoc = { ...doc, _id: new Date().getTime().toString(), createdAt: new Date() };
              dbData[name].push(newDoc);
              writeFallbackDb(dbData);
              return { acknowledged: true, insertedId: newDoc._id };
            },
            find: (query?: any) => {
              const dbData = readFallbackDb();
              const items = dbData[name] || [];
              return {
                toArray: async () => {
                  return items.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                }
              };
            }
          };
        }
      }
    };
  }

  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  try {
    const client = new MongoClient(MONGODB_URI, {
      connectTimeoutMS: 5000,
    });
    await client.connect();
    const db = client.db(MONGODB_DB);
    cachedClient = client;
    cachedDb = db;
    console.log("Connected to MongoDB successfully.");
    return { client, db };
  } catch (error) {
    console.error("Failed to connect to MongoDB, using local fallback DB.", error);
    return {
      client: null,
      db: {
        collection: (name: string) => {
          return {
            insertOne: async (doc: any) => {
              const dbData = readFallbackDb();
              if (!dbData[name]) dbData[name] = [];
              const newDoc = { ...doc, _id: new Date().getTime().toString(), createdAt: new Date() };
              dbData[name].push(newDoc);
              writeFallbackDb(dbData);
              return { acknowledged: true, insertedId: newDoc._id };
            },
            find: (query?: any) => {
              const dbData = readFallbackDb();
              const items = dbData[name] || [];
              return {
                toArray: async () => {
                  return items.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                }
              };
            }
          };
        }
      }
    };
  }
}
