import express from 'express'
import cors from 'cors'
import http from 'http'
import cookieParser from 'cookie-parser'
import logger, { expressRequestLogger } from '@/config/logger'
import { getAllowedIframeOrigins, getCorsOptions, sanitizeMiddleware } from '@/utils/XSS'
import apiV1Router from '@/routes/v1'
import { errorConverter, errorHandler } from '@/middlewares/errors'
import config from '@/config/config'
const httpStatus = require('http-status');
import { connectMongo } from '@/config/mongodb'
import ApiError from '@/utils/error'

declare global {
    namespace Express { 
        namespace Multer {
            interface File {
                bucket: string
                key: string
                acl: string
                contentType: string
                contentDisposition: null
                storageClass: string
                serverSideEncryption: null
                metadata: any
                location: string
                etag: string
            }
        }
    }
}

export class App {
    app: express.Application

    constructor() {
        this.app = express()
    }

    async initDatabase() {
        // Initialize database
        try {
            await connectMongo();
            logger.info('📦 [server]: Database initialized successfully')

            logger.info('🎉 [server]: All initialization steps completed successfully!')
        } catch (error) {
            logger.error('❌ [server]: Error during Data Source initialization:', error)
        }
    }

    async config() {
        // Limit is needed to allow sending/receiving base64 encoded string
        const file_size_limit = process.env.FILE_SIZE_LIMIT || '50mb'
        this.app.use(express.json({ limit: file_size_limit }))
        this.app.use(express.urlencoded({ limit: file_size_limit, extended: true }))

        // Enhanced trust proxy settings for load balancer
        this.app.set('trust proxy', true) // Trust all proxies

        // Allow access from specified domains
        this.app.use(cors(getCorsOptions()))

        // Parse cookies
        this.app.use(cookieParser())

        // Allow embedding from specified domains.
        this.app.use((req, res, next) => {
            const allowedOrigins = getAllowedIframeOrigins()
            if (allowedOrigins == '*') {
                next()
            } else {
                const csp = `frame-ancestors ${allowedOrigins}`
                res.setHeader('Content-Security-Policy', csp)
                next()
            }
        })

        // Switch off the default 'X-Powered-By: Express' header
        this.app.disable('x-powered-by')

        // Add the expressRequestLogger middleware to log all requests
        this.app.use(expressRequestLogger)

        // Add the sanitizeMiddleware to guard against XSS
        this.app.use(sanitizeMiddleware)

        this.app.use((req, res, next) => {
            res.header('Access-Control-Allow-Credentials', 'true') // Allow credentials (cookies, etc.)
            if (next) next()
        })

        this.app.use('/api/v1', apiV1Router)

        // send back a 404 error for any unknown api request
        this.app.use((req, res, next) => {
            next(new ApiError(httpStatus.NOT_FOUND, 'Not found'));
        });

        // convert error to ApiError, if needed
        this.app.use(errorConverter);

        // handle error
        this.app.use(errorHandler);
    }

    async stopApp() {
        try {
            const removePromises: any[] = []
            await Promise.all(removePromises)
        } catch (e) {
            logger.error(`❌[server]: Server shut down error: ${e}`)
        }
    }
}

let serverApp: App | undefined

export async function start(): Promise<void> {
    serverApp = new App()

    const host = config.host
    const port = config.port
    const server = http.createServer(serverApp.app)

    await serverApp.initDatabase()
    await serverApp.config()

    server.listen(port, host, () => {
        logger.info(`⚡️ [server]: Server is listening at ${host ? 'http://' + host : ''}:${port}`)
    })
}

export function getInstance(): App | undefined {
    return serverApp
}
