import React from 'react';

const FooterOverlay = () => (
  <div className="absolute w-full h-full -z-10 flex flex-col">
    {/* Top 25% Black Background */}
    <div className="h-1/4 bg-black" />
    
    {/* Bottom 75% Image Space */}
    <div className="h-3/4" />
  </div>
);

export default FooterOverlay;