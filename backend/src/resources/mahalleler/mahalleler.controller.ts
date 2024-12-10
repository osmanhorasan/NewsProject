import { Router, Request, Response, NextFunction } from 'express';
import Controller from '@/utils/interfaces/controller.interface';
import HttpException from '@/utils/exceptions/http.exception';
import validationMiddleware from '@/middleware/validation.middleware';
import validate from '@/resources/mahalleler/mahalleler.validation';
import MahallelerService from '@/resources/mahalleler/mahalleler.service';
import IMahalleler from './mahalleler.interface';
import IBaseResponseReadlist from '@/utils/interfaces/base/baseResponseReadList.interface';
import IBaseResponseRead from '@/utils/interfaces/base/baseResponseRead.interface';
import IBaseRequestReadList from '@/utils/interfaces/base/baseRequestReadList.interface';

class MahallelerController implements Controller {
    public path = '/mahalleler';
    public router = Router();
    private mahallelerService = new MahallelerService();

    constructor() {
        this.initialiseRoutes();
    }

    private initialiseRoutes(): void {
        this.router.post(
            `${this.path}/create`,
            validationMiddleware(validate.create),
            this.create
        );
        this.router.put(
            `${this.path}/update/:id`,  // ID parametresi dinamik
            validationMiddleware(validate.create),
            this.update
        );
        this.router.delete(
            `${this.path}/delete/:id`,  // ID parametresi dinamik
            this.delete
        );

        this.router.get(
            `${this.path}/readlist`,
            this.getAll
        );
    }

    private create = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<IBaseResponseRead<IMahalleler, IMahalleler> | undefined> => {  // Allow undefined in return type
        try {
            const response = await this.mahallelerService.create(req.body as IMahalleler);

            const data: IBaseResponseRead<IMahalleler, IMahalleler> = {
                items: response,
                status: 'success',
                isOk: true, // Since the creation is successful
                errorMessages: []
            };

            // Send the response
            res.status(200).json(data);

            // Return the data as well, to satisfy the return type expectation
            return data;
        } catch (error) {
            console.error('Error in MahallelerController.create:', error);

            // Pass the error to the next middleware for handling
            next(new HttpException(400, 'Cannot create response'));

            // If there's an error, return undefined, as nothing should be returned in this case
            return undefined;
        }
    };

    private update = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<IBaseResponseRead<IMahalleler, IMahalleler> | undefined> => {  // Allow undefined in return type
        try {
            // ID'yi almak ve body'i almak
            const id = parseInt(req.params.id);
            const body = req.body as IMahalleler;

            // Service'den güncellenmiş veriyi alıyoruz
            const response = await this.mahallelerService.update(id, body);

            // Eğer update işlemi yapılmadıysa (null dönerse)
            if (!response) {
                next(new HttpException(404, 'Country not found'));
                return undefined;
            }

            // Başarılı bir güncelleme sonrası dönecek veri
            const data: IBaseResponseRead<IMahalleler, IMahalleler> = {
                items: response,
                status: 'success',
                isOk: true,  // Başarılı işlem
                errorMessages: []
            };

            // Başarılı yanıtı gönder
            res.status(200).json(data);

            // Aynı veriyi return ederek tip uyumunu sağlıyoruz
            return data;
        } catch (error) {
            console.error('Error in MahallelerController.update:', error);

            // Hata durumunda, hatayı sonraki middleware'e gönder
            next(new HttpException(400, 'Cannot update response'));

            // Hata durumunda undefined döndür
            return undefined;
        }
    };

    private delete = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<IBaseResponseRead<IMahalleler, IMahalleler> | undefined> => {  // Allow undefined in return type
        try {
            // Silinecek kaydın ID'sini alıyoruz
            const id = parseInt(req.params.id);

            // Service'den silinen veriyi alıyoruz
            const response = await this.mahallelerService.delete(id);

            // Eğer silme işlemi başarısızsa (null dönerse)
            if (!response) {
                next(new HttpException(404, 'Country not found'));
                return undefined;
            }

            // Silme işlemi başarılıysa dönecek veri
            const data: IBaseResponseRead<IMahalleler, IMahalleler> = {
                items: response,
                status: 'success',
                isOk: true,  // Başarılı işlem
                errorMessages: []
            };

            // Başarılı yanıtı gönder
            res.status(200).json(data);

            // Aynı veriyi return ederek tip uyumunu sağlıyoruz
            return data;
        } catch (error) {
            console.error('Error in MahallelerController.delete:', error);

            // Hata durumunda, hatayı sonraki middleware'e gönder
            next(new HttpException(400, 'Cannot delete response'));

            // Hata durumunda undefined döndürüyoruz
            return undefined;
        }
    };


    private getAll = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<IBaseResponseReadlist<IMahalleler, IMahalleler>> => {
        try {
            const params = req.query.params as unknown as IBaseRequestReadList;
            const response = await this.mahallelerService.getAll(params);

            // Prepare the response data
            const data: IBaseResponseReadlist<IMahalleler, IMahalleler> = {
                items: response.data,  // response is an array of models
                page: response.page,
                size: response.size,
                total: response.total,
                status: 'success',
                isOk: true, // Adjusted isOk to true, assuming the request succeeded
                errorMessages: []
            };

            // Send the response
            res.status(200).json(data);

            // Return the data as well, to satisfy the return type expectation
            return data;

        } catch (error) {
            console.error('Error in MahallelerController.getAll:', error);
            next(new HttpException(500, 'Cannot get response'));
            throw error; // Throwing the error ensures the function complies with the return type requirement
        }
    };
}

export default MahallelerController;
