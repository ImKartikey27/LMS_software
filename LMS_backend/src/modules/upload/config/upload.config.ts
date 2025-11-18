export const UPLOAD_CONFIG = {
  FILE_TYPES: {
    PDF: {
      mimeTypes: ['application/pdf'],
      extensions: ['.pdf'],
      maxSize: 10 * 1024 * 1024, // 10MB in bytes
      folder: 'documents/pdfs',
      description: 'PDF Documents'
    },
    IMAGE: {
      mimeTypes: [
        'image/jpeg',
        'image/jpg', 
        'image/png',
        'image/webp'
      ],
      extensions: ['.jpg', '.jpeg', '.png', '.webp'],
      maxSize: 5 * 1024 * 1024, // 5MB
      folder: 'images',
      description: 'Images'
    },
    DOCUMENT: {
      mimeTypes: [
        'application/pdf',
        'application/msword', // .doc
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' // .docx
      ],
      extensions: ['.pdf', '.doc', '.docx'],
      maxSize: 15 * 1024 * 1024, // 15MB
      folder: 'documents',
      description: 'Documents (PDF, DOC, DOCX)'
    }
  },

  // Use case specific configurations
  USE_CASES: {
    SUBTOPIC_NOTES: {
      type: 'PDF',
      folder: 'subtopics/notes'
    },
    MODULE_IMAGE: {
      type: 'IMAGE',
      folder: 'modules/images'
    },
    READING_IMAGE: {
      type: 'IMAGE',
      folder: 'readings/images'
    },
    USER_AVATAR: {
      type: 'IMAGE',
      folder: 'users/avatars',
      maxSize: 2 * 1024 * 1024, // Override: 2MB for avatars
    },
    QUESTION_IMAGE: {
      type: 'IMAGE',
      folder: 'questions/images'
    },
    OPTION_IMAGE:{
      type: 'IMAGE',
      folder: 'options/images'
    }
  },

  // S3 Configuration
  S3: {
    region: process.env.AWS_REGION || 'us-east-1',
    bucket: process.env.AWS_S3_BUCKET_NAME || 'lms-storage',
    // ACL options: 'private' | 'public-read' | 'public-read-write'
    acl: 'public-read', // Files are publicly accessible
    // Alternative: use 'private' and generate pre-signed URLs for download
  },

  // General settings
  GENERAL: {
    // Default max file size if not specified
    defaultMaxSize: 10 * 1024 * 1024, // 10MB
    
    // Allowed characters in filename
    allowedFilenameChars: /^[a-zA-Z0-9-_. ]+$/,
    
    // Whether to keep original filename (false = use UUID only)
    keepOriginalFilename: true,
    
    // Whether to generate thumbnails for images
    generateThumbnails: false,
    
    // Temporary storage location (before S3 upload)
    tempStoragePath: './temp-uploads',
    
    // Enable file virus scanning (requires additional setup)
    enableVirusScan: false,
  },

  // Error messages
  ERRORS: {
    FILE_TOO_LARGE: 'File size exceeds maximum allowed size',
    INVALID_FILE_TYPE: 'Invalid file type. Only {{allowed}} files are allowed',
    NO_FILE_PROVIDED: 'No file provided',
    UPLOAD_FAILED: 'Failed to upload file to storage',
    INVALID_FILENAME: 'Filename contains invalid characters',
  }
}


