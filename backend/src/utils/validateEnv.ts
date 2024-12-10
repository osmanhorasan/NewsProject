import { cleanEnv, str, port } from 'envalid';

function validateEnv(): void {
    cleanEnv(process.env, {
        NODE_ENV: str({
            choices: ['development', 'production'],
        }),
        MYSQL_HOST: str(),
        MYSQL_USER: str(),
        MYSQL_PASSWORD: str(),
        MYSQL_DATABASE: str(),
        PORT: port({ default: 3000 }),
    });
}

export default validateEnv;
