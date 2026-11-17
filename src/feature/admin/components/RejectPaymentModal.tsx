// src/feature/admin/components/RejectPaymentModal.tsx

import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X, AlertTriangle } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

interface RejectPaymentModalProps {
  visible: boolean;
  studentId: string | null;
  onClose: () => void;
  onConfirmReject: (studentId: string, reason: string) => Promise<void>;
  loading?: boolean;
}

export function RejectPaymentModal({
  visible,
  studentId,
  onClose,
  onConfirmReject,
  loading = false,
}: RejectPaymentModalProps) {
  const { colors } = useTheme();
  const [reason, setReason] = useState("");

  if (!studentId) return null;

  const handleConfirm = async () => {
    if (!reason.trim()) return;
    await onConfirmReject(studentId, reason.trim());
    setReason("");
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.header, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.titleRow}>
              <AlertTriangle size={20} color={colors.danger} />
              <Text style={[styles.title, { color: colors.textPrimary }]}>
                Reject Cash Payment
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <Text style={[styles.desc, { color: colors.textSecondary }]}>
              Please provide a clear reason for rejecting this cash payment request. This will be recorded for audit and student notification.
            </Text>

            <Input
              label="Reason for Rejection *"
              placeholder="e.g. Payment not received in office, invalid student details..."
              value={reason}
              onChangeText={setReason}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={[styles.footer, { borderTopColor: colors.borderPrimary }]}>
            <Button
              title="Cancel"
              variant="secondary"
              onPress={onClose}
              style={{ flex: 1 }}
              disabled={loading}
            />
            <Button
              title={loading ? "Rejecting..." : "Confirm Reject"}
              variant="danger"
              onPress={handleConfirm}
              loading={loading}
              disabled={!reason.trim()}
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
    justifyContent: "center",
    padding: 20,
  },
  modalBox: {
    borderRadius: 16,
    overflow: "hidden",
  },
  header: {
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
  title: {
    fontSize: 17,
    fontWeight: "bold",
  },
  closeBtn: {
    padding: 6,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  desc: {
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default RejectPaymentModal;

