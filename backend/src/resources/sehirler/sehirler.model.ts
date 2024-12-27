import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import ISehirler from '@/resources/sehirler/sehirler.interface';
import slugify from 'slugify';

// Define the Sehirler model
const SehirlerModel = sequelize.define<Model<ISehirler>>('Sehir', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    sehir_ulkekey: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    sehir_title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    sehir_key: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    sehir_aciklama: {
        type: DataTypes.STRING(5000),
        allowNull: false
    },
    sehir_slug: {
        type: DataTypes.STRING(),
        allowNull: false
    }
}, {
    tableName: 'sehirler',
    timestamps: false,
});

// Sync the model to create the table if it doesn't exist
SehirlerModel.sync()
    .then(() => {
        console.log('Sehirler table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Sehirler table:', error);
    });

export default SehirlerModel;
