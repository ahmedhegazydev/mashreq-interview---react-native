import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import Button from '../atoms/Button';
import InputField from '../atoms/InputField';
import ScreenShell from '../components/ScreenShell';
import { ButtonVariants, StorageKeys } from '../types';
import { colors, radii } from '../theme';
import { readJson, writeJson } from '../utils/storage';

const createTask = (title) => ({
  id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
  title,
  completed: false,
});

const TodoRow = ({ task, onDelete, onEdit, onToggle }) => {
  return (
    <View style={styles.todoRow}>
      <Pressable
        accessibilityLabel={
          task.completed
            ? `Mark ${task.title} as pending`
            : `Mark ${task.title} as completed`
        }
        onPress={() => {
          onToggle(task.id);
        }}
        style={[
          styles.checkPill,
          task.completed ? styles.checkPillCompleted : null,
        ]}>
        <Text
          style={[
            styles.checkPillText,
            task.completed ? styles.checkPillTextCompleted : null,
          ]}>
          {task.completed ? 'Done' : 'Open'}
        </Text>
      </Pressable>

      <View style={styles.todoCopy}>
        <Text
          style={[
            styles.todoTitle,
            task.completed ? styles.todoTitleCompleted : null,
          ]}>
          {task.title}
        </Text>
      </View>

      <View style={styles.todoActions}>
        <Button
          fullWidth={false}
          onPress={() => {
            onEdit(task);
          }}
          small
          text="Edit"
          variant={ButtonVariants.secondary}
        />
        <View style={styles.todoActionSpacer} />
        <Button
          fullWidth={false}
          onPress={() => {
            onDelete(task.id);
          }}
          small
          text="Delete"
          variant={ButtonVariants.danger}
        />
      </View>
    </View>
  );
};

const TodoPracticeScreen = ({ onBack }) => {
  const [tasks, setTasks] = useState([]);
  const [draft, setDraft] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [inputError, setInputError] = useState('');
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    let active = true;

    const loadTasks = async () => {
      const storedTasks = await readJson(StorageKeys.todoItems, []);

      if (!active) {
        return;
      }

      setTasks(Array.isArray(storedTasks) ? storedTasks : []);
      setIsHydrating(false);
    };

    loadTasks();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (isHydrating) {
      return;
    }

    writeJson(StorageKeys.todoItems, tasks);
  }, [isHydrating, tasks]);

  const resetComposer = () => {
    setDraft('');
    setEditingTaskId(null);
    setInputError('');
  };

  const handleSubmit = () => {
    const normalizedDraft = draft.trim();

    if (!normalizedDraft) {
      setInputError('Please enter a task title.');
      return;
    }

    if (editingTaskId) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                title: normalizedDraft,
              }
            : task
        )
      );
    } else {
      setTasks((currentTasks) => [createTask(normalizedDraft), ...currentTasks]);
    }

    resetComposer();
  };

  const handleToggle = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  const handleDelete = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));

    if (editingTaskId === taskId) {
      resetComposer();
    }
  };

  const handleEdit = (task) => {
    setDraft(task.title);
    setEditingTaskId(task.id);
    setInputError('');
  };

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <ScreenShell
      onBack={onBack}
      subtitle="This covers the common CRUD follow-up: add, update, delete, and strike through completed items."
      title="Todo CRUD practice">
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>What to explain while coding</Text>
        <Text style={styles.summaryText}>
          Keep the task array immutable, reuse one input for both add and edit,
          and derive completed counts from state instead of storing duplicates.
        </Text>
      </View>

      <View style={styles.composerCard}>
        <InputField
          accessibilityLabel="Todo title"
          error={inputError}
          label={editingTaskId ? 'Edit task' : 'New task'}
          onChangeText={(text) => {
            setDraft(text);
            if (inputError) {
              setInputError('');
            }
          }}
          placeholder="Example: explain Promise.allSettled clearly"
          value={draft}
        />

        <View style={styles.composerActions}>
          <Button
            onPress={handleSubmit}
            text={editingTaskId ? 'Save changes' : 'Add task'}
          />
        </View>
        {editingTaskId ? (
          <View style={styles.cancelAction}>
            <Button
              onPress={resetComposer}
              text="Cancel edit"
              variant={ButtonVariants.link}
            />
          </View>
        ) : null}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{tasks.length}</Text>
          <Text style={styles.statLabel}>Total tasks</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{completedCount}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>

      <View style={styles.listCard}>
        {isHydrating ? (
          <View style={styles.loadingState}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.loadingText}>Loading saved tasks...</Text>
          </View>
        ) : tasks.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptyBody}>
              Add a practice reminder and then toggle it to see the strike-through behavior.
            </Text>
          </View>
        ) : (
          tasks.map((task) => (
            <TodoRow
              key={task.id}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onToggle={handleToggle}
              task={task}
            />
          ))
        )}
      </View>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  summaryCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceSoft,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  summaryText: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  composerCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  composerActions: {
    marginTop: 8,
  },
  cancelAction: {
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 18,
  },
  statCard: {
    flex: 1,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 10,
  },
  statNumber: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
  },
  statLabel: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  listCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  loadingState: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  loadingText: {
    marginTop: 10,
    color: colors.textMuted,
    fontSize: 14,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 18,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  emptyBody: {
    marginTop: 8,
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  todoRow: {
    borderRadius: radii.md,
    backgroundColor: colors.surfaceSoft,
    padding: 14,
    marginBottom: 12,
  },
  checkPill: {
    alignSelf: 'flex-start',
    borderRadius: radii.pill,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  checkPillCompleted: {
    backgroundColor: '#E7F6F0',
    borderColor: '#9BD5BF',
  },
  checkPillText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '800',
  },
  checkPillTextCompleted: {
    color: colors.success,
  },
  todoCopy: {
    marginTop: 10,
  },
  todoTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  todoTitleCompleted: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  todoActions: {
    flexDirection: 'row',
    marginTop: 14,
  },
  todoActionSpacer: {
    width: 10,
  },
});

export default TodoPracticeScreen;
