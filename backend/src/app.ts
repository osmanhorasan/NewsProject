import express, { Application } from 'express';
import mongoose from 'mongoose';
import compression from 'compression';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import ErrorMiddleware from '@/middleware/error.middleware';
import IController from './utils/interfaces/controller.interface';
import { pool, sequelize } from '@/config/database';
import cookieParser from 'cookie-parser';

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
        this.express.use(cookieParser());
        this.express.use(cors({
            origin: 'http://localhost:3000', // İzin verilen kaynak
            credentials: true // Credentials mode'ı belirt
        }));
        this.express.use(morgan('dev'));
        this.express.use(express.json());
        this.express.use(express.urlencoded({ extended: false }));
        this.express.use(compression());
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
            console.error('Veritabanı bağlantısı başlatılırken hata oluştu:', error);
        }
    }

    public listen(): void {
        this.express.listen(this.port, () => {
            console.log(`App listening on the port ${this.port}`);
        });
    }
}

export default App;
