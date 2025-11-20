import React, { createContext, useContext } from 'react';

export type FontSize = 'normal' | 'large' | 'xlarge';

interface FontSizeContextType {
  fontSize: FontSize;
}

export const FontSizeContext = createContext<FontSizeContextType>({
  fontSize: 'normal',
});

export const useFontSize = () => useContext(FontSizeContext);
