// src/feature/admin/components/CashPaymentCard.tsx

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
  CreditCard,
  User,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { CashPayment } from "../types/admin.types";

interface CashPaymentCardProps {
  payment: CashPayment;
  onApprove: (studentId: string) => void;
  onReject: (studentId: string) => void;
  actionLoading?: boolean;
}

export function CashPaymentCard({
  payment,
  onApprove,
  onReject,
  actionLoading = false,
}: CashPaymentCardProps) {
  const { colors } = useTheme();

  const formattedAmount = (payment.amount / 100).toFixed(0);
  const dateStr = payment.createdAt
    ? new Date(payment.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "N/A";

  const getStatusBadge = () => {
    switch (payment.status) {
      case "pending":
        return <Badge label="Pending Approval" variant="warning" />;
      case "paid":
        return <Badge label="Approved" variant="success" />;
      case "failed":
        return <Badge label="Rejected" variant="danger" />;
      default:
        return <Badge label={payment.status} variant="neutral" />;
    }
  };

  return (
    <Card style={styles.card}>
      {/* Header Row */}
      <View style={styles.topRow}>
        <View style={styles.studentCol}>
          <Text style={[styles.name, { color: colors.textPrimary }]}>
            {payment.studentName}
          </Text>
          <Text style={[styles.roll, { color: colors.primary }]}>
            Roll: {payment.rollNumber}
          </Text>
        </View>

        <View style={styles.amountCol}>
          <Text style={[styles.amount, { color: colors.textPrimary }]}>
            ₹{formattedAmount}
          </Text>
          {getStatusBadge()}
        </View>
      </View>

      {/* Details Box */}
      <View style={[styles.detailsBox, { backgroundColor: colors.bgPrimary }]}>
        <View style={styles.infoRow}>
          <Mail size={13} color={colors.textTertiary} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]} numberOfLines={1}>
            {payment.email}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Phone size={13} color={colors.textTertiary} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            {payment.contactNumber}
          </Text>
        </View>

        {payment.organizationRegNo ? (
          <View style={styles.infoRow}>
            <Text style={[styles.regLabel, { color: colors.textTertiary }]}>Org Reg:</Text>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {payment.organizationRegNo}
            </Text>
          </View>
        ) : null}

        {payment.paymentId ? (
          <View style={styles.infoRow}>
            <Text style={[styles.regLabel, { color: colors.primary }]}>Payment ID:</Text>
            <Text style={[styles.infoText, { color: colors.textPrimary, fontWeight: "700" }]}>
              {payment.paymentId}
            </Text>
          </View>
        ) : null}

        <View style={styles.infoRow}>
          <Calendar size={13} color={colors.textTertiary} />
          <Text style={[styles.infoText, { color: colors.textTertiary }]}>
            Requested: {dateStr}
          </Text>
        </View>
      </View>

      {/* Action Buttons for Pending */}
      {payment.status === "pending" ? (
        <View style={[styles.actionsRow, { borderTopColor: colors.borderPrimary }]}>
          <Button
            title="Reject"
            variant="danger"
            size="sm"
            onPress={() => onReject(payment.studentId)}
            disabled={actionLoading}
            style={{ flex: 1 }}
          />
          <Button
            title="Approve Payment"
            variant="success"
            size="sm"
            onPress={() => onApprove(payment.studentId)}
            loading={actionLoading}
            disabled={actionLoading}
            style={{ flex: 1.5 }}
          />
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  studentCol: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  roll: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 2,
  },
  amountCol: {
    alignItems: "flex-end",
    gap: 4,
  },
  amount: {
    fontSize: 18,
    fontWeight: "bold",
  },
  detailsBox: {
    borderRadius: 10,
    padding: 10,
    gap: 6,
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoText: {
    fontSize: 12,
  },
  regLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  actionsRow: {
    flexDirection: "row",
    paddingTop: 10,
    borderTopWidth: 1,
    gap: 10,
  },
});

export default CashPaymentCard;

