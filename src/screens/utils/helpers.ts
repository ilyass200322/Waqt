
export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

export const calculateProgress = (fulfilled: number, required: number): number => {
    if (required === 0) return 0;
    return Math.min(1, fulfilled / required);
};
