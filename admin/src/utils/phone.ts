export function formatTurkishPhone(number: string) {
    // Tüm rakam olmayan karakterleri kaldır
    let digits = number.replace(/\D/g, "");
  
    // Eğer başında 0 varsa kaldır
    if (digits.startsWith("0")) {
      digits = digits.slice(1);
    }
  
    // Eğer başında ülke kodu (90) varsa kaldır
    if (digits.startsWith("90")) {
      digits = digits.slice(2);
    }
  
    // Eğer 10 hane yoksa, eksik haneleri X ile doldur
    while (digits.length < 10) {
      digits += "X";
    }
  
    // Eğer 10 haneden fazlaysa, ilk 10 haneyi al
    digits = digits.slice(0, 10);
  
    // Formatı uygula
    return `0 (${digits.slice(0, 3)}) ${digits.slice(3, 6)} ${digits.slice(
      6,
      8
    )} ${digits.slice(8)}`;
  }