interface MediaAttributes {
  url: string;
  alternativeText?: string | null;
  name?: string;
}

export interface ModelSlide {
  id?: number;
  Title?: string | null;
  Area?: string | null;
  Bedrooms?: string | null;
  Image: { data: { attributes: MediaAttributes } | null };
  Brochure?: { data: { attributes: MediaAttributes } | null };
}

export interface ModelsGalleryProps {
  Title?: string | null;
  Models?: ModelSlide[];
}

export type GalleryStyle = "classic" | "models";
