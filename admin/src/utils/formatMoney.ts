export function formatMoney(amount: number | string): string {
  // Sayıyı virgülden sonra iki basamakla formatla
  const formatted = Number(amount).toFixed(2);

  // Sayıyı nokta ve virgülle ayır
  const [lira, kurus] = formatted.split(".");

  // Lira kısmını binlik ayırıcıyla formatla
  const formattedLira = lira.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  // Formatlı lira ve kuruş kısmını birleştir ve TL sembolü ekle
  return `${formattedLira},${kurus} ₺`;
}

export const formatMoney2 = (amount: number | string) => {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};
