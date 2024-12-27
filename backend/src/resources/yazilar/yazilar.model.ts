import { DataTypes, Model } from 'sequelize';
import { sequelize } from '@/config/database'; // Ensure the path is correct
import IYazilar from '@/resources/yazilar/yazilar.interface';
import slugify from 'slugify';

const YazilarModel = sequelize.define<Model<IYazilar>>(
    'Yazi',
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true,
        },
        baslik: {
            type: DataTypes.STRING(500),
            allowNull: false,
        },
        slug: {
            type: DataTypes.STRING(500),
            allowNull: false,
            unique: true,
        },
        ozet: {
            type: DataTypes.TEXT(),
            allowNull: false,
        },
        yazar_id: {
            type: DataTypes.INTEGER(),
            allowNull: false,
        },
        ana_dosya: {
            type: DataTypes.STRING(2000),
            allowNull: false,
        },
        published: {
            type: DataTypes.STRING(),
            allowNull: false,
        },
        onecikar: {
            type: DataTypes.TINYINT(),
            allowNull: false,
        },
        icerik: {
            type: DataTypes.TEXT(),
            allowNull: false,
        },
        path: {
            type: DataTypes.STRING(),
            allowNull: false,
        },
        etiketler: {
            type: DataTypes.STRING(),
            allowNull: false,
        },
        kategori: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        videourl: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        ulke_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        sehir_key: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        ilce_key: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        mahalle_key: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        sokak_cadde_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: 'yazilar',
        timestamps: false,
        hooks: {
            // Hook to generate slug before creating a new record
            beforeCreate: async (record: any) => {
                if (record.get('baslik')) {
                    record.set(
                        'slug',
                        slugify(record.get('baslik')!, {
                            lower: true,
                            strict: true,
                        })
                    );
                }
            },
            // Hook to regenerate slug before updating the record
            beforeUpdate: async (record: any) => {
                if (record.changed('baslik')) {
                    record.set(
                        'slug',
                        slugify(`${record.get('baslik')}-${record.get('id')}`, {
                            lower: true,
                            strict: true,
                        })
                    );
                }
            },
            // Hook to add ID to slug after the record is created
            afterCreate: async (record) => {
                const slugWithId = slugify(
                    `${record.get('baslik')}-${record.get('id')}`,
                    { lower: true, strict: true }
                );
                record.set('slug', slugWithId);
                await record.save(); // Slug'u güncelleyip veritabanına kaydeder
            },
        },
    }
);

// Sync the model to create the table if it doesn't exist
YazilarModel.sync()
    .then(() => {
        console.log('Yazilar table created successfully');
    })
    .catch((error) => {
        console.error('Error creating Yazilar table:', error);
    });

export default YazilarModel;
