import AppStoreButton from "./app-store-button";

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
        <AppStoreButton />
      </div>
    </section>
  );
}

export { Hero };
