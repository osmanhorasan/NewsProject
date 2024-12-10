import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import IPost from '@/resources/post/post.interface';

// Define the Post model
const PostModel = sequelize.define<Model<IPost>>('Post', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING(128),
        allowNull: false
    },
    body: {
        type: DataTypes.STRING(1024),
        allowNull: false
    }
}, {
    tableName: 'posts',
    timestamps: true,
});

// Sync the model to create the table if it doesn't exist
PostModel.sync()
    .then(() => {
        console.log('Post table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Post table:', error);
    });

export default PostModel;
