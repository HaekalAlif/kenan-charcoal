import React from 'react';
import PairFramesBand from './PairFramesBand';
import CollageTrioBand from './CollageTrioBand';
import SingleFocalBand from './SingleFocalBand';

/**
 * Open-Closed-Principle dispatcher reading `product.layoutType` and rendering
 * the matching PDF catalog photo pattern.
 */
export default function ProductShowcaseBand(props) {
  const { product } = props;

  switch (product.layoutType) {
    case 'collage-trio':
      return <CollageTrioBand {...props} />;
    case 'single-focal-variants':
      return <SingleFocalBand {...props} />;
    case 'pair-frames':
    default:
      return <PairFramesBand {...props} />;
  }
}
