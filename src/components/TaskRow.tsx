import { Pressable, StyleSheet, Text, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, {
  FadeInDown,
  FadeOut,
  LinearTransition,
  ZoomIn,
} from 'react-native-reanimated';
import type { Task, TaskPriority } from '../data/tasks';

type TaskRowProps = {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
  onToggleDone: () => void;
};

const PRIORITY_LABEL: Record<TaskPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export function TaskRow({ task, onPress, onDelete, onToggleDone }: TaskRowProps) {
  return (
    <Animated.View
      entering={FadeInDown.duration(220)}
      exiting={FadeOut.duration(180)}
      layout={LinearTransition}
    >
      <Swipeable
        friction={2}
        rightThreshold={40}
        renderRightActions={(_progress, _translation, swipeable) => (
          <Pressable
            onPress={() => {
              swipeable.close();
              onDelete();
            }}
            style={({ pressed }) => [
              styles.deleteAction,
              pressed && styles.deleteActionPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Delete ${task.title}`}
          >
            <Text style={styles.deleteActionText}>Delete</Text>
          </Pressable>
        )}
      >
        <Pressable
          onPress={onPress}
          onLongPress={onToggleDone}
          style={({ pressed }) => [
            styles.row,
            task.completed && styles.rowCompleted,
            pressed && styles.rowPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={task.title}
        >
          <View style={styles.topLine}>
            <Text
              style={[styles.title, task.completed && styles.titleCompleted]}
              numberOfLines={1}
            >
              {task.title}
            </Text>
            {task.completed ? (
              <Animated.Text entering={ZoomIn.duration(160)} style={styles.doneBadge}>
                Done
              </Animated.Text>
            ) : (
              <View
                style={[
                  styles.priorityBadge,
                  task.priority === 'high' && styles.priorityHigh,
                  task.priority === 'medium' && styles.priorityMedium,
                  task.priority === 'low' && styles.priorityLow,
                ]}
              >
                <Text
                  style={[
                    styles.priorityText,
                    task.priority === 'high' && styles.priorityTextHigh,
                    task.priority === 'medium' && styles.priorityTextMedium,
                    task.priority === 'low' && styles.priorityTextLow,
                  ]}
                >
                  {PRIORITY_LABEL[task.priority]}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.meta} numberOfLines={1}>
            {task.dueDate}
            {task.notes ? ` · ${task.notes}` : ''}
          </Text>
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 68,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    justifyContent: 'center',
    gap: 6,
  },
  rowCompleted: {
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
  },
  rowPressed: {
    backgroundColor: '#eef2ff',
    borderColor: '#a5b4fc',
    opacity: 0.9,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: '#0f172a',
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#64748b',
  },
  meta: {
    fontSize: 14,
    color: '#475569',
  },
  doneBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#15803d',
    backgroundColor: '#dcfce7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  priorityHigh: {
    backgroundColor: '#fee2e2',
  },
  priorityMedium: {
    backgroundColor: '#fef3c7',
  },
  priorityLow: {
    backgroundColor: '#e0f2fe',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '700',
  },
  priorityTextHigh: {
    color: '#b91c1c',
  },
  priorityTextMedium: {
    color: '#b45309',
  },
  priorityTextLow: {
    color: '#0369a1',
  },
  deleteAction: {
    minHeight: 44,
    minWidth: 88,
    marginLeft: 8,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteActionPressed: {
    backgroundColor: '#b91c1c',
    opacity: 0.85,
  },
  deleteActionText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
