import { Router, Request, Response, NextFunction } from 'express';
import Controller from '@/utils/interfaces/controller.interface';
import HttpException from '@/utils/exceptions/http.exception';
import validationMiddleware from '@/middleware/validation.middleware';
import validate from '@/resources/ulkeler/ulkeler.validation';
import UlkelerService from '@/resources/ulkeler/ulkeler.service';
import IUlkeler from './ulkeler.interface';
import IBaseResponseReadlist from '@/utils/interfaces/base/baseResponseReadList.interface';
import IBaseResponseRead from '@/utils/interfaces/base/baseResponseRead.interface';
import IBaseRequestReadList from '@/utils/interfaces/base/baseRequestReadList.interface';

class UlkelerController implements Controller {
    public path = '/ulkeler';
    public router = Router();
    private ulkelerService = new UlkelerService();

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
            this.getAll.bind(this) // "this" bağlamını unutmayın.
        );
    }

    private create = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<IBaseResponseRead<IUlkeler, IUlkeler> | undefined> => {  // Allow undefined in return type
        try {
            const response = await this.ulkelerService.create(req.body as IUlkeler);

            const data: IBaseResponseRead<IUlkeler, IUlkeler> = {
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
            console.error('Error in UlkelerController.create:', error);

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
    ): Promise<IBaseResponseRead<IUlkeler, IUlkeler> | undefined> => {  // Allow undefined in return type
        try {
            // ID'yi almak ve body'i almak
            const id = parseInt(req.params.id);
            const body = req.body as IUlkeler;

            // Service'den güncellenmiş veriyi alıyoruz
            const response = await this.ulkelerService.update(id, body);

            // Eğer update işlemi yapılmadıysa (null dönerse)
            if (!response) {
                next(new HttpException(404, 'Country not found'));
                return undefined;
            }

            // Başarılı bir güncelleme sonrası dönecek veri
            const data: IBaseResponseRead<IUlkeler, IUlkeler> = {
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
            console.error('Error in UlkelerController.update:', error);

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
    ): Promise<IBaseResponseRead<IUlkeler, IUlkeler> | undefined> => {  // Allow undefined in return type
        try {
            // Silinecek kaydın ID'sini alıyoruz
            const id = parseInt(req.params.id);

            // Service'den silinen veriyi alıyoruz
            const response = await this.ulkelerService.delete(id);

            // Eğer silme işlemi başarısızsa (null dönerse)
            if (!response) {
                next(new HttpException(404, 'Country not found'));
                return undefined;
            }

            // Silme işlemi başarılıysa dönecek veri
            const data: IBaseResponseRead<IUlkeler, IUlkeler> = {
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
            console.error('Error in UlkelerController.delete:', error);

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
    ): Promise<IBaseResponseReadlist<IUlkeler, IUlkeler>> => {
        try {
            console.log("req.params",req.params)
            console.log("req.query",req.query)
            const params = req.query as unknown as IBaseRequestReadList;
            const response = await this.ulkelerService.getAll(params);

            // Prepare the response data
            const data: IBaseResponseReadlist<IUlkeler, IUlkeler> = {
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
            console.error('Error in UlkelerController.getAll:', error);
            next(new HttpException(500, 'Cannot get response'));
            throw error; // Throwing the error ensures the function complies with the return type requirement
        }
    };
}

export default UlkelerController;
