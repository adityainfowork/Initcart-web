import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const sellers = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  name: ['Kids Corner', 'Hanover Electronics', '6valley CMS', 'Bicycle Shop', 'Beauty Hub', 'Pet Planet'][i % 6],
  stats: {
    reviews: Math.floor(Math.random() * 200),
    products: Math.floor(Math.random() * 200) + 1,
  },
  banner: `https://picsum.photos/seed/seller${i}/800/300`,
  logo: `https://picsum.photos/seed/logo${i}/100/100`,
}))

export default function TopSellers() {
  const [itemsPerView, setItemsPerView] = useState(3)
  const [start, setStart] = useState(0)

  // 1. Responsive item count logic
  useEffect(() => {
    const setFromWidth = () => {
      const w = window.innerWidth
      if (w >= 1280) setItemsPerView(4)
      else if (w >= 1024) setItemsPerView(3)
      else if (w >= 768) setItemsPerView(2)
      else setItemsPerView(1)
    }
    setFromWidth()
    window.addEventListener('resize', setFromWidth)
    return () => window.removeEventListener('resize', setFromWidth)
  }, [])

  useEffect(() => setStart(0), [itemsPerView])

  // 2. Auto scroll logic
  useEffect(() => {
    const id = setInterval(() => setStart((s) => (s + 1) % sellers.length), 7000)
    return () => clearInterval(id)
  }, [])

  // 3. Visible items calculation
  const visible = useMemo(() => {
    const out = []
    for (let i = 0; i < itemsPerView; i += 1) out.push(sellers[(start + i) % sellers.length])
    return out
  }, [start, itemsPerView])

  // 4. Navigation functions
  const prev = () => setStart((s) => (s - 1 + sellers.length) % sellers.length)
  const next = () => setStart((s) => (s + 1) % sellers.length)

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-900">Top Sellers</h2>
        <Link to="/sellerlist" className="text-sm text-blue-600 hover:text-blue-700">View all</Link>
      </div>

      {/* Slider Container with group/slider for hover detection */}
      <div className="relative group/slider">
        <div
          className="grid gap-4 transition-all duration-300"
          style={{ gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))` }}
        >
          {visible.map((s) => (
            <Link to={`/sellerlist`}> {/* Changed Link target to a seller detail page for better context */}
              <div className="rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-400 transition">
                {/* Banner Image */}
                <div className="h-28 bg-gray-100 relative">
                  <img src={s.banner} alt={`${s.name} banner`} className="absolute inset-0 h-full w-full object-cover" />
                </div>

                {/* Logo and Name */}
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={s.logo} alt={`${s.name} logo`} className="h-10 w-10 rounded-full ring-2 ring-blue-500/50" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition">{s.name}</div>
                      <div className="text-xs text-gray-500">4.8 ★ Rating</div>
                    </div>
                  </div>
                </div>

                {/* Stats Buttons (Improved visual style) */}
                <div className="px-4 pb-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" className="inline-flex items-center justify-center gap-2 rounded-md border border-blue-200 bg-blue-50 py-2 px-3 text-xs font-medium text-blue-700 hover:bg-blue-100 transition">
                      <span>Reviews</span>
                      <span className="font-semibold">{s.stats.reviews}</span>
                    </button>
                    <button type="button" className="inline-flex items-center justify-center gap-2 rounded-md border border-blue-200 bg-blue-50 py-2 px-3 text-xs font-medium text-blue-700 hover:bg-blue-100 transition">
                      <span>Products</span>
                      <span className="font-semibold">{s.stats.products}</span>
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Previous Button: Blue, hidden by default, visible on slider hover */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-blue-600 text-white p-2 shadow-lg opacity-0 group-hover/slider:opacity-100 transition duration-300 hover:bg-blue-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
        </button>

        {/* Next Button: Blue, hidden by default, visible on slider hover */}
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-blue-600 text-white p-2 shadow-lg opacity-0 group-hover/slider:opacity-100 transition duration-300 hover:bg-blue-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
        </button>
      </div>
    </section>
  )
}