// src/feature/admin/components/EditFacultyModal.tsx

import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X, Edit, CheckSquare, Square } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { TOPICS } from "../../../constants/topics";
import { Faculty } from "../types/admin.types";

interface EditFacultyModalProps {
  visible: boolean;
  faculty: Faculty | null;
  onClose: () => void;
  onSubmit: (id: string, data: Partial<Faculty>) => Promise<void>;
  loading?: boolean;
}

export function EditFacultyModal({
  visible,
  faculty,
  onClose,
  onSubmit,
  loading = false,
}: EditFacultyModalProps) {
  const { colors } = useTheme();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [assignedTopic, setAssignedTopic] = useState<string>(TOPICS[0]);
  const [password, setPassword] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (faculty) {
      setFullName(faculty.fullName || "");
      setEmail(faculty.email || "");
      setContactNumber(faculty.contactNumber || "");
      setAssignedTopic(faculty.assignedTopic || TOPICS[0]);
      setPassword("");
      setIsActive(faculty.isActive !== false);
    }
  }, [faculty]);

  if (!faculty) return null;

  const handleUpdate = async () => {
    const payload: any = {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      contactNumber: contactNumber.trim(),
      assignedTopic,
      isActive,
    };
    if (password.trim()) {
      payload.password = password.trim();
    }
    await onSubmit(faculty._id, payload);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.headerTitleRow}>
              <Edit size={20} color={colors.primary} />
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Edit Faculty
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Input
              label="Full Name *"
              value={fullName}
              onChangeText={setFullName}
            />

            <Input
              label="Email Address *"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Input
              label="Contact Number *"
              value={contactNumber}
              onChangeText={setContactNumber}
              keyboardType="phone-pad"
            />

            <Text style={[styles.topicLabel, { color: colors.textSecondary }]}>
              Assigned Topic *
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.topicsRow}
            >
              {TOPICS.map((topic) => {
                const isSelected = assignedTopic === topic;
                return (
                  <TouchableOpacity
                    key={topic}
                    onPress={() => setAssignedTopic(topic)}
                    style={[
                      styles.topicChip,
                      {
                        backgroundColor: isSelected ? colors.primary : colors.bgTertiary,
                        borderColor: isSelected ? colors.primary : colors.borderPrimary,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.topicChipText,
                        { color: isSelected ? "#FFFFFF" : colors.textPrimary },
                      ]}
                    >
                      {topic}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Input
              label="New Password (optional)"
              placeholder="Leave empty to keep unchanged"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            {/* Active Toggle */}
            <TouchableOpacity
              onPress={() => setIsActive(!isActive)}
              style={styles.activeCheckRow}
            >
              {isActive ? (
                <CheckSquare size={20} color={colors.primary} />
              ) : (
                <Square size={20} color={colors.textTertiary} />
              )}
              <Text style={[styles.activeLabel, { color: colors.textPrimary }]}>
                Faculty Account Active
              </Text>
            </TouchableOpacity>
          </ScrollView>

          <View style={[styles.modalFooter, { borderTopColor: colors.borderPrimary }]}>
            <Button
              title="Cancel"
              variant="secondary"
              onPress={onClose}
              style={{ flex: 1 }}
              disabled={loading}
            />
            <Button
              title={loading ? "Updating..." : "Update Faculty"}
              variant="primary"
              onPress={handleUpdate}
              loading={loading}
              style={{ flex: 1.5 }}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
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
  headerTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 16,
  },
  topicLabel: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
  },
  topicsRow: {
    flexDirection: "row",
    gap: 8,
    paddingBottom: 16,
  },
  topicChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  topicChipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  activeCheckRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
  },
  activeLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  modalFooter: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default EditFacultyModal;

