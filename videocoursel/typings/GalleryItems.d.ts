
export interface GalleryItem {
    src?: string;
    subHtml: string;
    subHtmlUrl: string;
    thumb?: string;
    vimeoVideoId?: string;
    youtubeVideoId? : string;
    type?: "youtube" | "vimeo" | "video" | "image"; // Optional type for LightGallery plugin
}