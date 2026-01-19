import React from 'react';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';

interface ReusableShimmerProps {
  width: number;
  height: number;
  style?: object;
  borderRadius?: number;
}

const ReusableShimmer = ({
  width,
  height,
  style,
  borderRadius = 4,
}:any) => {
  return (
    <ShimmerPlaceholder
      style={[{ width, height, borderRadius }, style]}
      shimmerColors={['#ebebeb', '#c5c5c5', '#ebebeb']}
      duration={1500}
    //   autoRun={true}
    />
  );
};

export default ReusableShimmer;
