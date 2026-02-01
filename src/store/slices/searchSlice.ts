import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SearchResult {
    id: string;
    title: string;
    type: 'service' | 'team';
    description?: string;
}

interface SearchState {
    query: string;
    results: SearchResult[];
    isLoading: boolean;
}

const initialState: SearchState = {
    query: '',
    results: [],
    isLoading: false,
};

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setQuery: (state, action: PayloadAction<string>) => {
            state.query = action.payload;
        },
        setResults: (state, action: PayloadAction<SearchResult[]>) => {
            state.results = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        clearSearch: (state) => {
            state.query = '';
            state.results = [];
            state.isLoading = false;
        },
    },
});

export const { setQuery, setResults, setLoading, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
