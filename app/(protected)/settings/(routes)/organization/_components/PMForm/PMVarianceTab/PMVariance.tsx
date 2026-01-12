import React from 'react';
import PMVarianceHeader from './Header/PMVarianceHeader';

interface PMVarianceProps {
  // No props defined
}

const PMVariance: React.FC<PMVarianceProps> = () => {
  const handleUpdatedRow = (rows: any) => {
    // console.log("Updated row", rows)
  };

  return (
    <div>
      <PMVarianceHeader HTitle="Flavor" onUpdatedRow={handleUpdatedRow} />
      <PMVarianceHeader HTitle="Color" HTitleColor="pink" onUpdatedRow={handleUpdatedRow} />
      <PMVarianceHeader HTitle="Size" onUpdatedRow={handleUpdatedRow} />
      <PMVarianceHeader HTitle="Material" onUpdatedRow={handleUpdatedRow} />
    </div>
  );
};

export default PMVariance;