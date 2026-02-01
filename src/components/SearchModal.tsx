'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, usePathname } from 'next/navigation';
import { FiX, FiSearch } from 'react-icons/fi';
import { closeSearch } from '@/store/slices/uiSlice';
import { setQuery, setResults, setLoading } from '@/store/slices/searchSlice';
import type { RootState } from '@/store';
import { placeholderServices, placeholderTeamMembers } from '@/lib/placeholder-data';

export default function SearchModal() {
    return null;
}