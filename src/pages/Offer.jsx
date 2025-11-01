import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// Note: I've kept the sellers array as it was a necessary part of the original code.
const sellers = Array.from({ length: 12 }).map((_, i) => ({
    id: i + 1,
    name: ['Kids Corner', ' Electronics', '6valley CMS', 'Bicycle Shop', 'Beauty Hub', 'Pet Planet'][i % 6],
    rating: '4.8 ★ Rating',
    coupon: ['52F310R5', 'A9K420T7', 'C1E902P3', '7H5B61Q8', 'Z2D345X9', 'W8J765Y1'][i % 6],
    banner: `https://picsum.photos/seed/seller${i}/800/300`,
    logo: `https://picsum.photos/seed/logo${i}/100/100`,
}))

// A component to represent the Coupon/Offer code section
const CouponCodeSection = ({ couponCode }) => {
    const [isCopied, setIsCopied] = useState(false)

    const handleCopy = (e) => {
        // Stop the event from propagating to the parent Link element
        e.preventDefault()
        e.stopPropagation()

        navigator.clipboard.writeText(couponCode)
            .then(() => {
                setIsCopied(true)
                setTimeout(() => setIsCopied(false), 2000) // Reset after 2 seconds
            })
            .catch(err => {
                console.error('Could not copy text: ', err)
            })
    }

    return (
        <div className="px-4 pb-4">
            <div className="text-xs font-medium text-gray-500 border-t border-dashed border-gray-300 pt-2 mb-2">Offer</div>
            <div className="flex rounded-md border-2 border-blue-600 overflow-hidden shadow-inner">
                {/* Code container */}
                <div className="flex-grow bg-white py-2 px-3 text-center text-lg font-bold tracking-widest text-blue-700">
                    {couponCode}
                </div>
                {/* Copy button with a separator shape */}
                <button
                    onClick={handleCopy}
                    className={`flex items-center justify-center relative pl-5 pr-4 py-2 text-sm font-semibold text-white transition duration-200 ease-in-out ${isCopied ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                    // The clip-path creates the angled left edge on the button
                    style={{ clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 15% 100%, 0% 50%)' }}
                >
                    {isCopied ? 'COPIED!' : 'COPY'}
                </button>
            </div>
        </div>
    )
}


export default function Offer() {
    const [itemsPerView, setItemsPerView] = useState(4)

    // Improved responsive logic for a clean grid on common screen sizes
    React.useEffect(() => {
        const setFromWidth = () => {
            const w = window.innerWidth
            if (w >= 1280) setItemsPerView(4) // Desktop (4 columns)
            else if (w >= 1024) setItemsPerView(3) // Laptop (3 columns)
            else if (w >= 768) setItemsPerView(2) // Tablet (2 columns)
            else setItemsPerView(1) // Mobile (1 column)
        }
        setFromWidth()
        window.addEventListener('resize', setFromWidth)
        return () => window.removeEventListener('resize', setFromWidth)
    }, [])

    return (
        // FULL SECTION IN CONTAINER: Added a max-width container and horizontal padding
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <section className="mt-8">
                {/* Header Section */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">Top Offers</h2>
                    <Link to="/vendors" className="text-sm font-medium text-blue-600 hover:text-blue-700 transition">View all</Link>
                </div>

                {/* Grid Container */}
                <div className="relative">
                    <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))` }}>
                        {sellers.map((s) => (
                            <Link to={`/productdetail`} key={s.id} className="block group">
                                {/* Card with Hover Effect */}
                                <div className="rounded-xl border border-gray-200 bg-white overflow-hidden shadow-lg transition duration-300 ease-in-out transform group-hover:-translate-y-1 group-hover:shadow-xl">

                                    {/* 1. Image Section (Img) - Removed "Img" text */}
                                    <div className="h-40 bg-gray-100 relative">
                                        <img
                                            src={s.banner}
                                            alt={s.name}
                                            className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                        />
                                        {/* The "Img" placeholder text is removed here */}
                                    </div>

                                    {/* 2. Business Name & Rating Section - Managed space */}
                                    <div className="py-4 px-4 border-b border-gray-100">
                                        <div className="flex items-center gap-4">
                                            {/* Logo */}
                                            <img
                                                src={s.logo}
                                                alt={s.name}
                                                className="h-14 w-14 rounded-full object-cover ring-2 ring-blue-500 p-0.5"
                                            />
                                            <div>
                                                <div className="text-lg font-extrabold text-gray-900 group-hover:text-blue-600 transition">{s.name}</div>
                                                <div className="text-sm font-medium text-gray-600 flex items-center mt-0.5">
                                                    <span className="text-yellow-400 mr-1">★</span>{s.rating.split(' ')[0]}
                                                    <span className="ml-1 text-xs text-gray-400">Rating</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 3. Offer and Coupon Code Section */}
                                    <CouponCodeSection couponCode={s.coupon} />

                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}