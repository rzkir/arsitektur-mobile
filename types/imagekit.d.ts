interface ImagePickerResult {
    uri: string;
    type: string;
    name: string;
    size: number;
}

interface ImagePickerComponentProps {
    onImageSelected: (image: ImagePickerResult) => void;
    onError?: (error: string) => void;
    children?: React.ReactNode;
    disabled?: boolean;
}