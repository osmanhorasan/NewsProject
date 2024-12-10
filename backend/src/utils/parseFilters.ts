export const parseFilters = (filters: string): Record<string, any> => {
    const filterObj: Record<string, any> = {};  // 'string' anahtarları ve 'any' değerleri kabul eden bir nesne

    const filterPairs = filters.split(',');  // Filtreleri virgülle ayırıyoruz
    filterPairs.forEach(pair => {
        const [key, value] = pair.split(':');  // Her bir filtreyi 'key:value' formatında ayırıyoruz
        filterObj[key] = value;  // Dinamik olarak key-value çiftlerini ekliyoruz
    });

    return filterObj;
}