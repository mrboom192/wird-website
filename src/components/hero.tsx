/* eslint-disable @next/next/no-img-element */

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="flex flex-col items-center text-center">
        <h1
          className="text-[clamp(4rem,12vw,9rem)] leading-none mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            color: "#3a3a3a",
          }}
        >
          Wird.
        </h1>
        <p
          className="text-xl text-gray-600 mb-8 max-w-md"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Remember together, grow together
        </p>
        <a
          href="https://apps.apple.com/app/id6749483583"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          <img
            src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83&releaseDate=1442361600"
            alt="Download on the App Store"
            className="w-48 h-auto mx-auto"
          />
        </a>
      </div>
    </section>
  );
}

export { Hero };
