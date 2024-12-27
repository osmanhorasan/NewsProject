import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaYoutube,
  FaPinterest,
  FaSnapchat,
  FaTiktok,
  FaReddit
} from "react-icons/fa"; // React Icons kullanarak sosyal medya ikonları

const socialMediaData = [
  {
    platform: "Facebook",
    url: "https://www.facebook.com",
    icon: FaFacebook,
    color: "text-blue-600"
  },
  {
    platform: "Twitter",
    url: "https://twitter.com",
    icon: FaTwitter,
    color: "text-blue-400"
  },
  {
    platform: "Instagram",
    url: "https://www.instagram.com",
    icon: FaInstagram,
    color: "text-pink-500"
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com",
    icon: FaLinkedin,
    color: "text-blue-700"
  },
  {
    platform: "GitHub",
    url: "https://github.com",
    icon: FaGithub,
    color: "text-gray-400"
  },
  {
    platform: "YouTube",
    url: "https://www.youtube.com",
    icon: FaYoutube,
    color: "text-red-600"
  },
  {
    platform: "Pinterest",
    url: "https://www.pinterest.com",
    icon: FaPinterest,
    color: "text-red-600"
  },
  {
    platform: "Snapchat",
    url: "https://www.snapchat.com",
    icon: FaSnapchat,
    color: "text-yellow-400"
  },
  {
    platform: "TikTok",
    url: "https://www.tiktok.com",
    icon: FaTiktok,
    color: "text-black"
  },
  {
    platform: "Reddit",
    url: "https://www.reddit.com",
    icon: FaReddit,
    color: "text-orange-500"
  }
];

const SocialMedia = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 overflow-auto">
      {socialMediaData.map((social, index) => {
        const Icon = social.icon; // Dinamik olarak ikonu almak
        return (
          <a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.platform}
            className={`${social.color} dark:text-white`}>
            <Icon size={30} />
          </a>
        );
      })}
    </div>
  );
};

export default SocialMedia;
