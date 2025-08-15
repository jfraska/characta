import * as Server from './app';
import logger from '@/config/logger'

enum EXIT_CODE {
    SUCCESS = 0,
    FAILED = 1
}

class StartApp {
    async run(): Promise<void> {
      logger.info('🚀 Starting Server...');
      await Server.start();
    }
  
    async catch(error: Error) {
        if (error.stack) logger.error(error.stack)
        await new Promise((resolve) => {
            setTimeout(resolve, 1000)
        })
      await this.failExit();
    }

    async stopProcess() {
      try {
        logger.info('Shutting down...');
        const serverApp = Server.getInstance();
        if (serverApp) await serverApp.stopApp();
      } catch (error) {
        logger.error('There was an error shutting down...', error);
        await this.failExit();
      }
    }

    async failExit() {
        process.exit(EXIT_CODE.FAILED);
    }

    onTerminate() {
        return async () => {
            try {
                // Shut down the app after timeout if it ever stuck removing pools
                setTimeout(async () => {
                    logger.info('Server was forced to shut down after 30 secs')
                    await this.failExit()
                }, 30000)
    
                await this.stopProcess()
            } catch (error) {
                logger.error('There was an error shutting down Server...', error)
            }
        }
    }
  
}


const app = new StartApp();

app.run().catch((err) => app.catch(err));

process.on('SIGTERM', app.onTerminate())
process.on('SIGINT', app.onTerminate())

// Prevent throw new Error from crashing the app
// TODO: Get rid of this and send proper error message to ui
process.on('uncaughtException', (err) => {
    logger.error('uncaughtException: ', err)
    app.catch(err);
})

process.on('unhandledRejection', (err) => {
    const error = err instanceof Error ? err : new Error(String(err));
    logger.error('unhandledRejection: ', err)
    app.catch(error);
})