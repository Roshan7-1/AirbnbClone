export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-20 border-t">

      {/* Inspiration Section */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <h2 className="text-2xl font-semibold mb-6">
          Inspiration for future getaways
        </h2>

        {/* Tabs */}
        <div className="flex gap-6 border-b mb-8 text-gray-600 text-sm">
          <span className="border-b-2 border-black pb-2 text-black font-medium">Popular</span>
          <span>Arts & culture</span>
          <span>Beach</span>
          <span>Mountains</span>
          <span>Outdoors</span>
          <span>Things to do</span>
        </div>

        {/* Grid Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-sm">

          <div>
            <p className="font-medium">West Palm Beach</p>
            <p className="text-gray-500">Holiday rentals</p>
          </div>

          <div>
            <p className="font-medium">Brooklyn</p>
            <p className="text-gray-500">Flat rentals</p>
          </div>

          <div>
            <p className="font-medium">Dallas</p>
            <p className="text-gray-500">Flat rentals</p>
          </div>

          <div>
            <p className="font-medium">San Antonio</p>
            <p className="text-gray-500">Holiday rentals</p>
          </div>

          <div>
            <p className="font-medium">Nice</p>
            <p className="text-gray-500">Apartment rentals</p>
          </div>

          <div>
            <p className="font-medium">Minneapolis</p>
            <p className="text-gray-500">Apartment rentals</p>
          </div>

        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10 text-sm">

        {/* Support */}
        <div>
          <h3 className="font-semibold mb-4">Support</h3>
          <ul className="space-y-3 text-gray-600">
            <li>Help Centre</li>
            <li>Get help with a safety issue</li>
            <li>AirCover</li>
            <li>Anti-discrimination</li>
            <li>Disability support</li>
            <li>Cancellation options</li>
            <li>Report neighbourhood concern</li>
          </ul>
        </div>

        {/* Hosting */}
        <div>
          <h3 className="font-semibold mb-4">Hosting</h3>
          <ul className="space-y-3 text-gray-600">
            <li>Airbnb your home</li>
            <li>Airbnb your experience</li>
            <li>Airbnb your service</li>
            <li>AirCover for Hosts</li>
            <li>Hosting resources</li>
            <li>Community forum</li>
            <li>Hosting responsibly</li>
            <li>Join a free hosting class</li>
            <li>Find a co-host</li>
            <li>Refer a host</li>
          </ul>
        </div>

        {/* Airbnb */}
        <div>
          <h3 className="font-semibold mb-4">Airbnb</h3>
          <ul className="space-y-3 text-gray-600">
            <li>2025 Summer Release</li>
            <li>Newsroom</li>
            <li>Careers</li>
            <li>Investors</li>
            <li>Airbnb.org emergency stays</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t py-6 px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 max-w-7xl mx-auto">

        <div className="flex gap-4 mb-3 md:mb-0">
          <span>© 2026 Airbnb, Inc.</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Company details</span>
        </div>

        <div className="flex items-center gap-5">

          <span>🌐 English (IN)</span>
          <span>₹ INR</span>

          {/* Social icons */}
          <div className="flex gap-4 text-lg">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-x-twitter"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>

        </div>

      </div>

    </footer>
  );
}