import { useState } from 'react';
import type { FruitItem } from '../data/fruits';
import { FruitFallbackSvg } from './FruitFallbackSvg';

interface FruitImageProps {
  fruit: FruitItem;
  className?: string;
}

export function FruitImage({ fruit, className = 'w-56 h-56' }: FruitImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <FruitFallbackSvg fruitKey={fruit.key} className={className} />;
  }

  return (
    <img
      key={fruit.imagePath}
      src={fruit.imagePath}
      alt={`Illustration of ${fruit.word}`}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} object-contain select-none`}
    />
  );
}
