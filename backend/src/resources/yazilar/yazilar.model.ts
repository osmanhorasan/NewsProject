import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import IYazilar from '@/resources/yazilar/yazilar.interface';

// Define the Yazilar model
const YazilarModel = sequelize.define<Model<IYazilar>>('Yazi', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    baslik: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    ozet: {
        type: DataTypes.STRING(),
        allowNull: false
    },
    yazar_id: {
        type: DataTypes.INTEGER(),
        allowNull: false
    },
    ana_dosya: {
        type: DataTypes.STRING(1000),
        allowNull: false
    },
    published: {
        type: DataTypes.STRING(),
        allowNull: false
    },
    onecikar: {
        type: DataTypes.TINYINT(),
        allowNull: false
    },
    icerik: {
        type: DataTypes.STRING(),
        allowNull: false
    },
    konumlar: {
        type: DataTypes.STRING(),
        allowNull: false
    },
    etiketler: {
        type: DataTypes.STRING(),
        allowNull: false
    },
    kategori: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    videourl: {
        type: DataTypes.TEXT,
        allowNull: false
    }
}, {
    tableName: 'yazilar',
    timestamps: false,
});

// Sync the model to create the table if it doesn't exist
YazilarModel.sync()
    .then(() => {
        console.log('Yazilar table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Yazilar table:', error);
    });

export default YazilarModel;
