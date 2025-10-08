
import {  FC, useCallback, useEffect, useRef, useState, createElement } from "react";
import LightGallery from "lightgallery/react";
import lgVideo from "lightgallery/plugins/video";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import { GalleryItem } from "typings/GalleryItems";


export interface VideoGalleryProps {
    dynamicVideos: GalleryItem[];
}

const VideoGallery: FC<VideoGalleryProps> = ({ dynamicVideos }) => {
    const lightGalleryRef = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [galleryContainer, setGalleryContainer] = useState<HTMLDivElement | null>(null);
    const [showGallery, setShowGallery] = useState(false);

    const onInit = useCallback((detail: any) => {
        if (detail) {
            lightGalleryRef.current = detail.instance;
            lightGalleryRef.current.openGallery();
        }
    }, []);

    useEffect(() => {
        if (containerRef.current) {
            setGalleryContainer(containerRef.current);
        }
        const timer = setTimeout(() => setShowGallery(true), 3000);
        return () => clearTimeout(timer);
    }, []);

    if (!showGallery) {
        return (
            <div ref={containerRef} style={{ height: "800px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span>Loading gallery...</span>
            </div>
        );
    }

    return (
        <div ref={containerRef} style={{ height: "800px" }}>
            <LightGallery
                container={galleryContainer ?? undefined}
                onInit={onInit}
                plugins={[lgThumbnail, lgVideo]}
                closable={false}
                showMaximizeIcon={true}
                slideDelay={400}
                thumbWidth={130}
                thumbHeight={"100px"}
                thumbMargin={6}
                appendSubHtmlTo={".lg-item"}
                dynamic={true}
                dynamicEl={dynamicVideos as any}
                licenseKey="" // empty for dev
                videojs
                videojsOptions={{ muted: false }}
                hash={false}
                elementClassNames={"inline-gallery-container"}
            />
        </div>
    );
};

export default VideoGallery;

