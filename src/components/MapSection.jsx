const LAT = 16.47709783551112
const LON = 102.82854520007784
const BBOX = `${LON - 0.035},${LAT - 0.02},${LON + 0.035},${LAT + 0.02}`
const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(BBOX)}&layer=mapnik&marker=${LAT}%2C${LON}`
const mapLink = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=15/${LAT}/${LON}`

export default function MapSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-24">
      {/* Header */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-5 h-px bg-violet-500" />
            <p className="text-violet-600 text-[11px] font-bold tracking-[3px] uppercase">Location</p>
          </div>
          <h2
            className="text-2xl font-bold text-gray-900"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ที่ตั้งเทศบาลเมืองศิลา
          </h2>
        </div>
        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-1.5 text-sm font-medium text-violet-600 hover:text-violet-800 transition-colors duration-200 shrink-0 ml-6"
        >
          เปิดใน OpenStreetMap
          <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

      {/* Map — full width */}
      <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-[420px] relative">
        <iframe
          title="เทศบาลเมืองศิลา"
          src={mapSrc}
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <p className="text-gray-400 text-xs mt-2 text-right">
        ©{' '}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-violet-500"
        >
          OpenStreetMap
        </a>{' '}
        contributors
      </p>
    </section>
  )
}
