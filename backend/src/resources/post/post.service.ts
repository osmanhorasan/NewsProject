import PostModel from '@/resources/post/post.model';
import IPost from '@/resources/post/post.interface';
import {Model } from 'sequelize';

class PostService {
    public async create(title: string, body: string): Promise<Model<IPost>> {
        try {
            const post = await PostModel.create({ title, body });
            return post;
        } catch (error) {
            console.error('Error in PostService.create:', error);
            throw error;
        }
    }

    public async getAll(): Promise<Model<IPost>[]> {
        try {
            const posts = await PostModel.findAll();
            return posts;
        } catch (error) {
            console.error('Error in PostService.getAll:', error);
            throw error;
        }
    }
}

export default PostService;
