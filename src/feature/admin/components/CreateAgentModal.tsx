// src/feature/admin/components/CreateAgentModal.tsx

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
import { X, Award, Key } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Agent } from "../types/admin.types";

interface CreateAgentModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Agent> & { password?: string }) => Promise<void>;
  loading?: boolean;
}

export function CreateAgentModal({
  visible,
  onClose,
  onSubmit,
  loading = false,
}: CreateAgentModalProps) {
  const { colors } = useTheme();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [agentCode, setAgentCode] = useState("");
  const [commissionRate, setCommissionRate] = useState("50");
  const [password, setPassword] = useState("");

  const handleCreate = async () => {
    if (!fullName.trim() || !email.trim() || !agentCode.trim() || !password.trim()) {
      return;
    }
    await onSubmit({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      contactNumber: contactNumber.trim(),
      agentCode: agentCode.trim().toUpperCase(),
      commissionRate: Number(commissionRate) || 50,
      password: password.trim(),
    });
    // Reset
    setFullName("");
    setEmail("");
    setContactNumber("");
    setAgentCode("");
    setCommissionRate("50");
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
            <View style={styles.titleRow}>
              <Award size={20} color={colors.primary} />
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Create New Agent
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Input
              label="Full Name *"
              placeholder="e.g. Rohit Sharma"
              value={fullName}
              onChangeText={setFullName}
            />

            <Input
              label="Email Address *"
              placeholder="agent@eduintern.in"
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

            <Input
              label="Agent Referral Code *"
              placeholder="e.g. ROHIT01"
              value={agentCode}
              onChangeText={(t) => setAgentCode(t.toUpperCase())}
              autoCapitalize="characters"
              helperText="This unique code is used in referral links."
            />

            <Input
              label="Commission Rate (₹ per student)"
              placeholder="50"
              value={commissionRate}
              onChangeText={setCommissionRate}
              keyboardType="numeric"
            />

            <Input
              label="Portal Password *"
              placeholder="Set agent login password"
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
              title={loading ? "Creating..." : "Create Agent"}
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
  modalFooter: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default CreateAgentModal;

