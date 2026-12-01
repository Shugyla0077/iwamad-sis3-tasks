import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTasks } from '../../src/context/TasksContext';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { getTaskById, deleteTask, toggleTask } = useTasks();

  const numericId = Number(id);
  const task = Number.isInteger(numericId) ? getTaskById(numericId) : undefined;

  const handleGoHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  if (!task) {
    return (
      <>
        <Stack.Screen options={{ title: 'Task Not Found' }} />
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundTitle}>Task not found</Text>
          <Text style={styles.notFoundBody}>
            No task exists with ID "{id ?? ''}". It may have been deleted or the link is invalid.
          </Text>
          <Pressable
            onPress={() => router.replace('/')}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.primaryButtonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Back to Tasks</Text>
          </Pressable>
        </View>
      </>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    handleGoHome();
  };

  return (
    <>
      <Stack.Screen options={{ title: task.title }} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.badgeRow}>
            <Text
              style={[
                styles.statusBadge,
                task.completed ? styles.statusDone : styles.statusOpen,
              ]}
            >
              {task.completed ? 'Completed' : 'Open'}
            </Text>
            <Text style={styles.priorityLabel}>
              Priority: {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </Text>
          </View>

          <Text style={styles.title}>{task.title}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Due date</Text>
            <Text style={styles.sectionValue}>{task.dueDate}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Notes</Text>
            <Text style={styles.sectionValue}>
              {task.notes ? task.notes : 'No notes added for this task.'}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() => toggleTask(task.id)}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.primaryButtonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>
              {task.completed ? 'Mark as Open' : 'Mark as Completed'}
            </Text>
          </Pressable>

          <Pressable
            onPress={handleDelete}
            style={({ pressed }) => [
              styles.deleteButton,
              pressed && styles.deleteButtonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.deleteButtonText}>Delete Task</Text>
          </Pressable>

          <Pressable
            onPress={handleGoHome}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.secondaryButtonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryButtonText}>Back to List</Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 20,
    gap: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  statusBadge: {
    fontSize: 13,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: 'hidden',
  },
  statusDone: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
  },
  statusOpen: {
    backgroundColor: '#eef2ff',
    color: '#4338ca',
  },
  priorityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  section: {
    gap: 4,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  sectionValue: {
    fontSize: 16,
    color: '#1e293b',
    lineHeight: 24,
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    minHeight: 48,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonPressed: {
    backgroundColor: '#4338ca',
    opacity: 0.85,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  deleteButton: {
    minHeight: 48,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#dc2626',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonPressed: {
    backgroundColor: '#b91c1c',
    opacity: 0.85,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    minHeight: 48,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonPressed: {
    backgroundColor: '#f1f5f9',
    opacity: 0.85,
  },
  secondaryButtonText: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '600',
  },
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 14,
  },
  notFoundTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  notFoundBody: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 320,
  },
});
