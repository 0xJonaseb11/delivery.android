import { Restaurant } from '../types';
import { Star, Clock, Flame, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

interface RestaurantCardProps {
  key?: string;
  restaurant: Restaurant;
  onClick: () => void;
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="bg-[#121212] rounded-3xl overflow-hidden shadow-sm hover:shadow-brand/5 border border-white/5 cursor-pointer flex flex-col group transition-all duration-300"
    >
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-900">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        
        {restaurant.featured && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-brand to-red-600 text-white text-[10px] uppercase font-black px-3 py-1 rounded-full shadow-lg flex items-center gap-1 z-10">
            <Flame className="w-3 h-3 fill-white" />
            <span>Featured</span>
          </div>
        )}

        <div className="absolute bottom-3 right-3 bg-neutral-900/90 backdrop-blur-md shadow-lg border border-white/10 font-bold text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 z-10">
          <Star className="w-3.5 h-3.5 text-brand fill-brand" />
          <span>{restaurant.rating.toFixed(1)}</span>
          <span className="text-neutral-400 font-medium font-mono text-[10px]">({restaurant.reviewsCount > 999 ? '1k+' : restaurant.reviewsCount})</span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-white text-[15px] group-hover:text-brand transition-colors tracking-tight line-clamp-1">
            {restaurant.name}
          </h3>

          <div className="flex flex-wrap gap-1 mt-1.5">
            {restaurant.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium text-neutral-400 bg-white/5 px-2 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5 text-[11px] text-neutral-400 font-semibold font-mono">
          <div className="flex items-center gap-1 text-neutral-300">
            <Clock className="w-3.5 h-3.5 text-neutral-500" />
            <span>{restaurant.deliveryTime} mins</span>
          </div>

          <div className="h-1 w-1 rounded-full bg-neutral-700" />

          <div>
            <span>{restaurant.distance} mi</span>
          </div>

          <div className="h-1 w-1 rounded-full bg-neutral-700" />

          <div className="text-right">
            {restaurant.deliveryFee === 0 ? (
              <span className="text-brand font-bold">Free Delivery</span>
            ) : (
              <span>${restaurant.deliveryFee.toFixed(2)} Delivery</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
