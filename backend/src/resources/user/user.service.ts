import { Response } from 'express';
import UserModel from '@/resources/user/user.model';
import token from '@/utils/token';
import { isValidPassword } from '@/utils/password';
import { IUserCreateRequest, IUserLoginResponse } from './user.interface';
import HttpException from '@/utils/exceptions/http.exception';

class UserService {
    public async register(name: string, surname: string, email: string, password: string, role: string, res: Response): Promise<IUserCreateRequest | null> {
        try {
            const user: any = await UserModel.create({
                name,
                surname,
                email,
                password,
                role,
            });
            if (!user) {
                return null;
            }
            const accessToken = token.createAccessToken(user);

            // HTTP Only cookie olarak accessToken'i sakla
            res.cookie('accessToken', accessToken, {
                httpOnly: true,
                maxAge: 24 * 60 * 60 * 1000, // 1 gün
                secure: process.env.NODE_ENV !== 'development', // HTTPS üzerinde çalışırken true olmalı
                sameSite: 'strict', // CSRF koruması için
                path:'/'
            });
            return user;
        } catch (error) {
            console.error('Registration error:', error);
            throw new HttpException(400, 'Unable to register user');
        }
    }

    public async login(email: string, password: string, res: Response): Promise<IUserLoginResponse | null> {
        try {
            const user: any = await UserModel.findOne({ where: { email } });
            if (!user) {
                throw new HttpException(404, 'Unable to find user with that email address');
            }
            const isPasswordValid = await isValidPassword(password, user.password);
            if (!isPasswordValid) {
                throw new HttpException(401, 'Wrong credentials given');
            }
            const accessToken = token.createAccessToken(user);

            // HTTP Only cookie olarak accessToken'i sakla
            res.cookie('accessToken', accessToken, {
                httpOnly: true,
                maxAge: 24 * 60 * 60 * 1000, // 1 gün
                secure: process.env.NODE_ENV !== 'development', // HTTPS üzerinde çalışırken true olmalı
                sameSite: 'strict', // CSRF koruması için
                path:'/'
            });
            return user;
        } catch (error) {
            console.error('Login error:', error);
            throw new HttpException(400, 'Unable to login user');
        }
    }

    public async getUserById(id: number | undefined | string): Promise<IUserCreateRequest | null> {
        try {
          const user: any = await UserModel.findByPk(id, {
            attributes: { exclude: ['password'] },
          });
          if (!user) {
            throw new HttpException(404, 'User not found');
          }
          return user;
        } catch (error) {
          console.error('Get user by ID error:', error);
          throw new HttpException(500, 'Unable to find user');
        }
      }

  

    public async logout(res: Response): Promise<void> {
        res.clearCookie('accessToken', { path: '/' });
    }

   
    
}

export default UserService;
