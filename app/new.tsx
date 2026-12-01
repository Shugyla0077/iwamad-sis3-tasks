import { useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { useRouter } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useTasks } from '../src/context/TasksContext';
import type { TaskPriority } from '../src/data/tasks';

const PRIORITIES: { value: TaskPriority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export default function NewTaskScreen() {
  const router = useRouter();
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [error, setError] = useState<string | null>(null);

  const notesInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const dueDateInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const handleSave = () => {
    if (!title.trim()) {
      setError('Please enter a task title before saving.');
      return;
    }

    addTask({
      title,
      notes,
      dueDate,
      priority,
    });

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleCancel = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Title *</Text>
          <TextInput
            value={title}
            onChangeText={(text) => {
              setTitle(text);
              if (error) {
                setError(null);
              }
            }}
            placeholder="e.g. Finish React Native assignment"
            placeholderTextColor="#94a3b8"
            style={[styles.input, error && styles.inputError]}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => notesInputRef.current?.focus()}
            autoFocus
          />
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Notes</Text>
          <TextInput
            ref={notesInputRef}
            value={notes}
            onChangeText={setNotes}
            placeholder="Optional details or checklist..."
            placeholderTextColor="#94a3b8"
            style={[styles.input, styles.multilineInput]}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Due date</Text>
          <TextInput
            ref={dueDateInputRef}
            value={dueDate}
            onChangeText={setDueDate}
            placeholder="e.g. Tomorrow, Friday, 30 Nov"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Priority</Text>
          <View style={styles.priorityRow}>
            {PRIORITIES.map((option) => {
              const selected = priority === option.value;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => setPriority(option.value)}
                  style={({ pressed }) => [
                    styles.priorityChip,
                    selected && styles.priorityChipSelected,
                    pressed && styles.priorityChipPressed,
                  ]}
                  accessibilityRole="button"
                >
                  <Text
                    style={[
                      styles.priorityChipText,
                      selected && styles.priorityChipTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={handleSave}
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.saveButtonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.saveButtonText}>Save Task</Text>
          </Pressable>

          <Pressable
            onPress={handleCancel}
            style={({ pressed }) => [
              styles.cancelButton,
              pressed && styles.cancelButtonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    padding: 20,
    gap: 18,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  input: {
    minHeight: 48,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0f172a',
  },
  inputError: {
    borderColor: '#dc2626',
    backgroundColor: '#fef2f2',
  },
  multilineInput: {
    minHeight: 104,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: '600',
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityChip: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  priorityChipSelected: {
    backgroundColor: '#eef2ff',
    borderColor: '#4f46e5',
  },
  priorityChipPressed: {
    opacity: 0.75,
  },
  priorityChipText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
  },
  priorityChipTextSelected: {
    color: '#4338ca',
  },
  actions: {
    marginTop: 8,
    gap: 12,
  },
  saveButton: {
    minHeight: 48,
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  saveButtonPressed: {
    backgroundColor: '#4338ca',
    opacity: 0.85,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    minHeight: 48,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  cancelButtonPressed: {
    backgroundColor: '#f1f5f9',
    opacity: 0.85,
  },
  cancelButtonText: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '600',
  },
});
