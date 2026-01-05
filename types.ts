
export interface ExtractionResult {
  text: string;
  confidence?: string;
}

export interface ImageState {
  file: File | null;
  previewUrl: string | null;
}
