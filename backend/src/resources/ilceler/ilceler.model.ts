import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import IIlceler from '@/resources/ilceler/ilceler.interface';
import slugify from 'slugify';

// Define the Ilceler model
const IlcelerModel = sequelize.define<Model<IIlceler>>('İlce', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    ilce_sehirkey: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ilce_title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    ilce_key: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ilce_aciklama: {
        type: DataTypes.STRING(5000),
        allowNull: false
    },
    ilce_slug: {
        type: DataTypes.STRING(),
        allowNull: false
    }
}, {
    tableName: 'ilceler',
    timestamps: false,
});

// Sync the model to create the table if it doesn't exist
IlcelerModel.sync()
    .then(() => {
        console.log('Ilceler table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Ilceler table:', error);
    });

export default IlcelerModel;
