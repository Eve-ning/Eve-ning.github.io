import { HeroImage } from "@/types/heroImage";

export const HERO_IMAGES: HeroImage[] = [
    { description: "Singapore, Wheelock Place", src: "wheelock.jpg" },
    {
        description: "Sailor's 110th Anniversary Pen, Kurogane",
        src: "kurogane.jpg",
    },
    { description: "Singapore, Hafary Gallery", src: "hafary (1).jpg" },
    { description: "Singapore, Hafary Gallery", src: "hafary (2).jpg" },
    { description: "Singapore, Hafary Gallery", src: "hafary (3).jpg" },
    { description: "Singapore, Hafary Gallery", src: "hafary (4).jpg" },
    { description: "Singapore, Hafary Gallery", src: "hafary (5).jpg" },
    { description: "Singapore, Near Kallang Wave", src: "kallang (1).jpg" },
    { description: "Singapore, Near Kallang Wave", src: "kallang (2).jpg" },
    { description: "Singapore, Near Kallang Wave", src: "kallang (3).jpg" },
    { description: "Singapore, Near Kallang Wave", src: "kallang (4).jpg" },
    { description: "Singapore, Near Kallang Wave", src: "kallang (5).jpg" },
    { description: "Singapore, NTU", src: "ntu.jpg" },
    { description: "Singapore, The Star Vista", src: "star vista.jpg" },
    { description: "My Cat, Mao Mao", src: "cat (1).jpg" },
    { description: "My Cat, Mao Mao", src: "cat (2).jpg" },
];

export function getRandomHeroImage(): HeroImage & { src: string } {
    const image = HERO_IMAGES[Math.floor(Math.random() * HERO_IMAGES.length)];
    return {
        description: image.description,
        src: require("@/assets/backgrounds/" + image.src),
    };
}
