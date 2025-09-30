'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { getProductById, Product, Review } from '@/lib/api';

export default function ProductDetail() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviewsOpen, setReviewsOpen] = useState(false);

  const params = useParams();
  const id = params.id as string;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(Number(id));
        setProduct(data);
      } catch (err) {
        setError('Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  if (error) return <div className="flex justify-center items-center min-h-screen text-red-500">{error}</div>;
  if (!product) return <div className="flex justify-center items-center min-h-screen">Product not found</div>;

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <Link href="/">
        <Button variant="outline" className="mb-4">
          ← Back to Products
        </Button>
      </Link>
      <div className="bg-white rounded-lg shadow-lg p-6">
        {product.images && product.images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {product.images.slice(0, 4).map((image, index) => (
              <div key={index} className="w-full h-64 relative">
                <Image
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  fill
                  className="object-cover rounded"
                />
              </div>
            ))}
          </div>
        )}
        <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <div className="flex items-center gap-4 mb-4">
          <p className="text-2xl font-bold text-green-600">${product.price}</p>
          {product.discountPercentage && (
            <span className="badge badge-error">{product.discountPercentage}% off</span>
          )}
          {product.rating && (
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span>{product.rating.toFixed(1)}</span>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <p><strong>Category:</strong> {product.category}</p>
            {product.brand && <p><strong>Brand:</strong> {product.brand}</p>}
            {product.stock && <p><strong>Stock:</strong> {product.stock}</p>}
            {product.availabilityStatus && <p><strong>Status:</strong> {product.availabilityStatus}</p>}
          </div>
          <div>
            {product.shippingInformation && <p><strong>Shipping:</strong> {product.shippingInformation}</p>}
            {product.warrantyInformation && <p><strong>Warranty:</strong> {product.warrantyInformation}</p>}
            {product.returnPolicy && <p><strong>Return Policy:</strong> {product.returnPolicy}</p>}
          </div>
        </div>
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="badge badge-primary">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div>
          <button
            onClick={() => setReviewsOpen(!reviewsOpen)}
            className="btn btn-outline mb-4"
          >
            {reviewsOpen ? 'Hide Reviews' : 'Show Reviews'} ({product.reviews?.length || 0})
          </button>
          {reviewsOpen && product.reviews && (
            <div className="space-y-4">
              {product.reviews.map((review, index) => (
                <div key={index} className="border rounded p-4">
                  <div className="flex justify-between items-center mb-2">
                    <strong>{review.reviewerName}</strong>
                    <span className="badge badge-secondary">Rating: {review.rating}/5</span>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
