import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  // 1. Update Base URL to match the documentation 
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000/api' }), 
  
  endpoints: (builder) => ({
    // Endpoint 1: Fetch all products
    // Doc: GET /products [cite: 43-44]
    getAllProducts: builder.query({
      query: () => '/products',
    }),
    
    // Endpoint 2: Fetch single product by ID
    // Doc: GET /products/:id [cite: 49-50]
    getProduct: builder.query({
      query: (id) => `/products/${id}`, 
    }),

    // Endpoint 3: Fetch all categories (New)
    // Doc: GET /products/categories [cite: 56]
    getCategories: builder.query({
        query: () => '/products/categories'
    }),

    // Endpoint 4: Fetch products by specific category (New)
    // Doc: GET /products/category/:cat [cite: 62]
    getProductsByCategory: builder.query({
        query: (category) => `/products/category/${category}`
    })
  }),
});

// Export hooks for all 4 endpoints
export const { 
    useGetAllProductsQuery, 
    useGetProductQuery,
    useGetCategoriesQuery,       // New hook
    useGetProductsByCategoryQuery // New hook
} = productsApi;