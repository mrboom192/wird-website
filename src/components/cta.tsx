import AppStoreButton from "./app-store-button";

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

        <AppStoreButton />
      </div>
    </section>
  );
}
