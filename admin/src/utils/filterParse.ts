export const filterString = (filters: any) => {
    return Object.entries(filters)
        .map(([key, value]) => `${key}:${value}`)
        .join(',');
}