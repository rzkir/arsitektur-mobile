import {
    parseISO,
    isValid,
    differenceInMinutes,
    differenceInHours,
    differenceInDays,
    format,
} from 'date-fns';

import { id } from 'date-fns/locale';

/**
 * Utility function to format dates with relative time for recent posts
 * and full date for older posts using date-fns
 * 
 * @param dateString - ISO date string or formatted date string
 * @returns Formatted date string
 */
export const formatDate = (dateString: string): string => {
    try {
        let date: Date;

        if (dateString.includes('/') && dateString.includes(',')) {
            const match = dateString.match(/(\d+)\/(\d+)\/(\d+),\s*(\d+)\.(\d+)\.(\d+)/);
            if (match) {
                const [, day, month, year, hour, minute, second] = match;
                const isoString = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T${hour.padStart(2, '0')}:${minute.padStart(2, '0')}:${second.padStart(2, '0')}`;
                date = new Date(isoString);
            } else {
                date = new Date(dateString);
            }
        } else {
            date = parseISO(dateString) || new Date(dateString);
        }

        if (!isValid(date)) return dateString;

        const now = new Date();
        const diffInDays = differenceInDays(now, date);

        if (diffInDays < 1) {
            const diffInMinutes = differenceInMinutes(now, date);
            const diffInHours = differenceInHours(now, date);

            if (diffInMinutes < 1) return 'Baru saja';
            if (diffInMinutes < 60) return `${diffInMinutes} menit yang lalu`;
            return `${diffInHours} jam yang lalu`;
        }

        return format(date, 'd MMMM yyyy HH:mm', { locale: id });

    } catch {
        return dateString;
    }
};
