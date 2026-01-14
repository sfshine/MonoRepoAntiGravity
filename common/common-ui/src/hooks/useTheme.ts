import { useState, useEffect } from 'react';
import { spi, StorageServiceKey } from '@monorepo/common-spi';

export const useTheme = () => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Demo: load theme from storage
    spi.storage.getItem('theme').then((val) => {
      if (val) setTheme(val);
    });
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    await spi.storage.setItem('theme', newTheme);
  };

  return { theme, toggleTheme };
};
