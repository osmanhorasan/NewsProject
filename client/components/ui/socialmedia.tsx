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
  FaReddit,
  FaWhatsapp,
  FaTelegram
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
    platform: "Whatsapp",
    url: "https://www.linkedin.com",
    icon: FaWhatsapp,
    color: "text-green-700"
  },
  {
    platform: "Telegram",
    url: "https://www.telegram.com",
    icon: FaTelegram,
    color: "text-[#3390ec]"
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
