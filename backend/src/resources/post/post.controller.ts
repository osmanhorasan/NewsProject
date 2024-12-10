import { Router, Request, Response, NextFunction } from 'express';
import Controller from '@/utils/interfaces/controller.interface';
import HttpException from '@/utils/exceptions/http.exception';
import validationMiddleware from '@/middleware/validation.middleware';
import validate from '@/resources/post/post.validation';
import PostService from '@/resources/post/post.service';

class PostController implements Controller {
    public path = '/posts';
    public router = Router();
    private postService = new PostService();

    constructor() {
        this.initialiseRoutes();
    }

    private initialiseRoutes(): void {
        this.router.post(
            `${this.path}/create`,
            validationMiddleware(validate.create),
            this.create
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
    ): Promise<void> => {
        try {
            const { title, body } = req.body;
            const post = await this.postService.create(title, body);
            res.status(201).json({ post });
        } catch (error) {
            console.error('Error in PostController.create:', error);
            next(new HttpException(400, 'Cannot create post'));
        }
    };

    private getAll = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const posts = await this.postService.getAll();
            res.status(200).json({ posts });
        } catch (error) {
            console.error('Error in PostController.getAll:', error);
            next(new HttpException(500, 'Cannot get posts'));
        }
    };
}

export default PostController;
