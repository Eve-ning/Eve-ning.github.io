import galleryEntries from "@/content/gallery.json";
import type {HeroImage} from "@/types/heroImage";

interface GalleryEntry extends HeroImage {
    filename: string;
}

const galleryAssets = import.meta.glob<string>(
    "../../assets/gallery/*.{jpg,jpeg,png,webp}",
    {eager: true, import: "default", query: "?url"},
);

export const GALLERY_IMAGES: (HeroImage & { src: string })[] =
    (galleryEntries as GalleryEntry[]).map(({filename, description}) => {
        const src = galleryAssets[`../../assets/gallery/${filename}`];
        if (!src) {
            throw new Error(`Gallery image "${filename}" is missing from src/assets/gallery.`);
        }

        return {description, src};
    });
