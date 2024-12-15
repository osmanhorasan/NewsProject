import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

import IBaseStatus from '@/utils/interfaces/base/baseStatus.interface';

// Multer konfigürasyonu
const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        const dir = path.join(__dirname, '../../upload');
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        callback(null, dir);
    },
    filename: (req, file, callback) => {
        const uniqueSuffix = uuidv4();
        const extension = path.extname(file.originalname);
        const baseName = path.basename(file.originalname, extension);
        const uniqueName = `${baseName}-${uniqueSuffix}${extension}`;
        callback(null, uniqueName);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 } // Maksimum dosya boyutu: 10MB
}).array('files', 12); // En fazla 12 dosya yükleme

class UploadService {
    // Dosya yükleme işlemi
    public uploadFiles(req: any, res: any, next: any): void {
        upload(req, res, (err) => {
            if (err) {
                console.error('Upload Error:', err);
                return res.status(500).json({ message: 'An error occurred while uploading files.', error: err.message });
            }

            // Dosya isimlerini döndür
            const fileNames = (req.files as Express.Multer.File[]).map(file => path.basename(file.path));
            res.status(200).json(fileNames);
        });
    }

    // Çoklu dosya silme işlemi
    public deleteFiles(req: any, res: any): void {
        const { filePaths } = req.body; // Silinecek dosyaların yolları

        if (!filePaths || !Array.isArray(filePaths) || filePaths.length === 0) {
            return res.status(400).json({ message: 'File paths are required and should be an array.' });
        }

        const errors: string[] = [];
        const successes: string[] = [];

        filePaths.forEach((filePath: string) => {
            const fileToDelete = path.join(__dirname, '../../../dist/upload', filePath);

            fs.unlink(fileToDelete, (err) => {
                if (err) {
                    console.error(`Delete Error for ${filePath}:`, err);
                    errors.push(`Failed to delete ${filePath}: ${err.message}`);
                } else {
                    successes.push(`Successfully deleted ${filePath}`);
                }

                // Tüm dosyalar işlendikten sonra yanıt gönder
                if (successes.length + errors.length === filePaths.length) {

                    // {
                    //     message: errors.length > 0 ? 'Some files could not be deleted.' : 'All files deleted successfully.',
                    //     errors,
                    //     successes
                    // }
                    const response: IBaseStatus = {
                        status: errors.length > 0 ? 'failed' : 'success',
                        isOk: errors.length > 0 ? false : true,
                        errorMessages: [
                            {
                                type: errors.length > 0 ? 'Error' : 'Info',
                                messages: [
                                    errors.length > 0 ? 'Some files could not be deleted.' : 'All files deleted successfully.'
                                ]
                            }
                        ]
                    }
                    res.status(errors.length > 0 ? 500 : 200).json(response);
                }
            });
        });
    }

    // Dosyayı güncelleme işlemi
    public async updateFiles(req: any, res: any): Promise<void> {
        const { oldFilePaths } = req.body; // Silinecek eski dosyaların yolları
        const newFiles = req.files as Express.Multer.File[]; // Yeni dosyalar

        try {
            // Eski dosyaları sil
            if (oldFilePaths && oldFilePaths.length > 0) {
                oldFilePaths.forEach((filePath: string) => {
                    const fileToDelete = path.join(__dirname, '../../../dist/upload', filePath);
                    try {
                        fs.unlinkSync(fileToDelete);
                    } catch (error) {
                        console.error(`Delete Error for ${filePath}:`, error);
                    }
                });
            }

            // Yeni dosyaları yükle
            const fileNames = newFiles.map(file => path.basename(file.path));
            res.status(200).json(fileNames);

        } catch (error: any) {
            console.error('Update Error:', error);
            res.status(500).json({ message: 'An error occurred while updating files.', error: error.message });
        }
    }
}

export default UploadService;
