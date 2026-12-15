import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Recipe, RecipesResponse } from '../types/recipe'

export const recipesApi = createApi({
  reducerPath: 'recipesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    getRecipes: builder.query<RecipesResponse, { limit: number; skip: number }>({
      query: ({ limit, skip }) => `/recipes?limit=${limit}&skip=${skip}`,
    }),
    getRecipeById: builder.query<Recipe, number>({
      query: (id) => `/recipes/${id}`,
    }),
  }),
})

export const { useGetRecipesQuery, useGetRecipeByIdQuery } = recipesApi