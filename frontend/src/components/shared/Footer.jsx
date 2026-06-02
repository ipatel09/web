export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Exporter Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
