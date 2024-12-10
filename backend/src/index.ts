import 'dotenv/config';
import 'module-alias/register';
import validateEnv from '@/utils/validateEnv';
import App from './app';
import UserController from '@/resources/user/user.controller';
import PostController from '@/resources/post/post.controller';
import UlkelerController from './resources/ulkeler/ulkeler.controller';
import SehirlerController from './resources/sehirler/sehirler.controller';
import IlcelerController from './resources/ilceler/ilceler.controller';
import MahallelerController from './resources/mahalleler/mahalleler.controller';
import SokaklarcaddelerController from './resources/sokaklarcaddeler/sokaklarcaddeler.controller';



validateEnv();

const app = new App(
    [
        new UserController(),
        new PostController(),
        new UlkelerController(),
        new SehirlerController(),
        new IlcelerController(),
        new MahallelerController(),
        new SokaklarcaddelerController()

    ],
    Number(process.env.PORT) || 5001
);

app.listen();
