import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import ISokaklarcaddeler from '@/resources/sokaklarcaddeler/sokaklarcaddeler.interface';

// Define the Sokaklarcaddeler model
const SokaklarcaddelerModel = sequelize.define<Model<ISokaklarcaddeler>>('Sokakcadde', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    sokak_cadde_title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    sokak_cadde_mahallekey: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    sokak_cadde_aciklama: {
        type: DataTypes.STRING(5000),
        allowNull: false
    },
    sokak_cadde_slug: {
        type: DataTypes.STRING(),
        allowNull: false
    }
}, {
    tableName: 'sokaklarcaddeler',
    timestamps: false,
});

// Sync the model to create the table if it doesn't exist
SokaklarcaddelerModel.sync()
    .then(() => {
        console.log('Sokaklarcaddeler table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Sokaklarcaddeler table:', error);
    });

export default SokaklarcaddelerModel;
