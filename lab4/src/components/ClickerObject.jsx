import { StyleSheet, Text, View } from 'react-native';
import { Directions, Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { LONG_PRESS_MS } from '../constants/game';
import { COLORS } from '../constants/theme';
import { useGame } from '../context/GameContext';

const SIZE = 150;
const MIN_SCALE = 0.5;
const MAX_SCALE = 2;
const MIN_DRAG = 40;
const MIN_PINCH = 0.15;
const COMBO_MOVE = 60;

function clamp(value, min, max) {
  'worklet';
  return Math.min(Math.max(value, min), max);
}

export default function ClickerObject() {
  const { registerAction } = useGame();

  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const scale = useSharedValue(1);

  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const startScale = useSharedValue(1);
  const dragged = useSharedValue(0);
  const pinching = useSharedValue(false);
  const pinchMove = useSharedValue(0);

  const singleTap = Gesture.Tap()
    .maxDistance(10)
    .onEnd((_e, success) => {
      'worklet';
      if (success) scheduleOnRN(registerAction, 'tap');
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDistance(10)
    .onEnd((_e, success) => {
      'worklet';
      if (success) scheduleOnRN(registerAction, 'doubleTap');
    });

  const longPress = Gesture.LongPress()
    .minDuration(LONG_PRESS_MS)
    .onStart(() => {
      'worklet';
      scheduleOnRN(registerAction, 'longPress');
    });

  const pan = Gesture.Pan()
    .onStart(() => {
      'worklet';
      startX.value = x.value;
      startY.value = y.value;
      dragged.value = 0;
    })
    .onUpdate((e) => {
      'worklet';
      x.value = startX.value + e.translationX;
      y.value = startY.value + e.translationY;
    })
    .onChange((e) => {
      'worklet';
      const moved = Math.hypot(e.changeX, e.changeY);
      dragged.value += moved;
      if (pinching.value) pinchMove.value += moved;
    })
    .onEnd(() => {
      'worklet';
      if (dragged.value >= MIN_DRAG) scheduleOnRN(registerAction, 'drag');
    });

  const pinch = Gesture.Pinch()
    .onStart(() => {
      'worklet';
      startScale.value = scale.value;
      pinching.value = true;
      pinchMove.value = 0;
    })
    .onUpdate((e) => {
      'worklet';
      scale.value = clamp(startScale.value * e.scale, MIN_SCALE, MAX_SCALE);
    })
    .onEnd(() => {
      'worklet';
      if (Math.abs(scale.value - startScale.value) >= MIN_PINCH) {
        scheduleOnRN(registerAction, 'pinch');
        if (pinchMove.value >= COMBO_MOVE) scheduleOnRN(registerAction, 'combo');
      }
    })
    .onFinalize(() => {
      'worklet';
      pinching.value = false;
    });

  const flingLeft = Gesture.Fling()
    .direction(Directions.LEFT)
    .onStart(() => {
      'worklet';
      scheduleOnRN(registerAction, 'flingLeft');
    });

  const flingRight = Gesture.Fling()
    .direction(Directions.RIGHT)
    .onStart(() => {
      'worklet';
      scheduleOnRN(registerAction, 'flingRight');
    });

  const taps = Gesture.Exclusive(doubleTap, singleTap);
  const pressOrTap = Gesture.Race(longPress, taps);
  const gesture = Gesture.Simultaneous(pan, pinch, flingLeft, flingRight, pressOrTap);

  const objectStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { translateY: y.value }, { scale: scale.value }],
  }));

  return (
    <View style={styles.area}>
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.circle, objectStyle]}>
          <Text style={styles.text}>Тисни</Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: '#ffffff', fontSize: 20, fontWeight: '600' },
});
