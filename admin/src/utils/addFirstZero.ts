export const addFirstZero = (phone: string | undefined) => {
  if (!phone) return ""; // Eğer phone boş ya da undefined ise, boş bir string döner

  // Eğer numara 10 karakterse başına '0' ekle
  if (phone.length === 10) {
    phone = "0" + phone;
  }

  // Telefon numarasını formatla
  const cleaned = phone.replace(/\D/g, ""); // Sadece rakamları al
  if (cleaned.length !== 11) return phone; // Eğer 11 haneli değilse, olduğu gibi geri döner

  const areaCode = cleaned.slice(1, 4); // Alan kodu
  const firstPart = cleaned.slice(4, 7); // İlk üç haneli kısım
  const secondPart = cleaned.slice(7, 9); // İkinci iki haneli kısım
  const thirdPart = cleaned.slice(9, 11); // Son iki haneli kısım

  // İstenen formatta döndür
  return `0(${areaCode}) ${firstPart} ${secondPart} ${thirdPart}`;
};
