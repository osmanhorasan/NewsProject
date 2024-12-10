import { DataTypes, Model } from 'sequelize';
import bcrypt from 'bcrypt';
import { sequelize } from '@/config/database';
import { IUserCreateRequest } from '@/resources/user/user.interface';

const UserModel = sequelize.define<Model<IUserCreateRequest>>('User', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  surname: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  },
},
  {
    tableName: 'users',
    timestamps: true,
    hooks: {
      beforeSave: async (user: any) => {
        if (user.changed('password')) {
          const hash = await bcrypt.hash(user.password, 10);
          user.password = hash;
        }
      },
    },
  }
);


// Sync the model to create the table if it doesn't exist
UserModel.sync()
  .then(() => {
    console.log('User table created successfully');
  })
  .catch((error) => {
    console.error('Error creating User table:', error);
  });


export default UserModel

