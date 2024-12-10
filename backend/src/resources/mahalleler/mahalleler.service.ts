import MahallelerModel from '@/resources/mahalleler/mahalleler.model';
import IMahalleler from '@/resources/mahalleler/mahalleler.interface';
import { Model } from 'sequelize';
import IBaseRequestReadList from '@/utils/interfaces/base/baseRequestReadList.interface';
import { Sequelize } from 'sequelize';
import { parseFilters } from '@/utils/parseFilters';

class MahallelerService {
    public async create(body: IMahalleler): Promise<Model<IMahalleler, IMahalleler>> {
        try {
            const reponse = await MahallelerModel.create(body);
            return reponse;
        } catch (error) {
            console.error('Error in MahallelerService.create:', error);
            throw error;
        }
    }
    public async update(id: number, body: IMahalleler): Promise<Model<IMahalleler, IMahalleler> | null> {
        try {
            // Veriyi güncelleme işlemi
            const [affectedCount, affectedRows] = await MahallelerModel.update(body, {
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
            console.error('Error in MahallelerService.update:', error);
            throw error;
        }
    }

    public async delete(id: number): Promise<Model<IMahalleler, IMahalleler> | null> {
        try {
            // Kaydı silme işlemi
            const deletedRow = await MahallelerModel.findOne({
                where: { id },
            });

            if (!deletedRow) {
                // Eğer kayıtta bir şey bulunamazsa null döndür
                return null;
            }

            // Silme işlemi
            await MahallelerModel.destroy({
                where: { id },
            });

            // Silinen kaydı döndür
            return deletedRow;
        } catch (error) {
            console.error('Error in MahallelerService.delete:', error);
            throw error;
        }
    }

    public async getAll(body: IBaseRequestReadList): Promise<{ data: Model<IMahalleler, IMahalleler>[], page: number, size: number, total: number }> {
        const { page, size, filters } = body
        const filterQuery: any = { ...parseFilters(filters) };
        try {
            const offset = (Math.max(0, page) - 1) * Math.max(1, size); // Sayfa numarasını 1'den başlatır
            const limit = Math.max(1, size);

            // Toplam kayıt sayısını almak
            const total = await MahallelerModel.count({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
            });

            // Verileri sayfalama ve filtreleme ile almak
            const response = await MahallelerModel.findAll({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
                offset,
                limit,
            });


            return { data: response, page, size, total };
        } catch (error) {
            console.error('Error in MahallelerService.getAll:', error);
            throw error;
        }
    }


}

export default MahallelerService;
