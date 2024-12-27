import express, { Application } from 'express';
import mongoose from 'mongoose';
import compression from 'compression';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import path from 'path';
import fs from 'fs';
import ErrorMiddleware from '@/middleware/error.middleware';
import IController from './utils/interfaces/controller.interface';
import { pool, sequelize } from './config/database';

class App {
    public express: Application;
    public port: number;

    constructor(controllers: IController[], port: number) {
        this.express = express();
        this.port = port;

        this.initialiseDatabaseConnection();
        this.initialiseMiddleware();
        this.initialiseControllers(controllers);
        this.initialiseErrorHandling();
    }

    private initialiseMiddleware(): void {
        this.express.use(helmet());
        this.express.use(
            cors({
                origin: ['http://192.168.1.105:3000', 'http://localhost:5173'],
                credentials: true,
            })
        );
        this.express.use(morgan('dev'));
        this.express.use(express.json({ limit: '50mb' }));
        this.express.use(express.urlencoded({ limit: '50mb', extended: true }));
        this.express.use(compression());

        this.ensureUploadDirectoryExists();

        // Upload klasörüne erişim sağlamak için
        this.express.use(
            '/upload',
            express.static(path.join(__dirname, '../dist/upload'))
        );
    }

    private ensureUploadDirectoryExists(): void {
        const uploadDir = path.join(__dirname, '../dist/upload');
        if (!fs.existsSync(uploadDir)) {
            console.log(`Upload directory does not exist: ${uploadDir}`);
            fs.mkdirSync(uploadDir, { recursive: true });
            console.log(`Upload directory created: ${uploadDir}`);
        }
    }

    private initialiseControllers(controllers: IController[]): void {
        controllers.forEach((controller: IController) => {
            this.express.use('/api', controller.router);
        });
    }

    private initialiseErrorHandling(): void {
        this.express.use(ErrorMiddleware);
    }

    // MySQL ve Sequelize bağlantısını başlatan fonksiyon
    private async initialiseDatabaseConnection(): Promise<void> {
        try {
            // MySQL bağlantı havuzunu başlat ve test et
            const connection = await pool.getConnection();
            connection.release();

            // Sequelize ile bağlantıyı test et
            await sequelize.authenticate();

            console.log('MySQL ve Sequelize bağlantısı başarılı.');
        } catch (error) {
            console.error(
                'Veritabanı bağlantısı başlatılırken hata oluştu:',
                error
            );
        }
    }

    public listen(): void {
        this.express.listen(this.port, () => {
            console.log(`App listening on the port ${this.port}`);
        });
    }
}

export default App;
