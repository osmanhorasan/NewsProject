import SehirlerModel from '@/resources/sehirler/sehirler.model';
import ISehirler from '@/resources/sehirler/sehirler.interface';
import { Model } from 'sequelize';
import IBaseRequestReadList from '@/utils/interfaces/base/baseRequestReadList.interface';
import { Sequelize } from 'sequelize';
import { parseFilters } from '@/utils/parseFilters';

class SehirlerService {
    public async create(body: ISehirler): Promise<Model<ISehirler, ISehirler>> {
        try {
            const reponse = await SehirlerModel.create(body);
            return reponse;
        } catch (error) {
            console.error('Error in SehirlerService.create:', error);
            throw error;
        }
    }
    public async update(id: number, body: ISehirler): Promise<Model<ISehirler, ISehirler> | null> {
        try {
            // Veriyi güncelleme işlemi
            const [affectedCount, affectedRows] = await SehirlerModel.update(body, {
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
            console.error('Error in SehirlerService.update:', error);
            throw error;
        }
    }

    public async delete(id: number): Promise<Model<ISehirler, ISehirler> | null> {
        try {
            // Kaydı silme işlemi
            const deletedRow = await SehirlerModel.findOne({
                where: { id },
            });

            if (!deletedRow) {
                // Eğer kayıtta bir şey bulunamazsa null döndür
                return null;
            }

            // Silme işlemi
            await SehirlerModel.destroy({
                where: { id },
            });

            // Silinen kaydı döndür
            return deletedRow;
        } catch (error) {
            console.error('Error in SehirlerService.delete:', error);
            throw error;
        }
    }

    public async getAll(body: IBaseRequestReadList): Promise<{ data: Model<ISehirler, ISehirler>[], page: number, size: number, total: number }> {
        const { page, size, filters } = body
        const filterQuery: any = { ...parseFilters(filters) };
        try {
            const offset = (Math.max(0, page) - 1) * Math.max(1, size); // Sayfa numarasını 1'den başlatır
            const limit = Math.max(1, size);

            // Toplam kayıt sayısını almak
            const total = await SehirlerModel.count({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
            });

            // Verileri sayfalama ve filtreleme ile almak
            const response = await SehirlerModel.findAll({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
                offset,
                limit,
            });


            return { data: response, page, size, total };
        } catch (error) {
            console.error('Error in SehirlerService.getAll:', error);
            throw error;
        }
    }


}

export default SehirlerService;
