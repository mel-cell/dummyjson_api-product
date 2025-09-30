export default function Footer() {
  return (
    <footer className="bg-base-200 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p>&copy; 2024 ProductApp. Built with Next.js and DummyJSON API.</p>
          <p className="mt-2 text-sm text-gray-600">
            Data provided by <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer" className="text-primary">DummyJSON</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
