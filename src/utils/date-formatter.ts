import dayjs from 'dayjs';

export const formatDate = (
    createdAt: string
) => {
    const date = dayjs(createdAt);
    return date.format('D.M.YY HH:mm');
};