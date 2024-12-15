import { Router, Request, Response, NextFunction } from 'express';
import UploadService from '@/resources/upload/upload.service'; // UploadService yolunu doğru ayarladığınızdan emin olun
import authenticated from '@/middleware/authenticated.middleware';

class UploadController {
    public path = '/uploadFiles'; // Bu yol API URL'sinin temel kısmı
    public router = Router();
    private uploadService = new UploadService();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        this.router.post(
            `${this.path}/upload`,
            // authenticated,
            this.uploadFiles
        );

        this.router.delete(
            `${this.path}/delete`,
            // authenticated,
            this.deleteFiles
        );

        this.router.put(
            `${this.path}/update`,
            // authenticated,
            this.updateFiles
        );
    }

    private uploadFiles = (
        req: Request,
        res: Response,
        next: NextFunction
    ): void => {
        this.uploadService.uploadFiles(req, res, next);
    };

    private deleteFiles = (
        req: Request,
        res: Response,
        next: NextFunction
    ): void => {
        this.uploadService.deleteFiles(req, res);
    };

    private updateFiles = (
        req: Request,
        res: Response,
        next: NextFunction
    ): void => {
        this.uploadService.updateFiles(req, res);
    };
}

export default UploadController;
