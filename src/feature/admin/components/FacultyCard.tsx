// src/feature/admin/components/FacultyCard.tsx

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
  GraduationCap,
  BookOpen,
  Phone,
  Mail,
  Video,
  Radio,
  Eye,
  Edit,
  Trash2,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Faculty } from "../types/admin.types";

interface FacultyCardProps {
  faculty: Faculty;
  onViewClasses: (faculty: Faculty) => void;
  onEdit: (faculty: Faculty) => void;
  onDelete: (faculty: Faculty) => void;
  deleting?: boolean;
}

export function FacultyCard({
  faculty,
  onViewClasses,
  onEdit,
  onDelete,
  deleting = false,
}: FacultyCardProps) {
  const { colors } = useTheme();

  return (
    <Card style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.infoCol}>
          <Text style={[styles.name, { color: colors.textPrimary }]}>
            {faculty.fullName}
          </Text>
          <Text style={[styles.email, { color: colors.textTertiary }]}>
            {faculty.email}
          </Text>
        </View>

        <Badge
          label={faculty.isActive !== false ? "Active" : "Inactive"}
          variant={faculty.isActive !== false ? "success" : "neutral"}
        />
      </View>

      {/* Assigned Topic */}
      <View style={[styles.topicBox, { backgroundColor: colors.primary + "10" }]}>
        <BookOpen size={14} color={colors.primary} />
        <Text style={[styles.topicText, { color: colors.primary }]}>
          {faculty.assignedTopic}
        </Text>
      </View>

      {/* Meta Stats: Videos & Phone */}
      <View style={styles.metaRow}>
        <View style={styles.statChip}>
          <Video size={13} color={colors.info} />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>
            Videos: {faculty.totalVideos || 0}
          </Text>
        </View>

        <View style={styles.statChip}>
          <Radio size={13} color={colors.danger} />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>
            Live: {faculty.liveVideos || 0}
          </Text>
        </View>

        {faculty.contactNumber ? (
          <View style={styles.statChip}>
            <Phone size={13} color={colors.textTertiary} />
            <Text style={[styles.statText, { color: colors.textSecondary }]}>
              {faculty.contactNumber}
            </Text>
          </View>
        ) : null}
      </View>

      {/* Actions */}
      <View style={[styles.actionsRow, { borderTopColor: colors.borderPrimary }]}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: colors.primary + "15" }]}
          onPress={() => onViewClasses(faculty)}
        >
          <Eye size={14} color={colors.primary} />
          <Text style={[styles.btnText, { color: colors.primary }]}>View Classes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: colors.infoBg }]}
          onPress={() => onEdit(faculty)}
        >
          <Edit size={14} color={colors.info} />
          <Text style={[styles.btnText, { color: colors.infoText }]}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: colors.dangerBg }]}
          onPress={() => onDelete(faculty)}
          disabled={deleting}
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
    marginBottom: 8,
  },
  infoCol: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  email: {
    fontSize: 12,
    marginTop: 2,
  },
  topicBox: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  topicText: {
    fontSize: 12,
    fontWeight: "700",
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  statChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: "#F1F5F9",
  },
  statText: {
    fontSize: 11,
    fontWeight: "600",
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
    paddingHorizontal: 10,
    borderRadius: 8,
    gap: 4,
  },
  btnText: {
    fontSize: 12,
    fontWeight: "600",
  },
});

export default FacultyCard;

