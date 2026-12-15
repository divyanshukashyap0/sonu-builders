import React, { useState } from 'react';
import YouTubeBackground from './YouTubeBackground';
import { Play } from 'lucide-react';
import { useCompanyData } from '../../hooks/useCompanyData';
import logo from '../../logo.png';
import { getOptimizedImageUrl } from '../../utils/performance';
import LazyImage from './LazyImage';

interface MediaRendererProps {
  src: string;
  alt?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  showPlayIcon?: boolean;
  objectFit?: 'cover' | 'contain';
  width?: number;
}

const MediaRenderer: React.FC<MediaRendererProps> = ({
  src,
  alt = "",
  className = "",
  loading = 'lazy',
  showPlayIcon = false,
  objectFit = 'cover',
  width
}) => {
  const isYoutube = src.includes('youtube.com') || src.includes('youtu.be');
  const [fallbackSrc, setFallbackSrc] = useState<string | null>(null);

  const { watermarkLogo } = useCompanyData();

  // Apply watermark to Cloudinary images
  const getWatermarkedUrl = (url: string) => {
    if (!url) return 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80';

    const isCloudinary = url.includes('cloudinary.com');
    // If it's a Cloudinary URL and we have a watermark public ID set in Firestore
    if (isCloudinary && watermarkLogo && watermarkLogo.length > 2) {
      // Avoid recursive watermarking or watermarking the logo itself
      if (url.includes(watermarkLogo) || url.includes('website_watermark_logo')) return url;

      let publicId = watermarkLogo;

      // Extract public ID if watermarkLogo is a full URL
      if (watermarkLogo.includes('/upload/')) {
        const parts = watermarkLogo.split('/upload/');
        if (parts.length > 1) {
          // Remove version if present (e.g., v1777980625/)
          let pathPart = parts[1].replace(/^v\d+\//, '');
          // Remove file extension (e.g., .png)
          pathPart = pathPart.replace(/\.[^/.]+$/, "");
          publicId = pathPart;
        }
      }

      // Format the public ID for Cloudinary layer (replace / with :)
      const formattedPublicId = publicId.replace(/\//g, ':');
      const watermarkTransform = `l_${formattedPublicId},o_50,g_south_east,w_150,x_20,y_20/`;
      
      if (url.includes('/upload/')) {
        return url.replace('/upload/', `/upload/${watermarkTransform}`);
      }
    }
    return url;
  };

  const optimizedSrc = isYoutube ? src : getOptimizedImageUrl(src, width || 800);
  const finalSrc = isYoutube ? src : getWatermarkedUrl(optimizedSrc);
  const isAutoHeight = /\bh-auto\b/.test(className);
  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  if (isYoutube) {
    return (
      <div className={`relative ${className} ${isAutoHeight ? 'aspect-video' : ''} overflow-hidden bg-black`}>
        <YouTubeBackground videoUrl={src} overlayOpacity={0} />
        {showPlayIcon && (
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white">
              <Play className="w-8 h-8 fill-current" />
            </div>
          </div>
        )}
      </div>
    );
  }

  const isActuallyVideo = src.match(/\.(mp4|webm|ogg|mov)$|video\/upload/i);

  return (
    <div className={`relative overflow-hidden group/media ${className}`}>
      {isActuallyVideo ? (
        <video
          src={src}
          className={`w-full ${isAutoHeight ? 'h-auto block' : 'h-full'} ${fitClass}`}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <LazyImage
          src={fallbackSrc || finalSrc}
          alt={alt}
          priority={loading === 'eager'}
          objectFit={objectFit}
          rootMargin="800px 0px"
          className={`w-full ${isAutoHeight ? 'h-auto block' : 'h-full'}`}
          onError={() => {
            if (finalSrc.includes('/upload/l_')) {
              setFallbackSrc(finalSrc.replace(/\/upload\/l_[^/]+\//, '/upload/'));
            } else if (!fallbackSrc && src !== finalSrc) {
              setFallbackSrc(src);
            }
          }}
        />
      )}

      {/* Local Watermark Overlay Fallback (For non-Cloudinary or as double-check) */}
      {/* Hide if already watermarked via Cloudinary or if the image itself is a branding asset */}
      {!finalSrc.includes('/upload/l_') && !src.includes('branding') && !src.includes('logo') && (
        <div className="absolute bottom-3 right-3 pointer-events-none opacity-80 select-none z-10 w-12 md:w-20">
          <img
            src={logo}
            alt="Styled Spaces"
            className="w-full h-auto"
          />
        </div>
      )}

      {/* Video Play Overlay */}
      {showPlayIcon && isActuallyVideo && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover/media:bg-black/40 transition-colors">
          <div className="w-16 h-16 rounded-full bg-luxury-gold/80 flex items-center justify-center text-white shadow-glow-gold backdrop-blur-sm transform group-hover/media:scale-110 transition-transform">
            <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaRenderer;
