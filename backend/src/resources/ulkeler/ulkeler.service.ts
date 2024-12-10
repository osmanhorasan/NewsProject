import UlkelerModel from '@/resources/ulkeler/ulkeler.model';
import IUlkeler from '@/resources/ulkeler/ulkeler.interface';
import { Model } from 'sequelize';
import IBaseRequestReadList from '@/utils/interfaces/base/baseRequestReadList.interface';
import { Sequelize } from 'sequelize';
import { parseFilters } from '@/utils/parseFilters';

class UlkelerService {
    public async create(body: IUlkeler): Promise<Model<IUlkeler, IUlkeler>> {
        try {
            const reponse = await UlkelerModel.create(body);
            return reponse;
        } catch (error) {
            console.error('Error in UlkelerService.create:', error);
            throw error;
        }
    }
    public async update(id: number, body: IUlkeler): Promise<Model<IUlkeler, IUlkeler> | null> {
        try {
            // Veriyi güncelleme işlemi
            const [affectedCount, affectedRows] = await UlkelerModel.update(body, {
                where: { id },
                returning: true,  // Güncellenmiş veriyi almak için
            });

            // Eğer hiçbir kayıt etkilenmemişse, null döndür
            if (affectedCount === 0) {
                return null;
            }

            // Güncellenmiş veriyi döndür
            return affectedRows[0];
        } catch (error) {
            console.error('Error in UlkelerService.update:', error);
            throw error;
        }
    }

    public async delete(id: number): Promise<Model<IUlkeler, IUlkeler> | null> {
        try {
            // Kaydı silme işlemi
            const deletedRow = await UlkelerModel.findOne({
                where: { id },
            });

            if (!deletedRow) {
                // Eğer kayıtta bir şey bulunamazsa null döndür
                return null;
            }

            // Silme işlemi
            await UlkelerModel.destroy({
                where: { id },
            });

            // Silinen kaydı döndür
            return deletedRow;
        } catch (error) {
            console.error('Error in UlkelerService.delete:', error);
            throw error;
        }
    }

    public async getAll(body: IBaseRequestReadList): Promise<{ data: Model<IUlkeler, IUlkeler>[], page: number, size: number, total: number }> {
        const { page, size, filters } = body;
        const filterQuery: any = { ...parseFilters(filters) };



        try {
            const offset = (Math.max(0, page) - 1) * Math.max(1, size); // Sayfa numarasını 1'den başlatır
            const limit = Math.max(1, size);

            // Toplam kayıt sayısını almak
            const total = await UlkelerModel.count({ where: filterQuery });

            // Verileri sayfalama ve filtreleme ile almak
            const response = await UlkelerModel.findAll({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
                offset,
                limit,
            });

            return { data: response, page, size, total };
        } catch (error) {
            console.error('Error in UlkelerService.getAll:', error);
            throw error;
        }
    }


}

export default UlkelerService;
