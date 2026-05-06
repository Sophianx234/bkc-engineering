'use client';

export default function LocationMap() {
  return (
    <section className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] bg-white overflow-hidden border-t border-gray-200">
      
      {/* 
        --- THE MAP ---
        The 'filter grayscale' classes perfectly recreate the muted, 
        premium aesthetic from your mockup image.
      */}
      <iframe
        title="SunErgy Location Map"
        src="https://maps.google.com/maps?q=17%20Mitchell%20Ave,%20Chatham%20Township,%20NJ%2007928&t=&z=13&ie=UTF8&iwloc=&output=embed"
        className="absolute inset-0 w-full h-full border-0 filter grayscale-[100%] contrast-[1.1] opacity-90 transition-all duration-500 hover:grayscale-[50%]"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      
      {/* 
        --- INNER SHADOW OVERLAY ---
        A subtle inner shadow (pointer-events-none so it doesn't block dragging) 
        softens the harsh edges of the iframe and makes it feel deeply embedded into the page.
      */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.1)] z-10" />

    </section>
  );
}