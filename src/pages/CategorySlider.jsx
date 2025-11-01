import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const items = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  title: `Category ${i + 1}`,
  img: `https://picsum.photos/seed/cat${i}/600/400`,
}))

export default function CategorySlider() {
  const [itemsPerView, setItemsPerView] = useState(2)
  const [start, setStart] = useState(0)
  const [modalProduct, setModalProduct] = useState(null) 
  const [isModalOpen, setIsModalOpen] = useState(false) 
  const TRANSITION_DURATION = 300 // ms, used for modal smooth closing

  // --- Utility Hooks for Slider Logic ---

  useEffect(() => {
    const setFromWidth = () => {
      const w = window.innerWidth
      if (w >= 1280) setItemsPerView(5)
      else if (w >= 1024) setItemsPerView(4)
      else if (w >= 768) setItemsPerView(3)
      else setItemsPerView(2)
    }
    setFromWidth()
    window.addEventListener('resize', setFromWidth)
    return () => window.removeEventListener('resize', setFromWidth)
  }, [])

  useEffect(() => {
    setStart(0)
  }, [itemsPerView])

  const visible = useMemo(() => {
    const out = []
    for (let i = 0; i < itemsPerView; i += 1) {
      out.push(items[(start + i) % items.length])
    }
    return out
  }, [start, itemsPerView])

  const prev = () => setStart((s) => (s - 1 + items.length) % items.length)
  const next = () => setStart((s) => (s + 1) % items.length)

  // Slower Auto-slide: 5000ms (5 seconds)
  useEffect(() => {
    const id = setInterval(() => setStart((s) => (s + 1) % items.length), 7000)
    return () => clearInterval(id)
  }, [])

  // --- Modal Logic ---

  const openModal = (product, e) => {
    e.preventDefault() 
    e.stopPropagation()
    setModalProduct(product)
    // Delay setting isModalOpen to true to initiate the smooth transition
    setTimeout(() => setIsModalOpen(true), 10); 
  }

  const closeModal = () => {
    setIsModalOpen(false)
    // Delay setting modalProduct to null until the smooth transition completes
    setTimeout(() => setModalProduct(null), TRANSITION_DURATION);
  }
  
  // Component for the Quick View Modal (Internal Component)
  const QuickViewModal = () => {
    if (!modalProduct) return null

    const price = (10 + modalProduct.id * 2).toFixed(2)

    // Tailwind classes for smooth transition
    const backdropClass = `fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${isModalOpen ? 'opacity-100' : 'opacity-0'} ${isModalOpen ? 'bg-black/40' : 'bg-black/0'}`
    const modalContentClass = `w-11/12 max-w-2xl rounded-lg bg-white p-6 shadow-2xl transition-all duration-300 transform ${isModalOpen ? 'scale-100 translate-y-0' : 'scale-90 translate-y-4'}`
    
    return (
      <div
        className={backdropClass} // Smooth dimming
        onClick={closeModal} 
      >
        <div
          className={modalContentClass} // Smooth scaling/moving
          onClick={(e) => e.stopPropagation()} 
        >
          {/* Modal Header */}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Quick View: {modalProduct.title}</h3>
            <button
              onClick={closeModal}
              className="p-1 rounded-full text-gray-400 hover:text-gray-700 transition"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Modal Body */}
          <div className="flex gap-6">
            <div className="w-1/2 flex flex-col items-center">
              <img 
                src={modalProduct.img} 
                alt={modalProduct.title} 
                className="w-full h-56 object-cover rounded-lg border border-gray-200"
              />
              <div className="flex gap-2 mt-3">
                 <img src={modalProduct.img} className="h-12 w-12 object-cover rounded-md border-2 border-blue-600 cursor-pointer"/>
                 <img src={modalProduct.img} className="h-12 w-12 object-cover rounded-md border border-gray-300 opacity-60 cursor-pointer"/>
              </div>
            </div>

            <div className="w-1/2">
              <p className="text-sm text-gray-500">0 Orders &bull; 0 Wish Listed</p>
              <p className="text-3xl font-semibold text-blue-600 mt-2">${price}</p>
              
              <div className="flex items-center mt-4 border border-gray-300 w-28 rounded-md">
                <span className="p-1.5 cursor-pointer text-gray-500 hover:text-gray-900">-</span>
                <input type="text" value="1" readOnly className="w-full text-center border-l border-r border-gray-300 py-1.5 text-sm font-medium"/>
                <span className="p-1.5 cursor-pointer text-gray-500 hover:text-gray-900">+</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Total Price: **${price}**</p>

              <div className="flex gap-2 mt-6">
                <button className="flex-1 rounded-md bg-orange-500 py-2 text-white font-medium hover:bg-orange-600 transition text-sm">
                  Buy now
                </button>
                <button className="flex-1 rounded-md bg-blue-600 py-2 text-white font-medium hover:bg-blue-700 transition text-sm">
                  Add to cart
                </button>
                <button className="p-3 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 transition" aria-label="Add to wishlist">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // --- Main Render ---

  return (
    <section className="mt-8 group"> 
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-900">Featured products</h2>
        <Link to="/productlist" className="text-sm text-blue-600 hover:text-blue-700">View all</Link>
      </div>
      <div className="relative">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {visible.map((it) => (
            <Link to={`/productdetail`} key={it.id} className="block">
              {/* Product Card: Full hover overlay and quick-view icon */}
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-lg transition h-full group/card relative">
                
                {/* 3. Light Blue Overlay for Full Box */}
                <div className="absolute inset-0 rounded-xl bg-blue-100/70 opacity-0 group-hover/card:opacity-100 transition duration-300 pointer-events-none"></div>

                {/* Content */}
                <div className="relative z-10"> {/* Ensure content is above the overlay */}
                  <img src={it.img} alt={it.title} className="h-40 w-full object-cover rounded-lg"/>
                  
                  {/* 1. Eye Icon: Pointer cursor and centered */}
                  <button 
                    onClick={(e) => openModal(it, e)} 
                    aria-label="Quick View"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover/card:opacity-100 transition duration-300 p-3 rounded-full bg-white text-gray-700 hover:bg-gray-100 shadow-lg z-20 cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.009 9.96 7.173.18.529.18.977 0 1.506C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.009-9.96-7.173z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </button>
                </div>
                
                <div className="mt-2 text-sm font-medium text-gray-900 truncate relative z-10">{it.title}</div>
                <div className="text-xs text-gray-500 relative z-10">$ {(10 + it.id * 2).toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* Navigation buttons: opacity-0 group-hover:opacity-100 for hover visibility */}
        <button onClick={prev} aria-label="Previous" className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow border border-gray-200 hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition duration-300 z-30">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/></svg>
        </button>
        <button onClick={next} aria-label="Next" className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow border border-gray-200 hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition duration-300 z-30">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/></svg>
        </button>
        
      </div>
      
      {/* 4. Smooth Modal Implementation */}
      <QuickViewModal />
      
    </section>
  )
}