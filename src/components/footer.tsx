export function Footer() {
  return (
    <footer className="py-12 px-6 bg-[#faf9f7] border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3
              className="text-3xl mb-2"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                color: "#3a3a3a",
              }}
            >
              Wird.
            </h3>
            <p
              className="text-gray-600 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              © {new Date().getFullYear()} Wird. All rights reserved.
            </p>
          </div>

          {/* <div
            className="flex gap-8 text-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <a
              href="mailto:support@wird.app"
              className="text-gray-600 hover:text-[#d4a574] transition-colors"
            >
              Contact
            </a>
            <a
              href="mailto:support@wird.app"
              className="text-gray-600 hover:text-[#d4a574] transition-colors"
            >
              Support
            </a>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
