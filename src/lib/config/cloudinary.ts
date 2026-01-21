// lib/cloudinary.ts

// Fixed Cloudinary configuration - using hardcoded values to avoid process.env issues
export const CLOUDINARY_CONFIG = {
  cloudName: 'dwsrcpjv3',
  uploadPreset: 'services images',
  apiUrl: 'https://api.cloudinary.com/v1_1/dwsrcpjv3/image/upload',
} as const;

// Alternative: Safe environment variable access for both client and server
// This works in both environments
function getCloudinaryConfig() {
  // Client-side access (browser)
  if (typeof window !== 'undefined') {
    return {
      cloudName: (window as any).ENV?.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dwsrcpjv3',
      uploadPreset: (window as any).ENV?.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'services images',
      apiUrl: `https://api.cloudinary.com/v1_1/${(window as any).ENV?.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dwsrcpjv3'}/image/upload`,
    };
  }
  
  // Server-side access (Node.js)
  return {
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dwsrcpjv3',
    uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'services images',
    apiUrl: `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dwsrcpjv3'}/image/upload`,
  };
}

// Use the function if you want dynamic config, or use the constant for simplicity
// export const CLOUDINARY_CONFIG = getCloudinaryConfig();

export interface CloudinaryUploadResponse {
  asset_id: string;
  public_id: string;
  version: number;
  version_id: string;
  signature: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  tags: string[];
  pages: number;
  bytes: number;
  type: string;
  etag: string;
  placeholder: boolean;
  url: string;
  secure_url: string;
  folder: string;
  original_filename: string;
  api_key: string;
}

export async function uploadToCloudinary(
  file: File, 
  options?: {
    folder?: string;
    tags?: string[];
    publicId?: string;
    context?: Record<string, string>;
  }
): Promise<CloudinaryUploadResponse> {
  const config = CLOUDINARY_CONFIG; // Or use getCloudinaryConfig() if using dynamic config
  
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', config.uploadPreset);
  
  if (options?.folder) {
    formData.append('folder', options.folder);
  }
  
  if (options?.tags && options.tags.length > 0) {
    formData.append('tags', options.tags.join(','));
  }
  
  if (options?.publicId) {
    formData.append('public_id', options.publicId);
  }
  
  if (options?.context) {
    const contextString = Object.entries(options.context)
      .map(([key, value]) => `${key}=${value}`)
      .join('|');
    formData.append('context', contextString);
  }

  const response = await fetch(config.apiUrl, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Cloudinary upload failed: ${response.status} - ${errorText}`);
  }

  return response.json();
}

// Generate Cloudinary URL with transformations
export function getCloudinaryUrl(
  publicId: string,
  transformations?: string[]
): string {
  const config = CLOUDINARY_CONFIG; // Or use getCloudinaryConfig() if using dynamic config
  let url = `https://res.cloudinary.com/${config.cloudName}/image/upload`;
  
  if (transformations && transformations.length > 0) {
    url += `/${transformations.join(',')}`;
  }
  
  url += `/${publicId}`;
  return url;
}

// Extract public ID from Cloudinary URL
export function extractPublicIdFromUrl(url: string): string | null {
  const regex = /\/upload\/(?:v\d+\/)?(.+)$/;
  const match = url.match(regex);
  return match ? match[1].split('.')[0] : null;
}

// Helper function to create thumbnail URL
export function getThumbnailUrl(
  publicId: string,
  width: number = 300,
  height: number = 300
): string {
  return getCloudinaryUrl(publicId, [
    `c_fill`,
    `w_${width}`,
    `h_${height}`,
    `q_auto:good`
  ]);
}

// Helper function to create optimized image URL
export function getOptimizedImageUrl(
  publicId: string,
  width?: number,
  height?: number,
  quality: number = 85
): string {
  const transformations: string[] = [];
  
  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  
  transformations.push(`q_${quality}`, 'f_auto', 'c_limit');
  
  return getCloudinaryUrl(publicId, transformations);
}

// Helper to get image dimensions from Cloudinary URL
export function getImageDimensions(url: string): { width: number; height: number } | null {
  try {
    const regex = /\/upload\/(?:.*\/)?w_(\d+),h_(\d+)\//;
    const match = url.match(regex);
    
    if (match) {
      return {
        width: parseInt(match[1], 10),
        height: parseInt(match[2], 10),
      };
    }
    
    return null;
  } catch {
    return null;
  }
}

// Type-safe upload response validator
export function isValidCloudinaryResponse(data: any): data is CloudinaryUploadResponse {
  return (
    data &&
    typeof data === 'object' &&
    typeof data.secure_url === 'string' &&
    typeof data.public_id === 'string' &&
    typeof data.asset_id === 'string'
  );
}

// Helper to upload multiple files
export async function uploadMultipleToCloudinary(
  files: File[],
  options?: {
    folder?: string;
    tags?: string[];
    context?: Record<string, string>;
    onProgress?: (progress: number) => void;
  }
): Promise<CloudinaryUploadResponse[]> {
  const totalFiles = files.length;
  const results: CloudinaryUploadResponse[] = [];
  
  for (let i = 0; i < totalFiles; i++) {
    try {
      const result = await uploadToCloudinary(files[i], options);
      results.push(result);
      
      // Update progress if callback provided
      if (options?.onProgress) {
        const progress = Math.round(((i + 1) / totalFiles) * 100);
        options.onProgress(progress);
      }
    } catch (error) {
      console.error(`Failed to upload file ${files[i].name}:`, error);
      throw error;
    }
  }
  
  return results;
}

// Generate Cloudinary video URL (if you need video support later)
export function getCloudinaryVideoUrl(
  publicId: string,
  transformations?: string[]
): string {
  const config = CLOUDINARY_CONFIG;
  let url = `https://res.cloudinary.com/${config.cloudName}/video/upload`;
  
  if (transformations && transformations.length > 0) {
    url += `/${transformations.join(',')}`;
  }
  
  url += `/${publicId}`;
  return url;
}