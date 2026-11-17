// src/feature/admin/components/EditAgentCodeModal.tsx

import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X, Key } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Agent } from "../types/admin.types";

interface EditAgentCodeModalProps {
  visible: boolean;
  agent: Agent | null;
  onClose: () => void;
  onSubmit: (id: string, newCode: string) => Promise<void>;
  loading?: boolean;
}

export function EditAgentCodeModal({
  visible,
  agent,
  onClose,
  onSubmit,
  loading = false,
}: EditAgentCodeModalProps) {
  const { colors } = useTheme();
  const [code, setCode] = useState("");

  useEffect(() => {
    if (agent) {
      setCode(agent.agentCode || "");
    }
  }, [agent]);

  if (!agent) return null;

  const handleSave = async () => {
    if (!code.trim()) return;
    await onSubmit(agent._id, code.trim().toUpperCase());
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.titleRow}>
              <Key size={20} color={colors.primary} />
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Edit Agent Code
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <View style={[styles.infoBanner, { backgroundColor: colors.bgPrimary }]}>
              <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                Agent: <Text style={{ fontWeight: "700" }}>{agent.fullName}</Text>
              </Text>
              <Text style={[styles.infoText, { color: colors.textSecondary, marginTop: 4 }]}>
                Current Code: <Text style={{ fontWeight: "700", color: colors.primary }}>{agent.agentCode}</Text>
              </Text>
            </View>

            <Input
              label="New Agent Code *"
              value={code}
              onChangeText={(t) => setCode(t.toUpperCase())}
              placeholder="e.g. AGENT007"
              autoCapitalize="characters"
              helperText="This code must be unique and will be used for student referrals."
            />
          </View>

          <View style={[styles.modalFooter, { borderTopColor: colors.borderPrimary }]}>
            <Button
              title="Cancel"
              variant="secondary"
              onPress={onClose}
              style={{ flex: 1 }}
              disabled={loading}
            />
            <Button
              title={loading ? "Updating..." : "Update Code"}
              variant="primary"
              onPress={handleSave}
              loading={loading}
              style={{ flex: 1 }}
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
    justifyContent: "center",
    padding: 20,
  },
  modalBox: {
    borderRadius: 16,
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
  content: {
    padding: 16,
  },
  infoBanner: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },
  infoText: {
    fontSize: 13,
  },
  modalFooter: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default EditAgentCodeModal;

