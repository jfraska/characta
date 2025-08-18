import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '..', '..', '.env'), override: true })

type NodeEnv = 'production' | 'development' | 'test';

interface Config {
  host : string,
  port: number;
  environment: NodeEnv;
  mongo: {
    database: string;
    username: string;
    password: string;
    host: string;
    port: number,
  };
  logging : {
    dir: string,
    server : {
      level: string,
      filename: string,
      errorFilename: string
    },
    express: {
      level: string,
      format: string, 
      filename: string 
    }
  }
}

const config: Config = {
    host: process.env.HOST  as string ?? 'localhost',
    port: parseInt(process.env.PORT as string, 10) ?? 3000,
    environment: process.env.NODE_ENV as NodeEnv,
    mongo: {
        username: process.env.DATABASE_USER  as string,
        password: process.env.DATABASE_PASS  as string,
        host: process.env.DATABASE_HOST  as string,
        port: parseInt(process.env.DATABASE_PORT as string, 10),
        database: process.env.DATABASE_NAME  as string,
    },
    logging : {
      dir: process.env.LOG_PATH as string ?? path.join(__dirname, '..', '..', 'logs'),
      server: {
          level: process.env.LOG_LEVEL as string ?? 'info',
          filename: 'server.log',
          errorFilename: 'server-error.log'
      },
      express: {
          level: process.env.LOG_LEVEL as string ?? 'info',
          format: 'jsonl', // can't be changed currently
          filename: 'server-requests.log.jsonl' // should end with .jsonl
      }
    }
  };

export default config;