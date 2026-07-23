import React from 'react';
import { Loader2 } from 'lucide-react';

export const Spinner = ({ className = "" }) => (
  <Loader2 className={`animate-spin text-primary ${className}`} size={24} />
);

export const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse bg-gray-200 rounded-md ${className}`}></div>
);

export const ProductSkeleton = () => (
  <div className="flex flex-col space-y-4">
    <Skeleton className="w-full aspect-[4/5] rounded-xl" />
    <Skeleton className="w-3/4 h-5" />
    <Skeleton className="w-1/4 h-4" />
  </div>
);
