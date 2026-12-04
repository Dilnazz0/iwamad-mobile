import { memo } from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeIn, FadeOut, LinearTransition, ZoomIn } from 'react-native-reanimated';
import type { CampusEvent } from '../data/events';

type EventRowProps = {
  event: CampusEvent;
  saved: boolean;
  onOpen: (id: number) => void;
  onToggleSaved: (id: number) => void;
};

export const EventRow = memo(function EventRow({
  event,
  saved,
  onOpen,
  onToggleSaved,
}: EventRowProps) {

  return (
    <Animated.View
      style={styles.rowWrapper}
      entering={FadeIn}
      exiting={FadeOut}
      layout={LinearTransition}
    >
      <Swipeable
        friction={2}
        rightThreshold={60}
        containerStyle={styles.swipeContainer}
        renderRightActions={(_progress, _translation, swipeable) => (
          <Pressable
            onPress={() => {
              onToggleSaved(event.id);
              swipeable.close();
            }}
            style={styles.action}
          >
            <Text style={styles.actionText}>
              {saved ? 'Unsave' : 'Save'}
            </Text>
          </Pressable>
        )}
      >
        <Pressable
          onPress={() => onOpen(event.id)}
          onLongPress={() => onToggleSaved(event.id)}
          style={({ pressed }) => [
            styles.card,
            pressed && styles.cardPressed,
          ]}
        >
          <Text style={styles.title}>{event.title}</Text>

          <Text style={styles.info}>
            {event.date} — {event.place}
          </Text>

          {saved && (
            <Animated.Text entering={ZoomIn} style={styles.saved}>
              ★ Saved
            </Animated.Text>
          )}
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  rowWrapper: {
    marginBottom: 12,
  },
  swipeContainer: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  card: {
    padding: 20,
    minHeight: 44,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardPressed: {
    backgroundColor: '#f3f0ff',
    transform: [{ scale: 0.99 }],
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  info: {
    color: '#6b7280',
    marginTop: 6,
    fontSize: 14,
  },
  saved: {
    color: '#7c3aed',
    marginTop: 8,
    fontWeight: 'bold',
    fontSize: 14,
  },
  action: {
    backgroundColor: '#7c3aed',
    justifyContent: 'center',
    alignItems: 'center',
    width: 106,
    marginLeft: -16,
    paddingLeft: 16,
    minHeight: 44,
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});