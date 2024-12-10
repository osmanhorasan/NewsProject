import { Request, Response, NextFunction } from 'express';
import UserModel from '@/resources/user/user.model';
import jwt from 'jsonwebtoken';
import HttpException from '../utils/exceptions/http.exception';

async function authenticatedMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
        return next(new HttpException(401, 'Unauthorized'));
    }

    try {
        const decodedToken = jwt.verify(accessToken, process.env.JWT_SECRET as jwt.Secret) as { id: number };

        const user:any = await UserModel.findByPk(decodedToken.id, {
            attributes: { exclude: ['password'] },
        });

        if (!user) {
            return next(new HttpException(401, 'Unauthorized'));
        }

        req.user = user;

        return next();
    } catch (error) {
        return next(new HttpException(401, 'Unauthorized'));
    }
}

export default authenticatedMiddleware;
