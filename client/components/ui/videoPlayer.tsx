import React from "react";

const VideoPlayer = ({
  videoUrl,
  className
}: {
  videoUrl: string;
  className?: string;
}) => {
  // YouTube URL kontrolü
  const isYouTube =
    videoUrl.includes("youtube.com") || videoUrl.includes("youtu.be");

  // Vimeo URL kontrolü
  const isVimeo = videoUrl.includes("vimeo.com");

  // Dailymotion URL kontrolü
  const isDailymotion = videoUrl.includes("dailymotion.com");

  // Twitch URL kontrolü
  const isTwitch = videoUrl.includes("twitch.tv");

  // Normal video URL'si (MP4, WebM, OGG)
  const isNormalVideo = videoUrl.match(/\.(mp4|webm|ogg)$/i);

  // YouTube embed URL'si oluşturma
  const getYouTubeEmbedUrl = url => {
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  // Vimeo embed URL'si oluşturma
  const getVimeoEmbedUrl = url => {
    const videoId = url.split("/")[3];
    return `https://player.vimeo.com/video/${videoId}`;
  };

  // Dailymotion embed URL'si oluşturma
  const getDailymotionEmbedUrl = url => {
    const videoId = url.split("/video/")[1]?.split("_")[0];
    return `https://www.dailymotion.com/embed/video/${videoId}`;
  };

  // Twitch embed URL'si oluşturma
  const getTwitchEmbedUrl = url => {
    const videoId = url.split("/videos/")[1];
    return `https://player.twitch.tv/?video=${videoId}&autoplay=false`;
  };

  return (
    <div className="video-player mx-auto overflow-hidden rounded-md">
      {/* YouTube */}
      {isYouTube && (
        <iframe
          className={`${className}`}
          src={getYouTubeEmbedUrl(videoUrl)}
          frameBorder="0"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen></iframe>
      )}

      {/* Vimeo */}
      {isVimeo && (
        <iframe
          className={`${className}`}
          src={getVimeoEmbedUrl(videoUrl)}
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen></iframe>
      )}

      {/* Dailymotion */}
      {isDailymotion && (
        <iframe
          className={`${className}`}
          src={getDailymotionEmbedUrl(videoUrl)}
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen></iframe>
      )}

      {/* Twitch */}
      {isTwitch && (
        <iframe
          className={`${className}`}
          src={getTwitchEmbedUrl(videoUrl)}
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen></iframe>
      )}

      {/* Normal video dosyası (MP4, WebM, Ogg) */}
      {isNormalVideo && (
        <video className={`${className}`} controls>
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* Desteklenmeyen platform */}
      {!isYouTube &&
        !isVimeo &&
        !isDailymotion &&
        !isTwitch &&
        !isNormalVideo && <p>Video platformu desteklenmiyor</p>}
    </div>
  );
};

export default VideoPlayer;
