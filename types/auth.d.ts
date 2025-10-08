//================= Accounts ==================//
interface AuthUser {
    uid: string;
    displayName: string;
    email: string;
    isActive: boolean;
    phoneNumber: string;
    phone?: string; // Firestore field
    isVerified: boolean;
    photoURL: string;
    role: string;
    createdAt: Date;
    updatedAt: Date;
}

type Account = {
    uid: string
    displayName?: string
    photoURL?: string
    role?: string
    phoneNumber?: string
    email?: string
}

//================= AuthContext ==================//
interface AuthContextProps {
    user: AuthUser | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (data: RegisterData) => Promise<boolean>;
    logout: () => Promise<void>;
    forgotPassword: (email: string) => Promise<void>;
    forgotPasswordWithPhone: (phone: string) => Promise<void>;
    changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
    resetPasswordWithPhone: (phone: string, newPassword: string) => Promise<boolean>;
    verifyOTP: (email: string, uid: string, code: string) => Promise<boolean>;
    verifyOTPWithPhone: (phone: string, code: string) => Promise<boolean>;
    resendOTP: (email: string, displayName: string) => Promise<void>;
    resendOTPWithPhone: (phone: string, displayName: string) => Promise<void>;
    sendOTPToCurrentPhone: () => Promise<boolean>;
    verifyCurrentPhoneOTP: (otp: string) => Promise<boolean>;
    changePhoneNumber: (newPhone: string) => Promise<boolean>;
    updateProfilePhoto: (imageUri: string) => Promise<boolean>;
    setUser: React.Dispatch<React.SetStateAction<AuthUser | null>>;
    refreshUser: () => Promise<void>;
}

interface RegisterData {
    email: string;
    password: string;
    displayName: string;
    phone?: string;
}

//================= Signin ==================//
interface InputSigninProps {
    email: string
    password: string
    showPassword: boolean
    errors: { email?: string; password?: string }
    isDark: boolean
    setEmail: (text: string) => void
    setPassword: (text: string) => void
    setShowPassword: (show: boolean) => void
    clearError: (field: string) => void
    handleForgotPassword: () => void
}

//================= Signup ==================//
interface InputSignupProps {
    displayName: string
    email: string
    phone: string
    password: string
    confirmPassword: string
    showPassword: boolean
    setShowPassword: (show: boolean) => void
    showConfirmPassword: boolean
    setShowConfirmPassword: (show: boolean) => void
    errors: {
        displayName?: string
        email?: string
        phone?: string
        password?: string
        confirmPassword?: string
    }
    updateField: (field: keyof SignupFormData, value: string) => void
}

interface SignupFormData {
    displayName: string
    email: string
    phone: string
    password: string
    confirmPassword: string
}

interface SignupErrors {
    [key: string]: string
}