import React from 'react';
export const ProgressBar = ({ current, total }) => {
    const percentage = (current / total) * 100;
    return (<div className="w-full h-1 bg-gray-100 sticky top-0 z-50">
      <div className="h-full bg-black transition-all duration-500 ease-out" style={{ width: `${percentage}%` }}/>
    </div>);
};
//# sourceMappingURL=ProgressBar.js.map