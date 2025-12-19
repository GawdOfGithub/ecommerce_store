import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com' }),
  
  endpoints: (builder) => ({
    // Endpoint 1: Fetch all
    getAllProducts: builder.query({
      query: () => '/products',
    }),
    
    // Endpoint 2: Fetch single (Fixing the typo here)
    getProduct : builder.query({
        // ❌ You had: '/product/${id}'
        // ✅ Change to: '/products/${id}' (Add the 's')
        query : (id)=> `/products/${id}` 
    })
  }),
});

export const { useGetAllProductsQuery, useGetProductQuery } = productsApi;