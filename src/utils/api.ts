const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface FormField {
  _id: string;
  section: string;
  sectionLabel: string;
  label: string;
  fieldKey: string;
  fieldType: string;
  options?: string[];
  placeholder: string;
  required: boolean;
  order: number;
  visibleTo: string[];
  isActive: boolean;
  isSystemField: boolean;
  helpText?: string;
  validation?: {
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface FormSection {
  _id: string;
  sectionKey: string;
  sectionLabel: string;
  sectionDescription: string;
  order: number;
  stepNumber: number;
  isActive: boolean;
  visibleTo: string[];
  fields: FormField[];
}

export interface FormConfigResponse {
  success: boolean;
  data: FormSection[];
}

class ApiClient {
  private getAuthToken(): string | null {
    return localStorage.getItem('agentToken') || localStorage.getItem('employeeToken');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getAuthToken();
    
    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string>),
    };

    // Only add Content-Type for non-FormData requests
    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      const error: any = new Error(data.message || 'Request failed');
      error.missingFields = data.missingFields;
      error.errors = data.errors;
      throw error;
    }

    return data;
  }

  // Form Configuration API
  async getFormConfig(visibleTo?: string): Promise<FormConfigResponse> {
    const queryString = visibleTo ? `?visibleTo=${visibleTo}` : '';
    return this.request<FormConfigResponse>(`/api/form/config${queryString}`);
  }

  // Vendor Registration API
  async registerVendor(formData: FormData): Promise<any> {
    return this.request('/api/vendors/register', {
      method: 'POST',
      body: formData,
    });
  }

  // Cloudinary Upload (for voice recordings)
  async uploadToCloudinary(file: Blob, resourceType: 'image' | 'video' | 'raw' = 'raw'): Promise<string> {
    const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`;
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
    formData.append('folder', 'foodzippy/voice-notes');

    const response = await fetch(cloudinaryUrl, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'Upload failed');
    }

    return data.secure_url;
  }
}

export const api = new ApiClient();
