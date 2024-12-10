import jwt from 'jsonwebtoken';
import { IUserCreateRequest } from '@/resources/user/user.interface';
import IToken from '@/utils/interfaces/token.interface';

const createAccessToken = (user: IUserCreateRequest): string => {
    return jwt.sign({ id: user.id }, process.env.JWT_SECRET as jwt.Secret, {
        expiresIn: '30m',  // Access token süresi 15 dakika
        algorithm: 'HS256',
    });
};

const verifyAccessToken = (token: string): Promise<IToken> => {
    return new Promise((resolve, reject) => {
        jwt.verify(token, process.env.JWT_SECRET as jwt.Secret, (err, payload) => {
            if (err) return reject(err);
            resolve(payload as IToken);
        });
    });
};



export default { createAccessToken, verifyAccessToken };
