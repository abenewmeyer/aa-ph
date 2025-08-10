'use client';

import { useContext } from 'react';
import { Languages, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { LanguageContext } from '@/contexts/LanguageContext';
import { useTranslation } from '@/hooks/useTranslation';

export function LanguageSwitcher() {
  const { language, setLanguage } = useContext(LanguageContext);
  const { t } = useTranslation();

  const languages = {
    en: t('lang_en_full'),
    tl: t('lang_tl_full'),
    vs: t('lang_vs_full'),
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2">
          <Languages className="h-5 w-5" />
          <span>{languages[language]}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t('lang_switcher_label')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={language} onValueChange={(value) => setLanguage(value as 'en' | 'tl' | 'vs')}>
          <DropdownMenuRadioItem value="en">{languages.en}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="tl">{languages.tl}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="vs">{languages.vs}</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
