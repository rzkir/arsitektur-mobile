/**
 * Format phone number for display
 * @param phone - Raw phone number string
 * @returns Formatted phone number string
 */
export const formatPhoneDisplay = (phone: string): string => {
    if (!phone) return '';

    const cleaned = phone.replace(/\D/g, '');

    // Indonesian format (+62)
    if (cleaned.startsWith('62')) {
        const countryCode = cleaned.slice(0, 2);
        const area = cleaned.slice(2, 5);
        const first = cleaned.slice(5, 9);
        const second = cleaned.slice(9);

        return `+${countryCode} ${area} ${first} ${second}`.trim();
    }

    // Default format for other numbers
    return phone;
};

/**
 * Format phone number for input (with dashes)
 * @param text - Input text
 * @returns Formatted input string
 */
export const formatPhoneInput = (text: string): string => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length <= 4) return cleaned;
    if (cleaned.length <= 8) return `${cleaned.slice(0, 4)}-${cleaned.slice(4)}`;
    if (cleaned.length <= 12) return `${cleaned.slice(0, 4)}-${cleaned.slice(4, 8)}-${cleaned.slice(8)}`;
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4, 8)}-${cleaned.slice(8, 12)}`;
};

/**
 * Clean and format phone number for API calls
 * @param phone - Raw phone number string
 * @returns Cleaned phone number (digits only, with 62 prefix for Indonesian numbers)
 */
export const formatPhoneForAPI = (phone: string): string => {
    let cleaned = phone.replace(/\D/g, '');

    // Convert Indonesian local format (08xx) to international (628xx)
    if (cleaned.startsWith('0')) {
        cleaned = '62' + cleaned.slice(1);
    }

    return cleaned;
};
