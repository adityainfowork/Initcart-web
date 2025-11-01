import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

const products = [
    {
        id: 1,
        title: "IPhone 14 Pro Max",
        price: 1149.0,
        oldPrice: 1299.0,
        img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
        rating: 5,
        reviews: 12,
        discount: 12,
    },
    {
        id: 2,
        title: "Beauty Jelly Lipstick",
        price: 32.0,
        oldPrice: 45.0,
        img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-19-66ec01ed63b50.webp",
        rating: 4,
        reviews: 20,
        discount: 29,
    },
    {
        id: 3,
        title: "Leather Ladies Bag",
        price: 15.0,
        oldPrice: 25.0,
        img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-17-66e978a853a80.webp",
        rating: 5,
        reviews: 6,
        discount: 40,
    },
    {
        id: 4,
        title: "Samsung S24 Ultra",
        price: 1150.0,
        oldPrice: 1200.0,
        img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-19-66eba8074d784.webp",
        rating: 5,
        reviews: 8,
        discount: 4,
    },
    {
        id: 5,
        title: "Smart Watch",
        price: 90.0,
        oldPrice: 120.0,
        img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-17-66e96c995236e.webp",
        rating: 4,
        reviews: 15,
        discount: 25,
    },
];

const filterData = {
    productTypes: ["Mobile", "Fashion", "Accessories", "Electronics", "Home & Decor", "Sports"],
    categories: [
        { name: "Men's Fashion", count: 25, subcategories: [] },
        { name: "Women's Fashion", count: 32, subcategories: [{ name: "Dress", count: 8 }, { name: "Footwear", count: 12 }] },
        { name: "Kids & Fashion", count: 18, subcategories: [] },
    ],
    brands: [
        { name: "Apple", count: 20 },
        { name: "Samsung", count: 30 },
        { name: "Fashion Hub", count: 12 },
    ],
};

const FilterSection = ({ title, children, isExpanded = true }) => {
    const [expanded, setExpanded] = useState(isExpanded);
    return (
        <div className="border-b border-gray-200 py-4 last:border-b-0">
            <button
                className="w-full flex justify-between items-center text-left font-semibold text-gray-800 hover:text-blue-600 transition"
                onClick={() => setExpanded(!expanded)}
            >
                {title}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${expanded ? "rotate-180" : "rotate-0"}`}
                >
                    <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>
            <div className={`overflow-hidden transition-max-height duration-500 ease-in-out ${expanded ? "max-h-96 pt-3" : "max-h-0"}`}>
                {children}
            </div>
        </div>
    );
};

const FilterList = ({ children, isScrollable = false }) => (
    <ul className={`space-y-2 text-sm text-gray-700 ${isScrollable ? 'max-h-64 overflow-y-auto pr-2 custom-scrollbar' : ''}`}>
        {children}
    </ul>
);

const ProductCard = ({ product }) => (
    <Link to={`/productlist`} className="group">
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-400 transition">
            <div className="h-28 bg-gray-100 relative">
                <img src={product.img} alt={product.title} className="absolute inset-0 h-full w-full object-cover" />
            </div>

            <div className="p-4">
                <div className="flex items-center gap-3">
                    <img src={product.img} alt={product.title} className="h-10 w-10 rounded-full ring-2 ring-blue-500/50" />
                    <div>
                        <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition">{product.title}</div>
                        <div className="text-xs flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <span key={i} className={i < product.rating ? "text-yellow-400" : "text-gray-300"}>★</span>
                            ))}
                            <span className="ml-1 text-gray-500">({product.reviews})</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-4 pb-4">
                <div className="grid grid-cols-2 gap-3">
                    <button className="inline-flex items-center justify-center gap-2 rounded-md border border-blue-200 bg-blue-50 py-2 px-3 text-xs font-medium text-blue-700 hover:bg-blue-100 transition">
                        <span>Reviews</span>
                        <span className="font-semibold">{product.reviews}</span>
                    </button>
                    {/* MODIFIED BUTTON: Changed Price to Sales Count (2.5K) */}
                    <button className="inline-flex items-center justify-center gap-2 rounded-md border border-blue-200 bg-blue-50 py-2 px-3 text-xs font-medium text-blue-700 hover:bg-blue-100 transition">
                        <span>Product</span>
                        <span className="font-semibold">105</span>
                    </button>
                    {/* END MODIFIED BUTTON */}
                </div>
            </div>
        </div>
    </Link>
);
    

export default function SellerListPage() {
    const [search, setSearch] = useState("");

    const filteredProducts = useMemo(() => {
        return products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    }, [search]);

    return (
        <div className="bg-gray-50  font-inter">
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    <aside className="md:col-span-1 bg-white p-6 rounded-xl shadow-lg border border-gray-200 h-fit self-start">
                        <h3 className="font-bold text-lg mb-2 text-gray-800">Filter By</h3>

                        <FilterSection title="Product Type">
                            <FilterList>
                                {filterData.productTypes.map(type => (
                                    <li key={type} className="flex items-center gap-2">
                                        <input type="checkbox" className="rounded text-blue-600 border-gray-300 focus:ring-blue-500 w-4 h-4" id={`type-${type}`} />
                                        <label htmlFor={`type-${type}`} className="cursor-pointer">{type}</label>
                                    </li>
                                ))}
                            </FilterList>
                        </FilterSection>

                        <FilterSection title="Categories">
                            <FilterList isScrollable={true}>
                                {filterData.categories.map(cat => (
                                    <li key={cat.name} className="py-2 px-3 border border-gray-200 rounded-lg hover:bg-blue-50 transition">
                                        <button className="flex justify-between items-center w-full hover:text-blue-600 transition text-sm font-medium">
                                            <span className="text-gray-700 hover:text-blue-600 transition">{cat.name}</span>
                                            <span className="text-xs text-gray-500">({cat.count})</span>
                                        </button>
                                    </li>
                                ))}
                            </FilterList>
                        </FilterSection>

                        <FilterSection title="Brands">
                            <FilterList isScrollable={true}>
                                {filterData.brands.map(brand => (
                                    <li key={brand.name} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <input type="checkbox" className="rounded text-blue-600 border-gray-300 focus:ring-blue-500 w-4 h-4" id={`brand-${brand.name}`} />
                                            <label htmlFor={`brand-${brand.name}`} className="cursor-pointer">{brand.name}</label>
                                        </div>
                                        <span className="text-xs text-gray-500">({brand.count})</span>
                                    </li>
                                ))}
                            </FilterList>
                        </FilterSection>
                    </aside>

                    <div className="md:col-span-3 lg:col-span-4">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 flex gap-3 items-center">
                            <div className="relative flex-1 w-full">
                                <input
                                    type="text"
                                    placeholder="Search items..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg py-2 pl-10 pr-3 text-sm focus:ring-blue-500 focus:border-blue-500"
                                />
                                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            </div>
                        </div>

                       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
</div>

                    </div>
                </div>
            </div>
        </div>
    );
}