import { useState, useEffect, useCallback } from "react";

const DEFAULT_PAGE_SIZE = 24; 

export default function useFetch(apiFunc, params = [], queryParams = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1); 

  const stableApiFunc = useCallback(apiFunc, [apiFunc]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      
      try {
        let response;
        
        const isListPage = !!queryParams.page; 

        if (isListPage) {
          response = await stableApiFunc(
            queryParams.page || 1, 
            queryParams.filter, 
            queryParams.sort
          );
        } else {
          response = await stableApiFunc(...params);
        }
        
        setData(response.data);

        if (isListPage && response.meta && response.meta.pagination) {
            const totalRecords = response.meta.pagination.records;
            const pageSize = response.meta.pagination.per_page || DEFAULT_PAGE_SIZE; 
            setTotalPages(Math.ceil(totalRecords / pageSize));
        }

      } catch (err) {
        setError(err.message || "Bilinmeyen bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [stableApiFunc, ...params, queryParams.page, queryParams.filter, queryParams.sort]); 
  
  return { 
    data, 
    loading, 
    error, 
    meta: data?.meta, 
    totalPages 
  };
}