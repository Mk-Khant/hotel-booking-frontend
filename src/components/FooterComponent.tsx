import { GrCloud } from "react-icons/gr";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

export default function FooterComponent() {
  return (
    <footer className="bg-base-100 text-base-content py-6 px-6 
                       flex flex-col sm:flex-row items-center justify-between 
                       gap-6 border-t-2 border-blue-500 h-[100px] overflow-hidden flex-shrink-0">
      <aside className="flex items-center gap-4">
        <GrCloud
          color="#3b82f6"
          size={30}
          className="hover:scale-105 transition-transform duration-300"
        />
        <p className="text-sm font-medium tracking-wide">
          Copyright © {new Date().getFullYear()} - All Rights Reserved
        </p>
      </aside>

      <nav className="flex gap-6">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-blue-600 transition-colors duration-300"
        >
          <FaFacebookF size={20} />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-sky-500 transition-colors duration-300"
        >
          <FaTwitter size={20} />
        </a>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-red-500 transition-colors duration-300"
        >
          <FaYoutube size={20} />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-pink-500 transition-colors duration-300"
        >
          <FaInstagram size={20} />
        </a>
      </nav>
    </footer>
  );
}
