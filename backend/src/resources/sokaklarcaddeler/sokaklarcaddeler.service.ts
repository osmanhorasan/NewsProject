import SokaklarcaddelerModel from '@/resources/sokaklarcaddeler/sokaklarcaddeler.model';
import ISokaklarcaddeler from '@/resources/sokaklarcaddeler/sokaklarcaddeler.interface';
import { Model } from 'sequelize';
import IBaseRequestReadList from '@/utils/interfaces/base/baseRequestReadList.interface';
import { Sequelize } from 'sequelize';
import { parseFilters } from '@/utils/parseFilters';

class SokaklarcaddelerService {
    public async create(body: ISokaklarcaddeler): Promise<Model<ISokaklarcaddeler, ISokaklarcaddeler>> {
        try {
            const reponse = await SokaklarcaddelerModel.create(body);
            return reponse;
        } catch (error) {
            console.error('Error in SokaklarcaddelerService.create:', error);
            throw error;
        }
    }
    public async update(id: number, body: ISokaklarcaddeler): Promise<Model<ISokaklarcaddeler, ISokaklarcaddeler> | null> {
        try {
            // Veriyi güncelleme işlemi
            const [affectedCount, affectedRows] = await SokaklarcaddelerModel.update(body, {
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
            console.error('Error in SokaklarcaddelerService.update:', error);
            throw error;
        }
    }

    public async delete(id: number): Promise<Model<ISokaklarcaddeler, ISokaklarcaddeler> | null> {
        try {
            // Kaydı silme işlemi
            const deletedRow = await SokaklarcaddelerModel.findOne({
                where: { id },
            });

            if (!deletedRow) {
                // Eğer kayıtta bir şey bulunamazsa null döndür
                return null;
            }

            // Silme işlemi
            await SokaklarcaddelerModel.destroy({
                where: { id },
            });

            // Silinen kaydı döndür
            return deletedRow;
        } catch (error) {
            console.error('Error in SokaklarcaddelerService.delete:', error);
            throw error;
        }
    }

    public async getAll(body: IBaseRequestReadList): Promise<{ data: Model<ISokaklarcaddeler, ISokaklarcaddeler>[], page: number, size: number, total: number }> {
        const { page, size, filters } = body;
        const filterQuery: any = { ...parseFilters(filters) };
        try {
            const offset = (Math.max(0, page) - 1) * Math.max(1, size); // Sayfa numarasını 1'den başlatır
            const limit = Math.max(1, size);

            // Toplam kayıt sayısını almak
            const total = await SokaklarcaddelerModel.count({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
            });

            // Verileri sayfalama ve filtreleme ile almak
            const response = await SokaklarcaddelerModel.findAll({
                where: filterQuery,  // Filtre stringini burada kullanıyoruz
                offset,
                limit,
            });


            return { data: response, page, size, total };
        } catch (error) {
            console.error('Error in SokaklarcaddelerService.getAll:', error);
            throw error;
        }
    }


}

export default SokaklarcaddelerService;
