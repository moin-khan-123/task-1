import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram, FaMapMarkerAlt, FaEnvelope, FaPhone } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-screen-xl mx-auto px-6 py-12 md:py-16 lg:py-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-16">
          {/* Logo + Socials */}
          <div>
            <h2 className="font-bold text-2xl md:text-3xl mb-6">Business Logo</h2>
            <div className="flex space-x-6">
              <a href="#" className="text-black hover:text-gray-700">
                <FaFacebookF size={20} />
              </a>
              <a href="#" className="text-black hover:text-gray-700">
                <FaLinkedinIn size={20} />
              </a>
              <a href="#" className="text-black hover:text-gray-700">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-black hover:text-gray-700">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-3 text-base text-gray-800">
              <li><a href="#">Plumbing</a></li>
              <li><a href="#">Drainage</a></li>
              <li><a href="#">Bathrooms</a></li>
              <li><a href="#">Commercial</a></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Useful Links</h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-base text-gray-800">
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Customer</a></li>
              <li><a href="#">Updates</a></li>
              <li><a href="#">Locations</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Rates</a></li>
              <li className="col-span-2"><a href="#">Sitemap</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-4 text-base">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-black" size={16} />
                <span className="font-semibold text-gray-800">
                  1 Sail Street, London, SE11 6NQ
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-black" size={16} />
                <span className="font-semibold text-gray-800">
                  enquiries@PlumbingPros.com
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-black" size={16} />
                <span className="font-semibold text-gray-800">
                  020 4527 6474
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 md:mt-16 flex flex-col sm:flex-row justify-between items-center text-sm md:text-base text-gray-500 pt-10 md:pt-8">
          <p>© Plumbing Pros. All Rights Reserved</p>
          <p>Website by IH Adventure And Creative</p>
        </div>
      </div>
    </footer>
  );
}
