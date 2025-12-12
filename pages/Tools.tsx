
import React, { useState, useEffect, useRef, useMemo } from 'react';
import Calculator from '../components/Calculator';
import ChatBot from '../components/ChatBot';
import { select, geoMercator, geoPath, zoom, zoomIdentity, pointer } from 'd3';
import { Search, MapPin, Calendar, ExternalLink, X, Plus, Minus, RefreshCcw, Star, ShoppingBag, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { visitedCountries, initialProductReviews } from '../data';
import { CountryData, ProductReview } from '../types';

const TravelMap: React.FC = () => {
    const svgRef = useRef<SVGSVGElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const zoomRef = useRef<any | null>(null);
    const hideTooltipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    
    const [tooltipData, setTooltipData] = useState<{
        data: CountryData;
        style: React.CSSProperties;
        position: 'top' | 'bottom';
        arrowLeft: number;
    } | null>(null);
    
    const [searchQuery, setSearchQuery] = useState('');
    const [mapData, setMapData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [zoomLevel, setZoomLevel] = useState(1);

    // Filter visited countries based on search
    const activeCountryIds = useMemo(() => {
        if (!searchQuery) return visitedCountries.map(c => c.id);
        return visitedCountries
            .filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .map(c => c.id);
    }, [searchQuery]);

    // Fetch Map Data Once
    useEffect(() => {
        fetch('https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson')
            .then(response => response.json())
            .then(data => {
                setMapData(data);
                setIsLoading(false);
            })
            .catch(err => {
                console.error("Map loading error:", err);
                setIsLoading(false);
            });
    }, []);

    // Render Map Structure & Zoom (Runs once when data loads)
    useEffect(() => {
        if (!svgRef.current || !mapData) return;
        
        // Clear previous render
        select(svgRef.current).selectAll("*").remove();

        const width = 800;
        const height = 450;
        
        const svg = select(svgRef.current)
            .attr("viewBox", `0 0 ${width} ${height}`)
            .classed("w-full h-auto", true);

        // Group for zoom content
        const g = svg.append("g").attr("class", "map-content");

        // Define projection
        const projection = geoMercator()
            .scale(120)
            .translate([width / 2, height / 1.6]);

        const path = geoPath().projection(projection);

        // Draw Map Paths
        g.selectAll("path")
            .data(mapData.features)
            .enter()
            .append("path")
            .attr("d", path as any)
            .attr("class", "country-path")
            .attr("stroke", "var(--map-stroke)") // Use CSS var for stroke
            .attr("stroke-width", 0.5)
            .attr("fill", "var(--map-default)"); // Use CSS var for fill

        // Define Zoom Behavior
        const zoomBehavior = zoom<SVGSVGElement, unknown>()
            .scaleExtent([1, 8])
            .on("zoom", (event) => {
                g.attr("transform", event.transform);
                setZoomLevel(Math.round(event.transform.k * 10) / 10);
                // Note: removed setTooltipData(null) to keep tooltip visible if map is panned under cursor
            });

        // Attach zoom
        svg.call(zoomBehavior);
        zoomRef.current = zoomBehavior;

    }, [mapData]);

    // Handle Interactivity: Tooltips & Colors (Runs on search/hover updates)
    useEffect(() => {
        if (!svgRef.current || !mapData) return;

        const svg = select(svgRef.current);
        const g = svg.select(".map-content");
        
        // Update Colors based on search
        g.selectAll("path")
            .style("cursor", (d: any) => visitedCountries.find(c => c.id === d.id) ? "pointer" : "default")
            .transition().duration(300)
            .attr("fill", (d: any) => {
                const isVisited = visitedCountries.find(c => c.id === d.id);
                if (isVisited) {
                    const matchesSearch = activeCountryIds.includes(d.id);
                    return matchesSearch ? "var(--map-highlight)" : "var(--map-visited)"; 
                }
                return "var(--map-default)"; 
            });

        // Re-bind Event Listeners
        g.selectAll("path")
            .on("mouseover", function(event, d: any) {
                if (hideTooltipTimer.current) {
                    clearTimeout(hideTooltipTimer.current);
                    hideTooltipTimer.current = null;
                }

                const countryInfo = visitedCountries.find(c => c.id === d.id);
                
                if (countryInfo) {
                    select(this).attr("fill", "var(--map-hover-highlight)"); 
                    
                    // Get position relative to the CONTAINER div
                    const [x, y] = pointer(event, containerRef.current);
                    
                    const containerWidth = containerRef.current?.clientWidth || 800;
                    const containerHeight = containerRef.current?.clientHeight || 450;
                    
                    // Tooltip dimensions
                    const tooltipWidth = 256; // w-64 is 256px
                    const padding = 10;
                    
                    // Calculate horizontal position (clamped)
                    let left = x - (tooltipWidth / 2);
                    if (left < padding) left = padding;
                    if (left + tooltipWidth > containerWidth - padding) left = containerWidth - tooltipWidth - padding;

                    // Calculate arrow position relative to tooltip
                    const arrowLeft = x - left;

                    // Calculate vertical position
                    const style: React.CSSProperties = {};
                    const offset = 6; // Reduced distance
                    
                    let placement: 'top' | 'bottom' = 'bottom';

                    // Default to bottom (tooltip below cursor)
                    // If close to bottom of container, switch to top
                    if (y > containerHeight * 0.6) {
                        placement = 'top';
                        style.bottom = `${containerHeight - y + offset}px`;
                        style.top = 'auto';
                    } else {
                        style.top = `${y + offset}px`;
                        style.bottom = 'auto';
                    }
                    
                    style.left = `${left}px`;
                    
                    setTooltipData({
                        data: countryInfo,
                        style: style,
                        position: placement,
                        arrowLeft: arrowLeft
                    });
                } else {
                    select(this).attr("fill", "var(--map-hover-default)");
                }
            })
            .on("mouseout", function(event, d: any) {
                const isVisited = visitedCountries.find(c => c.id === d.id);
                if (isVisited) {
                     const matchesSearch = activeCountryIds.includes(d.id);
                     select(this).attr("fill", matchesSearch ? "var(--map-highlight)" : "var(--map-visited)");
                } else {
                    select(this).attr("fill", "var(--map-default)");
                }
                
                // Add delay before hiding to allow moving mouse to tooltip
                hideTooltipTimer.current = setTimeout(() => {
                    setTooltipData(null);
                }, 300);
            });

    }, [mapData, activeCountryIds]);

    const handleZoomIn = () => {
        if (svgRef.current && zoomRef.current) {
            select(svgRef.current)
                .transition()
                .duration(300)
                .call(zoomRef.current.scaleBy, 1.3);
        }
    };

    const handleZoomOut = () => {
        if (svgRef.current && zoomRef.current) {
            select(svgRef.current)
                .transition()
                .duration(300)
                .call(zoomRef.current.scaleBy, 0.7);
        }
    };

    const handleResetZoom = () => {
        if (svgRef.current && zoomRef.current) {
            select(svgRef.current)
                .transition()
                .duration(500)
                .call(zoomRef.current.transform, zoomIdentity);
        }
    };

    return (
        <div className="bg-white dark:bg-stone-900 rounded-xl shadow-sm border border-stone-100 dark:border-stone-800 overflow-hidden relative" ref={containerRef}>
             {/* Header & Search */}
             <div className="p-4 border-b border-stone-100 dark:border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-4 z-10 relative bg-white dark:bg-stone-900">
                <div className="flex items-center gap-2">
                    <MapPin className="text-warm-clay" size={20} />
                    <div>
                        <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">Travel Map</h3>
                        <p className="text-xs text-stone-500 dark:text-stone-400">{visitedCountries.length} Countries Visited</p>
                    </div>
                </div>
                
                <div className="relative w-full sm:w-64">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-stone-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search my travels..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full pl-9 pr-3 py-1.5 border border-stone-200 dark:border-stone-700 rounded-full text-sm leading-5 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:bg-white dark:focus:bg-stone-900 focus:ring-1 focus:ring-warm-clay focus:border-warm-clay transition-all"
                    />
                    {searchQuery && (
                        <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
                        >
                            <X className="h-3 w-3" />
                        </button>
                    )}
                </div>
             </div>

             {/* Map Container */}
            <div className="relative bg-stone-50 dark:bg-stone-950 min-h-[300px] overflow-hidden">
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center text-stone-400 text-sm z-0">
                        Loading world map...
                    </div>
                )}
                <svg ref={svgRef} className="w-full h-auto block cursor-move"></svg>
                
                {/* Zoom Controls */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-2 bg-white dark:bg-stone-900 rounded-lg shadow-md border border-stone-100 dark:border-stone-800 p-1.5 z-10">
                    <button 
                        onClick={handleZoomIn}
                        className="p-1.5 text-stone-600 dark:text-stone-300 hover:text-warm-clay hover:bg-stone-50 dark:hover:bg-stone-800 rounded transition-colors"
                        title="Zoom In"
                    >
                        <Plus size={18} />
                    </button>
                    <button 
                        onClick={handleZoomOut}
                        className="p-1.5 text-stone-600 dark:text-stone-300 hover:text-warm-clay hover:bg-stone-50 dark:hover:bg-stone-800 rounded transition-colors"
                        title="Zoom Out"
                    >
                        <Minus size={18} />
                    </button>
                    <button 
                        onClick={handleResetZoom}
                        className="p-1.5 text-stone-600 dark:text-stone-300 hover:text-warm-clay hover:bg-stone-50 dark:hover:bg-stone-800 rounded transition-colors"
                        title="Reset View"
                    >
                        <RefreshCcw size={16} />
                    </button>
                </div>

                {/* Tooltip */}
                {tooltipData && (
                    <div 
                        className="absolute bg-white dark:bg-stone-900 p-4 rounded-xl shadow-xl border border-stone-100 dark:border-stone-800 w-64 z-20 pointer-events-auto transition-all duration-200"
                        style={tooltipData.style}
                        onMouseEnter={() => {
                            // Keep tooltip open when hovering over it
                            if (hideTooltipTimer.current) {
                                clearTimeout(hideTooltipTimer.current);
                                hideTooltipTimer.current = null;
                            }
                        }}
                        onMouseLeave={() => {
                            // Close tooltip when leaving it
                            hideTooltipTimer.current = setTimeout(() => {
                                setTooltipData(null);
                            }, 300);
                        }}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100 leading-none">
                                {tooltipData.data.name}
                            </h4>
                            <span className="flex items-center text-xs font-bold text-warm-clay bg-warm-clay/10 px-2 py-0.5 rounded-full">
                                {tooltipData.data.year}
                            </span>
                        </div>
                        <p className="text-xs text-stone-500 dark:text-stone-400 mb-3 leading-relaxed">
                            {tooltipData.data.description}
                        </p>
                        {tooltipData.data.link && (
                            <div className="pt-2 border-t border-stone-100 dark:border-stone-800">
                                <Link 
                                    to={tooltipData.data.link} 
                                    className="flex items-center text-xs font-bold text-stone-800 dark:text-stone-200 hover:text-warm-clay transition-colors"
                                >
                                    View Itinerary <ExternalLink size={10} className="ml-1" />
                                </Link>
                            </div>
                        )}
                        
                        {/* Dynamic Triangular Arrow */}
                        {tooltipData.position === 'top' ? (
                             // Tooltip is ABOVE cursor (style.bottom is set). Arrow should be at BOTTOM of tooltip, pointing DOWN.
                             <div 
                                className="absolute -bottom-2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white dark:border-t-stone-900 drop-shadow-sm"
                                style={{ left: tooltipData.arrowLeft, transform: 'translateX(-50%)' }}
                             ></div>
                        ) : (
                             // Tooltip is BELOW cursor (style.top is set). Arrow should be at TOP of tooltip, pointing UP.
                             <div 
                                className="absolute -top-2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-white dark:border-b-stone-900 drop-shadow-sm"
                                style={{ left: tooltipData.arrowLeft, transform: 'translateX(-50%)' }}
                             ></div>
                        )}
                    </div>
                )}
            </div>
            
            <div className="bg-stone-50 dark:bg-stone-900 px-4 py-2 border-t border-stone-100 dark:border-stone-800 text-xs text-stone-400 flex justify-between">
                <span>Scroll or drag to explore</span>
                <span>Zoom: {zoomLevel}x</span>
            </div>
        </div>
    );
};

const ProductReviewsWidget: React.FC = () => {
    const [reviews, setReviews] = useState<ProductReview[]>([]);

    useEffect(() => {
        const storedReviews = localStorage.getItem('my_product_reviews');
        if (storedReviews) {
            setReviews(JSON.parse(storedReviews));
        } else {
            setReviews(initialProductReviews);
            localStorage.setItem('my_product_reviews', JSON.stringify(initialProductReviews));
        }
    }, []);

    return (
        <div className="bg-stone-900 dark:bg-stone-800 text-stone-50 p-6 rounded-xl flex flex-col h-[500px]">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="font-serif text-lg font-bold">Trusted Products</h3>
                    <p className="text-stone-400 text-xs">Products that survived the journey.</p>
                </div>
            </div>

            <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1">
                {reviews.length > 0 ? (
                    reviews.map(item => (
                        <div key={item.id} className="bg-stone-800 dark:bg-stone-700/50 p-4 rounded-lg border border-stone-700 dark:border-stone-600 group">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-sm text-white">{item.productName}</h4>
                                <div className="flex text-yellow-500">
                                    {[...Array(item.rating)].map((_, i) => (
                                        <Star key={i} size={10} fill="currentColor" />
                                    ))}
                                </div>
                            </div>
                            <p className="text-xs text-stone-300 leading-relaxed mb-3">
                                {item.review}
                            </p>
                            <a 
                                href={item.affiliateLink} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] font-bold text-warm-clay uppercase tracking-wider hover:text-white transition-colors"
                            >
                                Buy Now <ExternalLink size={10} />
                            </a>
                        </div>
                    ))
                ) : (
                    <p className="text-stone-500 text-xs italic text-center py-4">No reviews yet.</p>
                )}
            </div>
        </div>
    );
};

const Tools: React.FC = () => {
  return (
    <div className="bg-stone-50 dark:bg-stone-950 min-h-screen py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-4">Interactive Tools</h1>
          <p className="text-stone-500 dark:text-stone-400 max-w-2xl mx-auto">
            Calculators, maps, and AI assistants to help you plan your next move.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-8">
                <Calculator />
                <TravelMap />
            </div>

            {/* Sidebar Column */}
            <div className="space-y-8">
                {/* AI Assistant */}
                <div>
                     <h3 className="font-serif text-xl font-bold mb-4 ml-1 text-stone-900 dark:text-stone-100">Ask the Financial Mentor</h3>
                     <ChatBot />
                </div>

                {/* Ad Placeholder */}
                <div className="bg-stone-200 dark:bg-stone-800 h-64 rounded-xl flex items-center justify-center text-stone-400 dark:text-stone-500 text-sm border-2 border-dashed border-stone-300 dark:border-stone-700">
                    Advertisement Space
                </div>

                 {/* Replaced Shop My Gear with Product Reviews */}
                 <ProductReviewsWidget />
            </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;
