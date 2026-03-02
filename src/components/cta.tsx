/* eslint-disable @next/next/no-img-element */

export function CTA() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="text-5xl lg:text-6xl mb-6"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            color: "#3a3a3a",
          }}
        >
          Start Your Journey Today
        </h2>
        <p
          className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Join thousands of users building consistent spiritual practices
          together
        </p>

        <a
          href="https://apps.apple.com/app/id6749483583"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          <img
            src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83&amp;releaseDate=1442361600"
            alt="Download on the App Store"
            className="w-48 h-auto mx-auto"
          />
        </a>
      </div>
    </section>
  );
}
