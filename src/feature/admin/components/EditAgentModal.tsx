// src/feature/admin/components/EditAgentModal.tsx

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
import { Agent } from "../types/admin.types";

interface EditAgentModalProps {
  visible: boolean;
  agent: Agent | null;
  onClose: () => void;
  onSubmit: (id: string, data: Partial<Agent>) => Promise<void>;
  loading?: boolean;
}

export function EditAgentModal({
  visible,
  agent,
  onClose,
  onSubmit,
  loading = false,
}: EditAgentModalProps) {
  const { colors } = useTheme();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [commissionRate, setCommissionRate] = useState("50");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (agent) {
      setFullName(agent.fullName || "");
      setEmail(agent.email || "");
      setContactNumber(agent.contactNumber || "");
      setCommissionRate(String(agent.commissionRate || 50));
      setIsActive(agent.isActive !== false);
    }
  }, [agent]);

  if (!agent) return null;

  const handleUpdate = async () => {
    await onSubmit(agent._id, {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      contactNumber: contactNumber.trim(),
      commissionRate: Number(commissionRate) || 50,
      isActive,
    });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.titleRow}>
              <Edit size={20} color={colors.primary} />
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Edit Agent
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

            <Input
              label="Commission Rate (₹ per student)"
              value={commissionRate}
              onChangeText={setCommissionRate}
              keyboardType="numeric"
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
                Active Agent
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
              title={loading ? "Updating..." : "Update Agent"}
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
  titleRow: {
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

export default EditAgentModal;

