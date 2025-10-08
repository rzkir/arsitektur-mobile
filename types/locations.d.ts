interface LocationPermissionModalProps {
    visible: boolean;
    onClose: () => void;
    onPermissionGranted: () => void;
}

interface PermissionContextType {
    cameraPermission: boolean | null;
    locationPermission: boolean | null;
    allPermissionsGranted: boolean;
    requestPermissions: () => Promise<void>;
    checkPermissions: () => Promise<void>;
    loading: boolean;
}