import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  interpolate, 
  SharedValue 
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface Props {
  source: any;
  index: number;
  scrollX: SharedValue<number>;
  sharedTag?: string;
}

const CarouselItem = ({ source, index, scrollX, sharedTag }: Props) => {
  // Hook called at the top level of the component!
  const rStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollX.value,
      [(index - 1) * width, index * width, (index + 1) * width],
      [0.9, 1, 0.9],
      'clamp'
    );
    return { transform: [{ scale }] };
  });

  return (
    <Animated.Image
      source={source}
      style={[styles.image, rStyle]}
      sharedTransitionTag={sharedTag}
      resizeMode="cover"
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: width,
    height: 400,
    backgroundColor: '#E0E0E0',
  },
});

export default React.memo(CarouselItem);