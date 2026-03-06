export default function Footer() {
  return (
    <footer className="bg-[#6f1d3a] text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 md:px-10 lg:px-16">
        
        <div className="grid gap-10 md:grid-cols-3">
          
          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold">Balika</h3>
            <p className="mt-4 text-sm text-rose-100 leading-6">
              A boutique celebrating Indian textiles, elegant sarees, and
              timeless craftsmanship designed for women who value grace and
              individuality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-rose-200">
              Quick Links
            </h4>

            <div className="mt-4 flex flex-col gap-2 text-sm text-rose-100">
              <a href="/" className="hover:text-white">Home</a>
              <a href="#collections" className="hover:text-white">Collections</a>
              <a href="#story" className="hover:text-white">About</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-rose-200">
              Contact
            </h4>

            <div className="mt-4 text-sm text-rose-100 space-y-2">
              <p>📞 9818538461</p>
              <p>✉️ reema@bali-ka.com</p>
              <p>
                15D HIG Flats Swarnim Vihar  
                Sector-82, Noida  
                Uttar Pradesh
              </p>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-rose-200">
          © {new Date().getFullYear()} Balika Sarees. All rights reserved.
        </div>

      </div>
    </footer>
  );
}