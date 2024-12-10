import { Router, Request, Response, NextFunction } from 'express';
import HttpException from '@/utils/exceptions/http.exception';
import validationMiddleware from '@/middleware/validation.middleware';
import validate from '@/resources/user/user.validation';
import UserService from '@/resources/user/user.service';
import authenticatedMiddleware from '@/middleware/authenticated.middleware';
import Controller from '@/utils/interfaces/controller.interface';
import { IUserCreateResponse, IUserLoginResponse } from './user.interface';

class UserController implements Controller {
  public path = '/users';
  public router = Router();
  private userService = new UserService();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post(
      `${this.path}/register`,
      validationMiddleware(validate.register),
      this.register
    );
    this.router.post(
      `${this.path}/login`,
      validationMiddleware(validate.login),
      this.login
    );
    this.router.get(
      `${this.path}/me`,
      authenticatedMiddleware,
      this.getMe
    );
  }

  private register = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response | void> => {
    try {
      const { name, surname, email, password } = req.body;
      const post = await this.userService.register(name, surname, email, password, 'user', res);
      const response: IUserCreateResponse = {
        id: post?.id,
        status: post === null ? 'failed' : 'success',
        isOk: post === null ? false : true,
        errorMessages: post === null ? [
          {
            type: 'Warning',
            messages: [
              'This Record Exists in the Database',
            ]
          }
        ] : []
      };
      res.status(201).json(response);
    } catch (error: any) {
      next(new HttpException(400, error.message));
    }
  };

  private login = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { email, password } = req.body;
      const post = await this.userService.login(email, password, res);
      const response: IUserLoginResponse = {
        status: post === null ? 'failed' : 'success',
        isOk: post === null ? false : true,
        errorMessages: post === null ? [
          {
            type: 'Warning',
            messages: [
              'This Record Exists in the Database',
            ]
          }
        ] : []
      };
      res.status(201).json(response);
    } catch (error: any) {
      next(new HttpException(400, error.message));
    }
  };

  private getMe = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        throw new HttpException(401, 'No logged in user');
      }

      const user = await this.userService.getUserById(req.user.id);
      if (!user) {
        throw new HttpException(404, 'User not found');
      }

      res.status(200).json({ data: user });
    } catch (error: any) {
      next(new HttpException(404, error.message));
    }
  };

  
}

export default UserController;
