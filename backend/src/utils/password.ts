import bcrypt from 'bcrypt';

// Şifreyi doğrulayan genel fonksiyon
export const isValidPassword = async (plainTextPassword: string, hashedPassword: string): Promise<Error | boolean> => {    
  return await bcrypt.compare(plainTextPassword, hashedPassword);
};