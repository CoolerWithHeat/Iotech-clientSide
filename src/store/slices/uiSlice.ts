import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
    isSearchOpen: boolean;
    isMobileMenuOpen: boolean;
    locale: 'en' | 'ar';
    heroGlow: number;
}

const initialState: UIState = {
    isSearchOpen: false,
    isMobileMenuOpen: false,
    locale: 'en',
    heroGlow: 1,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleSearch: (state) => {
            state.isSearchOpen = !state.isSearchOpen;
        },
        closeSearch: (state) => {
            state.isSearchOpen = false;
        },
        toggleMobileMenu: (state) => {
            state.isMobileMenuOpen = !state.isMobileMenuOpen;
        },
        closeMobileMenu: (state) => {
            state.isMobileMenuOpen = false;
        },
        setLocale: (state, action: PayloadAction<'en' | 'ar'>) => {
            state.locale = action.payload;
        },
        setHeroGlow: (state, action: PayloadAction<number>) => {
            state.heroGlow = Math.max(0, Math.min(1, action.payload));
        },
    },
});

export const { toggleSearch, closeSearch, toggleMobileMenu, closeMobileMenu, setLocale, setHeroGlow } = uiSlice.actions;
export default uiSlice.reducer;
