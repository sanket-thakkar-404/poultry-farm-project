import React, { useEffect, useRef, useState } from "react";

// Demo images — replace with your own URLs or local assets
const DEMO_IMAGES = [
  "https://cdn.britannica.com/56/155656-050-EF76EB04/chickens-poultry-farm.jpg",
  "https://www.startupdonut.co.uk/sites/default/files/poultryfarm1_1.jpg",
  "https://sageuniversity.edu.in/assets/images/blog/common-mistakes-everyone-makes-in-poultry-farming.jpg",
  "https://media.istockphoto.com/id/872646276/photo/chicken-sunset.jpg?s=612x612&w=0&k=20&c=6AS1g192dw9C8YzQbBGeCXOS49N2MITIoWzYgEKCxC8=",
  "https://media.istockphoto.com/id/2166885408/photo/white-chicken-in-smart-poultry-farming-business-chicken-and-chicken-production-at-the-poultry.jpg?s=612x612&w=0&k=20&c=VcCOuXDVP8iVmRDy2usWOtUsgOYVHJE3ykU4jxaMS6M=",
];

// Reusable ImageSlider (autoplay + buttons + dots + swipe + pause on hover)
function ImageSlider({
  images = DEMO_IMAGES,
  interval = 1000, // 2 seconds
  className = "",
  showDots = true,
  showArrows = true,
  rounded = true,
}) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(true);
  const touchStartX = useRef(null);

  const goTo = (i) => setIndex((i + images.length) % images.length);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  // Autoplay
  useEffect(() => {
    const start = () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (!isHoveredRef.current && isFocusedRef.current) {
        timerRef.current = setInterval(() => {
          setIndex((prev) => (prev + 1) % images.length);
        }, interval);
      }
    };

    start();
    return () => timerRef.current && clearInterval(timerRef.current);
  }, [images.length, interval]);

  // Pause on hover / resume on leave
  const onMouseEnter = () => {
    isHoveredRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
  };
  const onMouseLeave = () => {
    isHoveredRef.current = false;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
  };

  // Pause when tab/window hidden, resume when visible
  useEffect(() => {
    const onVisibility = () => {
      isFocusedRef.current = document.visibilityState === "visible";
      if (timerRef.current) clearInterval(timerRef.current);
      if (isFocusedRef.current && !isHoveredRef.current) {
        timerRef.current = setInterval(() => {
          setIndex((p) => (p + 1) % images.length);
        }, interval);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [interval]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Touch swipe
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e) => {
    if (touchStartX.current == null) return;
    const delta = e.touches[0].clientX - touchStartX.current;
    // simple threshold
    if (Math.abs(delta) > 50) {
      delta < 0 ? next() : prev();
      touchStartX.current = null;
    }
  };
  const onTouchEnd = () => (touchStartX.current = null);

  return (
    <div
      className={`relative w-full overflow-hidden ${rounded ? "rounded-2xl" : ""} ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="Image slider"
    >
      {/* Slides wrapper */}
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="min-w-full h-[870px] relative">
            <img
              src={src}
              alt={`Slide ${i + 1}`}
              className="w-full h-full object-cover select-none pointer-events-none"
              draggable={false}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
          </div>
        ))}
      </div>

      {/* Arrows */}
      {showArrows && (
        <>
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 backdrop-blur-sm bg-[#8B4513] text-white hover:bg-black active:scale-95 px-3 py-2 rounded-xl shadow-lg"
          >
            ◀
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 backdrop-blur-sm bg-[#8B4513] text-white  hover:bg-black active:scale-95 px-3 py-2 rounded-xl shadow-lg"
          >
            ▶
          </button>
        </>
      )}

      {/* Dots */}
      {showDots && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 px-2 py-1 rounded-full bg-black/30 backdrop-blur-sm">
          {images.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all ${
                index === i ? "w-6 bg-white" : "w-2.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Preview component for the canvas. In your app, just import and use <ImageSlider images={[...]}/>.
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">Image Slider (Auto every 2s + Buttons)</h1>
      <p className="text-sm text-gray-600 mb-6 text-center max-w-xl">
        Hover to pause • Swipe on mobile • Use arrow keys • Click dots to jump
      </p>
      <div className="w-full max-w-5xl">
        <ImageSlider images={DEMO_IMAGES} interval={2000} />
      </div>

      {/* Quick usage code */}
      <div className="mt-8 w-full max-w-3xl text-xs md:text-sm bg-white rounded-2xl shadow p-4 leading-relaxed">
        <p className="font-medium mb-2">Usage in your project:</p>
        <pre className="whitespace-pre-wrap">
{`import ImageSlider from './ImageSlider';

const images = [
  '/img/one.jpg',
  '/img/two.jpg',
  '/img/three.jpg',
];

function Home(){
  return <ImageSlider images={images} interval={2000} />;
}
`}
        </pre>
      </div>
    </div>
  );
}

// Also export the slider if you prefer named import
export { ImageSlider };
