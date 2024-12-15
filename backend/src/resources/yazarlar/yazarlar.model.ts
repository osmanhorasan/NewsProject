import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import IYazarlar from '@/resources/yazarlar/yazarlar.interface';

// Define the Yazarlar model
const YazarlarModel = sequelize.define<Model<IYazarlar>>('Yazar', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    adsoyad: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    file: {
        type: DataTypes.STRING(1000),
        allowNull: false
    },
    biyografi: {
        type: DataTypes.STRING(),
        allowNull: false
    },
    
}, {
    tableName: 'yazarlar',
    timestamps: false,
});

// Sync the model to create the table if it doesn't exist
YazarlarModel.sync()
    .then(() => {
        console.log('Yazarlar table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Yazarlar table:', error);
    });

export default YazarlarModel;
