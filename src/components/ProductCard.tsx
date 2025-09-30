'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Product } from '@/lib/api';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        {product.thumbnail && (
          <div className="w-full h-48 relative mb-4 overflow-hidden rounded">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        )}
        <CardTitle className="text-lg">{product.title}</CardTitle>
        <CardDescription className="line-clamp-2">{product.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <p className="text-xl font-bold text-green-600">${product.price}</p>
            {product.discountPercentage && product.discountPercentage > 0 && (
              <span className="badge badge-error">{product.discountPercentage}% off</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">★</span>
            <span>{product.rating?.toFixed(1) || 'N/A'}</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-2">Category: {product.category}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {product.tags.map((tag) => (
            <span key={tag} className="badge badge-outline badge-sm">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex-1">Quick View</Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>{product.title}</DialogTitle>
                <DialogDescription>{product.description}</DialogDescription>
              </DialogHeader>
              {product.thumbnail && (
                <div className="w-full h-48 relative mb-4">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-cover rounded"
                  />
                </div>
              )}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <p><strong>Price:</strong> ${product.price}</p>
                  {product.discountPercentage && product.discountPercentage > 0 && (
                    <span className="badge badge-error">{product.discountPercentage}% off</span>
                  )}
                </div>
                <p><strong>Rating:</strong> {product.rating?.toFixed(1) || 'N/A'} ★</p>
                <p><strong>Category:</strong> {product.category}</p>
                {product.brand && <p><strong>Brand:</strong> {product.brand}</p>}
                {product.stock && <p><strong>Stock:</strong> {product.stock}</p>}
                {product.availabilityStatus && <p><strong>Status:</strong> {product.availabilityStatus}</p>}
                <p><strong>Tags:</strong> {product.tags.join(', ')}</p>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={() => setIsOpen(false)} className="flex-1">Close</Button>
                <Link href={`/product/${product.id}`}>
                  <Button className="flex-1">View Full Details</Button>
                </Link>
              </div>
            </DialogContent>
          </Dialog>
          <Link href={`/product/${product.id}`}>
            <Button className="flex-1">Details</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
