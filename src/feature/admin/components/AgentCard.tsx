// src/feature/admin/components/AgentCard.tsx

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
  Key,
  Phone,
  Mail,
  Users,
  Award,
  Edit,
  Trash2,
  Power,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Agent } from "../types/admin.types";

interface AgentCardProps {
  agent: Agent;
  onEditCode: (agent: Agent) => void;
  onEdit: (agent: Agent) => void;
  onToggleStatus: (agent: Agent) => void;
  onDelete: (agent: Agent) => void;
  actionLoading?: boolean;
}

export function AgentCard({
  agent,
  onEditCode,
  onEdit,
  onToggleStatus,
  onDelete,
  actionLoading = false,
}: AgentCardProps) {
  const { colors } = useTheme();

  return (
    <Card style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.infoCol}>
          <Text style={[styles.name, { color: colors.textPrimary }]}>
            {agent.fullName}
          </Text>
          <View style={styles.codeRow}>
            <Key size={13} color={colors.primary} />
            <Text style={[styles.code, { color: colors.primary }]}>
              {agent.agentCode}
            </Text>
          </View>
        </View>

        <Badge
          label={agent.isActive ? "Active" : "Inactive"}
          variant={agent.isActive ? "success" : "danger"}
        />
      </View>

      {/* Metrics Row */}
      <View style={[styles.metricsBox, { backgroundColor: colors.bgPrimary }]}>
        <View style={styles.metricItem}>
          <Text style={[styles.metricLabel, { color: colors.textTertiary }]}>Rate</Text>
          <Text style={[styles.metricVal, { color: colors.textPrimary }]}>
            ₹{agent.commissionRate}/std
          </Text>
        </View>

        <View style={styles.metricItem}>
          <Text style={[styles.metricLabel, { color: colors.textTertiary }]}>Referrals</Text>
          <Text style={[styles.metricVal, { color: colors.textPrimary }]}>
            {agent.totalReferrals || 0} ({agent.totalPaidReferrals || 0} paid)
          </Text>
        </View>

        <View style={styles.metricItem}>
          <Text style={[styles.metricLabel, { color: colors.textTertiary }]}>Commission</Text>
          <Text style={[styles.metricVal, { color: colors.success }]}>
            ₹{agent.totalCommissionEarned || 0}
          </Text>
        </View>
      </View>

      {/* Contacts */}
      <View style={styles.contactRow}>
        <View style={styles.contactItem}>
          <Phone size={13} color={colors.textTertiary} />
          <Text style={[styles.contactText, { color: colors.textSecondary }]}>
            {agent.contactNumber || "N/A"}
          </Text>
        </View>
        <View style={styles.contactItem}>
          <Mail size={13} color={colors.textTertiary} />
          <Text style={[styles.contactText, { color: colors.textSecondary }]} numberOfLines={1}>
            {agent.email}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={[styles.actionsRow, { borderTopColor: colors.borderPrimary }]}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: colors.primary + "15" }]}
          onPress={() => onEditCode(agent)}
        >
          <Key size={14} color={colors.primary} />
          <Text style={[styles.btnText, { color: colors.primary }]}>Code</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: colors.infoBg }]}
          onPress={() => onEdit(agent)}
        >
          <Edit size={14} color={colors.info} />
          <Text style={[styles.btnText, { color: colors.infoText }]}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.btn,
            { backgroundColor: agent.isActive ? colors.warningBg : colors.successBg },
          ]}
          onPress={() => onToggleStatus(agent)}
          disabled={actionLoading}
        >
          <Power size={14} color={agent.isActive ? colors.warningText : colors.success} />
          <Text
            style={[
              styles.btnText,
              { color: agent.isActive ? colors.warningText : colors.successText },
            ]}
          >
            {agent.isActive ? "Deactivate" : "Activate"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: colors.dangerBg }]}
          onPress={() => onDelete(agent)}
          disabled={actionLoading}
        >
          <Trash2 size={14} color={colors.danger} />
        </TouchableOpacity>
      </View>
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
  infoCol: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  codeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 3,
  },
  code: {
    fontSize: 12,
    fontWeight: "700",
  },
  metricsBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  metricItem: {
    alignItems: "center",
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: "500",
  },
  metricVal: {
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
  },
  contactRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flex: 1,
  },
  contactText: {
    fontSize: 12,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingTop: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    gap: 4,
  },
  btnText: {
    fontSize: 12,
    fontWeight: "600",
  },
});

export default AgentCard;

