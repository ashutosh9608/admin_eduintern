// src/feature/admin/components/ManageTopicModal.tsx

import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { X, Edit, Trash2, CheckCircle2 } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Student, TopicProgressItem } from "../types/admin.types";

interface ManageTopicModalProps {
  visible: boolean;
  student: Student | null;
  onClose: () => void;
  onUpdateTopic: (oldTopic: string, newTopic: string, score: any, grade: string) => Promise<void>;
  onDeleteTopic: (topic: string) => Promise<void>;
  loading?: boolean;
}

export function ManageTopicModal({
  visible,
  student,
  onClose,
  onUpdateTopic,
  onDeleteTopic,
  loading = false,
}: ManageTopicModalProps) {
  const { colors } = useTheme();

  const [editingTopic, setEditingTopic] = useState<TopicProgressItem | null>(null);
  const [topicName, setTopicName] = useState("");
  const [topicScore, setTopicScore] = useState("");
  const [topicGrade, setTopicGrade] = useState("");

  if (!student) return null;

  const startEdit = (item: TopicProgressItem) => {
    setEditingTopic(item);
    setTopicName(item.topic);
    setTopicScore(item.assessmentScore !== undefined ? String(item.assessmentScore) : "");
    setTopicGrade(item.grade || "");
  };

  const handleSaveEdit = async () => {
    if (!editingTopic) return;
    await onUpdateTopic(
      editingTopic.topic,
      topicName.trim(),
      topicScore ? Number(topicScore) : undefined,
      topicGrade.trim()
    );
    setEditingTopic(null);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Manage Student Topics
              </Text>
              <Text style={[styles.modalSubtitle, { color: colors.primary }]}>
                {student.fullName} ({student.rollNumber})
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            {editingTopic ? (
              <View style={[styles.editBox, { backgroundColor: colors.bgPrimary }]}>
                <Text style={[styles.editTitle, { color: colors.primary }]}>
                  Editing: {editingTopic.topic}
                </Text>

                <Input
                  label="Topic Name"
                  value={topicName}
                  onChangeText={setTopicName}
                />
                <Input
                  label="Score (%)"
                  value={topicScore}
                  onChangeText={setTopicScore}
                  keyboardType="numeric"
                />
                <Input
                  label="Grade (e.g. A+, A, B)"
                  value={topicGrade}
                  onChangeText={setTopicGrade}
                />

                <View style={styles.editActions}>
                  <Button
                    title="Cancel"
                    variant="secondary"
                    onPress={() => setEditingTopic(null)}
                    style={{ flex: 1 }}
                  />
                  <Button
                    title={loading ? "Saving..." : "Save Topic"}
                    variant="primary"
                    onPress={handleSaveEdit}
                    loading={loading}
                    style={{ flex: 1 }}
                  />
                </View>
              </View>
            ) : null}

            <Text style={[styles.listHeading, { color: colors.textSecondary }]}>
              Existing Topic Records ({student.topicProgress?.length || 0})
            </Text>

            {student.topicProgress && student.topicProgress.length > 0 ? (
              student.topicProgress.map((tp, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.topicItem,
                    { backgroundColor: colors.bgPrimary, borderColor: colors.borderPrimary },
                  ]}
                >
                  <View style={styles.topicTextCol}>
                    <Text style={[styles.topicTitle, { color: colors.textPrimary }]}>
                      {tp.topic}
                    </Text>
                    <Text style={[styles.topicSub, { color: colors.textTertiary }]}>
                      Score: {tp.assessmentScore ?? "N/A"}% • Grade: {tp.grade || "N/A"}
                    </Text>
                    {tp.certificateId && (
                      <Text style={[styles.certText, { color: colors.primary }]}>
                        Cert: {tp.certificateId}
                      </Text>
                    )}
                  </View>

                  <View style={styles.itemBtns}>
                    <TouchableOpacity
                      onPress={() => startEdit(tp)}
                      style={[styles.smallBtn, { backgroundColor: colors.infoBg }]}
                    >
                      <Edit size={14} color={colors.info} />
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => onDeleteTopic(tp.topic)}
                      style={[styles.smallBtn, { backgroundColor: colors.dangerBg }]}
                    >
                      <Trash2 size={14} color={colors.danger} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            ) : (
              <Text style={[styles.emptyText, { color: colors.textMuted }]}>
                No topic records exist for this student.
              </Text>
            )}
          </ScrollView>

          <View style={[styles.modalFooter, { borderTopColor: colors.borderPrimary }]}>
            <Button title="Close" variant="secondary" onPress={onClose} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalBox: {
    maxHeight: "85%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  modalSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 16,
  },
  editBox: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  editTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
  },
  editActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 6,
  },
  listHeading: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
  },
  topicItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  topicTextCol: {
    flex: 1,
    marginRight: 8,
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  topicSub: {
    fontSize: 12,
    marginTop: 2,
  },
  certText: {
    fontSize: 11,
    fontWeight: "700",
    marginTop: 2,
  },
  itemBtns: {
    flexDirection: "row",
    gap: 8,
  },
  smallBtn: {
    padding: 8,
    borderRadius: 8,
  },
  emptyText: {
    fontSize: 13,
    fontStyle: "italic",
    paddingVertical: 12,
    textAlign: "center",
  },
  modalFooter: {
    padding: 16,
    borderTopWidth: 1,
  },
});

export default ManageTopicModal;

