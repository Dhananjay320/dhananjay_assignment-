import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Pressable } from 'react-native';

export default function TaskDetailDialog({ visible, task, onClose, onEdit, onComplete }) {
  if (!task) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        {/* Prevent closing when tapping inside modal content */}
        <Pressable onPress={(e) => e.stopPropagation()} style={styles.modalContainer}>
          <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>{task.title}</Text>
          {task.description ? (
            <Text style={styles.modalDescription}>Description: {task.description}</Text>
          ) : null}
          <Text style={styles.modalDetail}>
            Created: {task.createdAt ? new Date(task.createdAt).toLocaleString() : '—'}
          </Text>
          <Text style={styles.modalDetail}>
            Deadline: {task.deadline ? new Date(task.deadline).toLocaleString() : '—'}
          </Text>
          <Text style={styles.modalDetail}>Priority: {task.priority || 'Normal'}</Text>
          <Text style={styles.modalDetail}>
            Status: {task.completed ? 'Completed' : 'Pending'}
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>

            {!task.completed && (
              <TouchableOpacity style={styles.completeBtn} onPress={onComplete}>
                <Text style={styles.completeBtnText}>Mark as Completed</Text>
              </TouchableOpacity>
            )}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'flex-start',
    elevation: 8,
    position: 'relative',
  },
  editBtn: {
    position: 'absolute',
    right: -10,
    top: -16,
    zIndex: 2,
    backgroundColor: '#4A90E2',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 14,
  },
  editBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  modalTitle: {
    alignSelf: 'center',
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  modalDescription: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#555',
    marginBottom: 14,
    alignSelf: 'center',
    textAlign: 'center',
    width: '100%',
  },
  modalDetail: { fontSize: 16, marginBottom: 8, color: '#444' },
  buttonRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignSelf: 'center',
    width: '100%',
    justifyContent: 'space-around',
  },
  closeBtn: {
    backgroundColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  closeBtnText: { fontSize: 16, color: '#222', fontWeight: '600' },
  completeBtn: {
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  completeBtnText: { fontSize: 16, color: '#fff', fontWeight: '700' },
});
