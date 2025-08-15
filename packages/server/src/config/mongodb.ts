import mongoose from 'mongoose';
import config from '@/config/config';
import logger from '@/config/logger'

export const connectMongo = async (): Promise<void> => {
    let mongo_uri = `mongodb://${config.mongo.host}:${config.mongo.port}/${config.mongo.database}`;

    try {
        await mongoose.connect(mongo_uri as string);
        logger.info('✅ [server]: MongoDB connected');
    } catch (error) {
        logger.error('❌ [server]: MongoDB connection error:', error);
        process.exit(1);
    }
};
