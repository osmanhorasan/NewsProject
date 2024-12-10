import IlcelerModel from '@/resources/ilceler/ilceler.model';
import IIlceler from '@/resources/ilceler/ilceler.interface';
import { Model } from 'sequelize';
import IBaseRequestReadList from '@/utils/interfaces/base/baseRequestReadList.interface';
import { parseFilters } from '@/utils/parseFilters';

class IlcelerService {
    public async create(body: IIlceler): Promise<Model<IIlceler, IIlceler>> {
        try {
            const reponse = await IlcelerModel.create(body);
            return reponse;
        } catch (error) {
            console.error('Error in IlcelerService.create:', error);
            throw error;
        }
    }
    public async update(id: number, body: IIlceler): Promise<Model<IIlceler, IIlceler> | null> {
        try {
            // Veriyi güncelleme işlemi
            const [affectedCount, affectedRows] = await IlcelerModel.update(body, {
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
            console.error('Error in IlcelerService.update:', error);
            throw error;
        }
    }

    public async delete(id: number): Promise<Model<IIlceler, IIlceler> | null> {
        try {
            // Kaydı silme işlemi
            const deletedRow = await IlcelerModel.findOne({
                where: { id },
            });

            if (!deletedRow) {
                // Eğer kayıtta bir şey bulunamazsa null döndür
                return null;
            }

            // Silme işlemi
            await IlcelerModel.destroy({
                where: { id },
            });

            // Silinen kaydı döndür
            return deletedRow;
        } catch (error) {
            console.error('Error in IlcelerService.delete:', error);
            throw error;
        }
    }

    public async getAll(body: IBaseRequestReadList): Promise<{ data: Model<IIlceler, IIlceler>[], page: number, size: number, total: number }> {
        const { page, size, filters } = body
        const filterQuery: any = { ...parseFilters(filters) };
        try {
            const offset = (Math.max(0, page) - 1) * Math.max(1, size); // Sayfa numarasını 1'den başlatır
            const limit = Math.max(1, size);

            // Toplam kayıt sayısını almak
            const total = await IlcelerModel.count({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
            });

            // Verileri sayfalama ve filtreleme ile almak
            const response = await IlcelerModel.findAll({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
                offset,
                limit,
            });


            return { data: response, page, size, total };
        } catch (error) {
            console.error('Error in IlcelerService.getAll:', error);
            throw error;
        }
    }


}

export default IlcelerService;
