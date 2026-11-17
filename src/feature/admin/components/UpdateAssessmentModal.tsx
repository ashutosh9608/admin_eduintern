// src/feature/admin/components/UpdateAssessmentModal.tsx

import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { X, Award, CheckCircle2 } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Student } from "../types/admin.types";

interface UpdateAssessmentModalProps {
  visible: boolean;
  student: Student | null;
  onClose: () => void;
  onSubmit: (data: { topic: string; score: number | string; grade: string; passed: boolean }) => Promise<void>;
  loading?: boolean;
}

const GRADES = ["A+", "A", "B+", "B", "C", "D", "F"];

export function UpdateAssessmentModal({
  visible,
  student,
  onClose,
  onSubmit,
  loading = false,
}: UpdateAssessmentModalProps) {
  const { colors } = useTheme();

  const [topic, setTopic] = useState("");
  const [score, setScore] = useState("");
  const [grade, setGrade] = useState("A+");
  const [passed, setPassed] = useState(true);

  useEffect(() => {
    if (student) {
      const currentTopic = student.internshipTopic || "";
      const existing = student.topicProgress?.find((t) => t.topic === currentTopic);

      setTopic(currentTopic);
      setScore(existing?.assessmentScore !== undefined ? String(existing.assessmentScore) : "85");
      setGrade(existing?.grade || "A+");
      setPassed(true);
    }
  }, [student]);

  if (!student) return null;

  const handleSave = async () => {
    await onSubmit({
      topic: topic.trim(),
      score: Number(score) || 0,
      grade,
      passed,
    });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Update Assessment / Exam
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
            <Input
              label="Topic"
              value={topic}
              onChangeText={setTopic}
              placeholder="e.g. Web Development"
            />

            <Input
              label="Assessment Score (%)"
              value={score}
              onChangeText={setScore}
              keyboardType="numeric"
              placeholder="0 - 100"
            />

            {/* Grade Selector */}
            <Text style={[styles.label, { color: colors.textSecondary }]}>Grade</Text>
            <View style={styles.gradesRow}>
              {GRADES.map((g) => {
                const isSelected = grade === g;
                return (
                  <TouchableOpacity
                    key={g}
                    onPress={() => setGrade(g)}
                    style={[
                      styles.gradeChip,
                      {
                        backgroundColor: isSelected ? colors.primary : colors.bgTertiary,
                        borderColor: isSelected ? colors.primary : colors.borderPrimary,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.gradeText,
                        { color: isSelected ? "#FFFFFF" : colors.textPrimary },
                      ]}
                    >
                      {g}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Passed Status Toggle */}
            <Text style={[styles.label, { color: colors.textSecondary, marginTop: 14 }]}>
              Exam Result Status
            </Text>
            <View style={styles.toggleRow}>
              <TouchableOpacity
                onPress={() => setPassed(true)}
                style={[
                  styles.toggleBtn,
                  {
                    backgroundColor: passed ? colors.successBg : colors.bgTertiary,
                    borderColor: passed ? colors.success : colors.borderPrimary,
                  },
                ]}
              >
                <CheckCircle2 size={16} color={passed ? colors.success : colors.textTertiary} />
                <Text
                  style={[
                    styles.toggleBtnText,
                    { color: passed ? colors.successText : colors.textSecondary },
                  ]}
                >
                  Passed (Generates Certificate)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setPassed(false)}
                style={[
                  styles.toggleBtn,
                  {
                    backgroundColor: !passed ? colors.dangerBg : colors.bgTertiary,
                    borderColor: !passed ? colors.danger : colors.borderPrimary,
                  },
                ]}
              >
                <X size={16} color={!passed ? colors.danger : colors.textTertiary} />
                <Text
                  style={[
                    styles.toggleBtnText,
                    { color: !passed ? colors.dangerText : colors.textSecondary },
                  ]}
                >
                  Failed
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={[styles.modalFooter, { borderTopColor: colors.borderPrimary }]}>
            <Button title="Cancel" variant="secondary" onPress={onClose} style={{ flex: 1 }} />
            <Button
              title={loading ? "Updating..." : "Complete Assessment"}
              variant="primary"
              onPress={handleSave}
              loading={loading}
              style={{ flex: 1.5 }}
            />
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
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
  },
  gradesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  gradeChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  gradeText: {
    fontSize: 13,
    fontWeight: "700",
  },
  toggleRow: {
    gap: 8,
  },
  toggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 10,
  },
  toggleBtnText: {
    fontSize: 13,
    fontWeight: "600",
  },
  modalFooter: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default UpdateAssessmentModal;

