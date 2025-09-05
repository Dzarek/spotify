import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const shazamCoreApi = createApi({
  reducerPath: "shazamCoreApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://shazam-core.p.rapidapi.com", // <-- bez slasha na końcu
    prepareHeaders: (headers) => {
      headers.set(
        "x-rapidapi-key",
        import.meta.env.VITE_SHAZAM_CORE_RAPID_API_KEY
      );
      headers.set("x-rapidapi-host", "shazam-core.p.rapidapi.com");
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getTopCharts: builder.query({
      query: () => "/v1/charts/world?country_code=DZ", // <-- zaczynaj od slash
    }),
    getTopArtists: builder.query({
      query: (artistId) => `/v2/artists/details?artist_id=${artistId}`, // <-- zaczynaj od slash
    }),
  }),
});

export const { useGetTopChartsQuery, useGetTopArtistsQuery } = shazamCoreApi;
