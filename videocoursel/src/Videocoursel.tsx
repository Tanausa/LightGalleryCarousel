import { createElement, Component, ReactNode } from "react";
import { ListAttributeValue, ListValue } from "mendix";
import VideoGallery from "./components/VideoGallery";
import { GalleryItem } from "typings/GalleryItems";
import "./ui/Videocoursel.css";

export interface VideocourselProps {
    sampleText?: string;
    datasource: ListValue;
    url: ListAttributeValue<string>;
}

export class Videocoursel extends Component<VideocourselProps> {
    render(): ReactNode {
        const { datasource, url } = this.props;
        const items = datasource.items ?? [];

        const dynamicVideos: GalleryItem[] = items
            .map((item, index) => this.getGalleryItem(url.get(item)?.value ?? "", index))
            .filter((v): v is GalleryItem => v !== null);
        return (
            <div className="VideoGalleryWidget" style={{ height: "800px" }}>
                <VideoGallery dynamicVideos={dynamicVideos} />
            </div>
        );
    }

    // Returns thumbnail URL if possible
    private getGalleryItem(url: string, index: number): GalleryItem {
        // YouTube
        const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com.*v=)([^&]+)/);
        if (ytMatch) {
            const youtubeId = ytMatch[1];
            return {
                src: url,
                subHtml: `<h4>YouTube Video ${index + 1}</h4>`,
                subHtmlUrl: "",
                thumb: `https://img.youtube.com/vi/${ytMatch[1]}/mqdefault.jpg`,
                youtubeVideoId: youtubeId,
                type: "youtube"
            };
        }

        // Vimeo
        const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
        if (vimeoMatch) {
            const vimeoId = vimeoMatch[1];
            return {
                src: `https://player.vimeo.com/video/${vimeoId}`,
                subHtml: `<h4>Vimeo Video ${index + 1}</h4>`,
                subHtmlUrl: "",
                thumb: `https://vumbnail.com/${vimeoId}.jpg`,
                vimeoVideoId: vimeoId,
                type: "vimeo"
            };
        }

        // Direct video (mp4/webm/ogg)
        // if (/\.(mp4|webm|ogg|mov)$/i.test(url)) {
        //     return {
        //         src: url,
        //         subHtml: `<h4>Video ${index + 1}</h4>`,
        //         thumb: "https://via.placeholder.com/130x100?text=Video",
        //         type: "video",
        //         source: [
        //             {
        //                 src: url,
        //                 type: "video/mp4"
        //             }
        //         ],
        //         attributes: { preload: false, controls: true }
        //     };
        // }

        // Default fallback
       
        // Fallback: return a placeholder gallery item
    return {
        src: "",
        subHtml: "<h4>No Video</h4>",
        subHtmlUrl: "",
        thumb: "https://via.placeholder.com/130x100?text=No+Video",
        type: "video"
    };
    }
}
