import YazilarModel from '@/resources/yazilar/yazilar.model';
import IYazilar from '@/resources/yazilar/yazilar.interface';
import { Model } from 'sequelize';
import IBaseRequestReadList from '@/utils/interfaces/base/baseRequestReadList.interface';
import { Sequelize } from 'sequelize';
import { parseFilters } from '@/utils/parseFilters';
import { Op } from 'sequelize';

class YazilarService {
    public async create(body: IYazilar): Promise<Model<IYazilar, IYazilar>> {
        try {
            const reponse = await YazilarModel.create(body);
            return reponse;
        } catch (error) {
            console.error('Error in YazilarService.create:', error);
            throw error;
        }
    }
    public async update(
        id: number,
        body: IYazilar
    ): Promise<Model<IYazilar, IYazilar> | null> {
        try {
            // Veriyi güncelleme işlemi
            const [affectedCount, affectedRows] = await YazilarModel.update(
                body,
                {
                    where: { id },
                    returning: true, // Güncellenmiş veriyi almak için
                }
            );

            // Eğer hiçbir kayıt etkilenmemişse, null döndür
            if (affectedCount === 0) {
                return null;
            }

            // Güncellenmiş veriyi döndür
            return affectedRows[0];
        } catch (error) {
            console.error('Error in YazilarService.update:', error);
            throw error;
        }
    }

    public async delete(id: number): Promise<Model<IYazilar, IYazilar> | null> {
        try {
            // Kaydı silme işlemi
            const deletedRow = await YazilarModel.findOne({
                where: { id },
            });

            if (!deletedRow) {
                // Eğer kayıtta bir şey bulunamazsa null döndür
                return null;
            }

            // Silme işlemi
            await YazilarModel.destroy({
                where: { id },
            });

            // Silinen kaydı döndür
            return deletedRow;
        } catch (error) {
            console.error('Error in YazilarService.delete:', error);
            throw error;
        }
    }

    public async getAll(body: IBaseRequestReadList): Promise<{
        data: Model<IYazilar, IYazilar>[];
        page: number;
        size: number;
        total: number;
    }> {
        const { page, size, filters, order_by, order_type, search } = body;

        // Eğer filters null veya undefined ise boş bir obje kullanılır
        const filterQuery: any =
            filters && Object.keys(filters).length > 0
                ? { ...parseFilters(filters) }
                : {};

        // Arama terimi varsa, filterQuery'e eklenir
        if (search) {
            // Burada 'baslik' yerine başka alanlar da eklenebilir
            filterQuery.baslik = {
                [Op.like]: `%${search}%`, // baslik içinde arama yapacak
            };
        }

        try {
            const offset = (Math.max(0, page) - 1) * Math.max(1, size); // Sayfa numarasını 1'den başlatır
            const limit = Math.max(1, size);

            // Toplam kayıt sayısını almak
            const total = await YazilarModel.count({
                where: filterQuery, // Filtre stringini burada kullanıyoruz
            });

            // Varsayılan sıralama parametreleri
            const order: any[] = [];

            // order_by ve order_type parametreleri varsa sıralama uygulanır
            if (order_by) {
                order.push([order_by, order_type?.toUpperCase() || 'ASC']); // order_by ve order_type kullanılır
            } else {
                order.push(['id', 'DESC']); // Eğer order_by yoksa, varsayılan sıralama ID'ye göre azalan olur
            }

            // Verileri sayfalama, filtreleme ve sıralama ile almak
            const response = await YazilarModel.findAll({
                where: filterQuery, // Filtre stringini burada kullanıyoruz
                offset,
                limit,
                order, // Sıralama parametresi
            });

            return { data: response, page, size, total };
        } catch (error) {
            console.error('Error in YazilarService.getAll:', error);
            throw error;
        }
    }
}

export default YazilarService;
