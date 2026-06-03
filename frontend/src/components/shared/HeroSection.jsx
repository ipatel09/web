import Button from '../ui/Button';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl font-bold text-white">Welcome to Our Exporter Platform</h1>
        <p className="mt-4 text-xl text-gray-300">
          Connecting global markets with premium products and trusted partnerships.
        </p>
        <div className="mt-8">
          <Button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Explore Products
          </Button>
        </div>
      </div>
    </section>
  );
}
