import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { TaskRow } from '../src/components/TaskRow';
import { useTasks } from '../src/context/TasksContext';
import type { Task } from '../src/data/tasks';

export default function TaskListScreen() {
  const router = useRouter();
  const { tasks, deleteTask, toggleTask } = useTasks();

  const completedCount = tasks.filter((task) => task.completed).length;

  const renderItem = ({ item }: { item: Task }) => (
    <TaskRow
      task={item}
      onPress={() => router.push(`/tasks/${item.id}`)}
      onDelete={() => deleteTask(item.id)}
      onToggleDone={() => toggleTask(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.summaryBlock}>
          <Text style={styles.summaryTitle}>
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
          </Text>
          <Text style={styles.summarySubtitle}>{completedCount} completed</Text>
        </View>
        <Pressable
          onPress={() => router.push('/new')}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add new task"
        >
          <Text style={styles.addButtonText}>+ New Task</Text>
        </Pressable>
      </View>

      <Text style={styles.gestureHint}>
        Swipe left on a task to delete · Long-press to toggle done
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.listContent,
          tasks.length === 0 && styles.listContentEmpty,
        ]}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptySubtitle}>
              Your task list is empty. Tap the button below to create a new task.
            </Text>
            <Pressable
              onPress={() => router.push('/new')}
              style={({ pressed }) => [
                styles.emptyButton,
                pressed && styles.addButtonPressed,
              ]}
              accessibilityRole="button"
            >
              <Text style={styles.addButtonText}>Create First Task</Text>
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 10,
  },
  summaryBlock: {
    gap: 2,
  },
  summaryTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  summarySubtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  addButton: {
    minHeight: 44,
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonPressed: {
    backgroundColor: '#4338ca',
    opacity: 0.85,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  gestureHint: {
    fontSize: 13,
    color: '#475569',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 12,
    overflow: 'hidden',
  },
  listContent: {
    paddingBottom: 28,
  },
  listContentEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  separator: {
    height: 10,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  emptySubtitle: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 22,
  },
  emptyButton: {
    marginTop: 4,
    minHeight: 44,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
