import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface ProductContextData {
  products: Product[];
  addProduct: (name: string, price: number, quantity: number) => void;
  removeStock: (id: string, amount: number) => boolean;
}

const ProductContext = createContext<ProductContextData>(
  {} as ProductContextData
);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  function addProduct(name: string, price: number, quantity: number) {
    const newProduct: Product = {
      id: String(Date.now()),
      name,
      price,
      quantity,
    };
    setProducts((current) => [...current, newProduct]);
  }

  function removeStock(id: string, amount: number): boolean {
    const product = products.find((p) => p.id === id);
    if (!product || amount <= 0 || amount > product.quantity) {
      return false;
    }
    setProducts((current) =>
      current.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity - amount } : p
      )
    );
    return true;
  }

  return (
    <ProductContext.Provider value={{ products, addProduct, removeStock }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
