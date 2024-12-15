import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import IUlkeler from '@/resources/ulkeler/ulkeler.interface';

// Define the Ulkeler model
const UlkelerModel = sequelize.define<Model<IUlkeler>>('Ulke', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    ulke_kodu: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    ulke_title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    ulke_alan_kodu: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    ulke_aciklama: {
        type: DataTypes.STRING(5000),
        allowNull: false
    }
}, {
    tableName: 'ulkeler',
    timestamps: false,
});

// Sync the model to create the table if it doesn't exist
UlkelerModel.sync()
    .then(() => {
        console.log('Ulkeler table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Ulkeler table:', error);
    });

export default UlkelerModel;
