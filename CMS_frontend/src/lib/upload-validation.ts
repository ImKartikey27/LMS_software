// Upload validation configuration matching backend constraints

export const UPLOAD_CONFIG = {
  IMAGE: {
    mimeTypes: ["image/jpeg", "image/jpg", "image/png", "image/webp"],
    extensions: [".jpg", ".jpeg", ".png", ".webp"],
    maxSize: 5 * 1024 * 1024, // 5MB
    description: "Images (JPG, PNG, WebP)",
  },
  PDF: {
    mimeTypes: ["application/pdf"],
    extensions: [".pdf"],
    maxSize: 10 * 1024 * 1024, // 10MB
    description: "PDF Documents",
  },
};

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: File): ValidationResult {
  const config = UPLOAD_CONFIG.IMAGE;

  // Check file type
  if (!config.mimeTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type. Only ${config.description} are allowed.`,
    };
  }

  // Check file size
  if (file.size > config.maxSize) {
    const maxSizeMB = config.maxSize / (1024 * 1024);
    return {
      valid: false,
      error: `File size exceeds maximum allowed size of ${maxSizeMB}MB.`,
    };
  }

  return { valid: true };
}

export function validatePDFFile(file: File): ValidationResult {
  const config = UPLOAD_CONFIG.PDF;

  // Check file type
  if (!config.mimeTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type. Only ${config.description} are allowed.`,
    };
  }

  // Check file size
  if (file.size > config.maxSize) {
    const maxSizeMB = config.maxSize / (1024 * 1024);
    return {
      valid: false,
      error: `File size exceeds maximum allowed size of ${maxSizeMB}MB.`,
    };
  }

  return { valid: true };
}

// Helper to format file size for display
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}
