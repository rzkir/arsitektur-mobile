//=============== Phone ==================//
const STORAGE_KEYS = {
    RESEND_ATTEMPTS: 'phone_otp_resend_attempts',
    COUNTDOWN_END_TIME: 'phone_otp_countdown_end_time',
    OTP_SENT: 'phone_otp_sent'
};

interface OtpInputProps {
    value: string;
    onChange: (v: string) => void;
    length?: number;
}

interface RenderVerifyProps {
    isDark: boolean;
    user: any;
    otpSent: boolean;
    isSubmitting: boolean;
    loading: boolean;
    otp: string;
    setOtp: (value: string) => void;
    countdown: number;
    newPhone: string;
    step: 'verify-old' | 'input-new';
    setStep: (step: 'verify-old' | 'input-new') => void;
    handleSendOTPToCurrentPhone: () => Promise<void>;
    handleVerifyCurrentPhoneOTP: () => Promise<void>;
    handleResendOTP: () => Promise<void>;
    handlePhoneChange: (text: string) => void;
    handlePhoneNumberChange: () => Promise<void>;
    formatCountdownDisplay: (seconds: number) => string;
}

//=============== Name ==================//
interface UseStateNameReturn {
    displayName: string
    setDisplayName: (name: string) => void
    loading: boolean
    handleSave: () => Promise<void>
}

interface FormFieldsProps {
    displayName: string
    setDisplayName: (name: string) => void
    loading: boolean
    handleSave: () => Promise<void>
}

//=============== Social Media ==================//
interface SocialMediaItem {
    id: string
    name: string
    icon: keyof typeof Ionicons.glyphMap
    url: string
    username: string
    color: string
    description: string
}

interface SocialMediaItemProps {
    item: SocialMediaItem
}

//=============== About ==================//
interface FeatureItem {
    id: string
    title: string
    description: string
    icon: keyof typeof Ionicons.glyphMap
    color: string
}

interface TeamMember {
    id: string
    name: string
    role: string
    description: string
    icon: keyof typeof Ionicons.glyphMap
}

//=============== Faqs ==================//
interface FAQItem {
    id: string
    question: string
    answer: string
    category: string
}

interface FaqsItemProps {
    faq: FAQItem
    isExpanded: boolean
    onToggle: (id: string) => void
    getThemeColor: (colorKey: string) => string
    isDark: boolean
}

interface ContactCtaProps {
    getThemeColor: (colorKey: string) => string
    isDark: boolean
}

