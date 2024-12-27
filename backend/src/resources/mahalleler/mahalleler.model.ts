import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import IMahalleler from '@/resources/mahalleler/mahalleler.interface';

// Define the Mahalleler model
const MahallelerModel = sequelize.define<Model<IMahalleler>>('Mahalle', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    mahalle_ilcekey: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    mahalle_title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    mahalle_key: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    mahalle_aciklama: {
        type: DataTypes.STRING(5000),
        allowNull: false
    },
    mahalle_slug: {
        type: DataTypes.STRING(),
        allowNull: false
    }
}, {
    tableName: 'mahalleler',
    timestamps: false,
});

// Sync the model to create the table if it doesn't exist
MahallelerModel.sync()
    .then(() => {
        console.log('Mahalleler table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Mahalleler table:', error);
    });

export default MahallelerModel;
