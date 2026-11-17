// src/feature/admin/components/CreateFacultyModal.tsx

import React, { useState } from "react";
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
import { X, UserPlus, BookOpen } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { TOPICS } from "../../../constants/topics";
import { Faculty } from "../types/admin.types";

interface CreateFacultyModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Faculty> & { password?: string }) => Promise<void>;
  loading?: boolean;
}

export function CreateFacultyModal({
  visible,
  onClose,
  onSubmit,
  loading = false,
}: CreateFacultyModalProps) {
  const { colors } = useTheme();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [assignedTopic, setAssignedTopic] = useState<string>(TOPICS[0]);
  const [password, setPassword] = useState("");

  const handleCreate = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      return;
    }
    await onSubmit({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      contactNumber: contactNumber.trim(),
      assignedTopic,
      password: password.trim(),
    });
    // Reset
    setFullName("");
    setEmail("");
    setContactNumber("");
    setAssignedTopic(TOPICS[0]);
    setPassword("");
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
              <UserPlus size={20} color={colors.primary} />
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Add New Faculty
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Input
              label="Full Name *"
              placeholder="e.g. Dr. Rajesh Kumar"
              value={fullName}
              onChangeText={setFullName}
            />

            <Input
              label="Email Address *"
              placeholder="faculty@eduintern.in"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Input
              label="Contact Number *"
              placeholder="e.g. 9876543210"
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
              label="Password *"
              placeholder="Set faculty portal password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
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
              title={loading ? "Creating..." : "Create Faculty"}
              variant="primary"
              onPress={handleCreate}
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
  modalFooter: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default CreateFacultyModal;

