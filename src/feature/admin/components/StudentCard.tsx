// src/feature/admin/components/StudentCard.tsx

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
  User,
  Phone,
  Mail,
  GraduationCap,
  BookOpen,
  Calendar,
  Award,
  Edit,
  Trash2,
  FileCheck,
  CheckCircle2,
  XCircle,
  Eye,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Student } from "../types/admin.types";

interface StudentCardProps {
  student: Student;
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onAssessment: (student: Student) => void;
  onManageTopics: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export function StudentCard({
  student,
  onView,
  onEdit,
  onAssessment,
  onManageTopics,
  onDelete,
}: StudentCardProps) {
  const { colors } = useTheme();

  // Payment Status
  const isPaid = student.payment?.status === "paid" || student.hasPaid;
  const paymentAmount = student.payment?.amount
    ? `₹${student.payment.amount / 100}`
    : isPaid
    ? "Paid"
    : "Unpaid";

  // Certificate Status
  const certificateIssued =
    student.topicProgress?.some((t) => t.certificateIssued) ||
    student.topicProgress?.some((t) => !!t.certificateId);

  // Score & Test Status
  const currentTopic = student.internshipTopic;
  const topicProg = student.topicProgress?.find((t) => t.topic === currentTopic);
  const hasAssessment = !!topicProg?.assessmentDone;
  const score = topicProg?.assessmentScore;
  const isPassed = typeof score === "number" ? score >= 33 : false;

  return (
    <Card style={styles.card}>
      {/* Top Row: Name, Roll Number, Badges */}
      <View style={styles.topRow}>
        <View style={styles.studentInfo}>
          <Text style={[styles.name, { color: colors.textPrimary }]}>
            {student.fullName || "Unnamed Student"}
          </Text>
          <Text style={[styles.rollNumber, { color: colors.primary }]}>
            Roll: {student.rollNumber || "N/A"}
          </Text>
        </View>

        <Badge
          label={isPaid ? `Paid (${paymentAmount})` : "Pending"}
          variant={isPaid ? "success" : "danger"}
        />
      </View>

      {/* Meta Badges */}
      <View style={styles.badgesRow}>
        <Badge
          label={certificateIssued ? "Certificate: Issued" : "Certificate: No"}
          variant={certificateIssued ? "success" : "neutral"}
        />

        {hasAssessment ? (
          <Badge
            label={`${isPassed ? "Pass" : "Fail"} (${score}%)`}
            variant={isPassed ? "success" : "danger"}
          />
        ) : (
          <Badge label="Test Pending" variant="warning" />
        )}

        {student.referral?.agentCode && (
          <Badge
            label={`Agent: ${student.referral.agentCode}`}
            variant="info"
          />
        )}
      </View>

      {/* Details Section */}
      <View style={styles.detailsSection}>
        <View style={styles.detailItem}>
          <BookOpen size={14} color={colors.textTertiary} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]} numberOfLines={1}>
            {student.internshipTopic || "No Topic Assigned"}
          </Text>
        </View>

        <View style={styles.detailItem}>
          <GraduationCap size={14} color={colors.textTertiary} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]} numberOfLines={1}>
            {student.collegeName || "College N/A"} • {student.universityName || "Univ N/A"}
          </Text>
        </View>

        <View style={styles.contactRow}>
          <View style={[styles.detailItem, { flex: 1 }]}>
            <Phone size={14} color={colors.textTertiary} />
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>
              {student.contactNumber || "N/A"}
            </Text>
          </View>
          <View style={[styles.detailItem, { flex: 1 }]}>
            <Mail size={14} color={colors.textTertiary} />
            <Text style={[styles.detailText, { color: colors.textSecondary }]} numberOfLines={1}>
              {student.email || "N/A"}
            </Text>
          </View>
        </View>
      </View>

      {/* Actions Toolbar */}
      <View style={[styles.actionsRow, { borderTopColor: colors.borderPrimary }]}>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.primary + "15" }]}
          onPress={() => onView(student)}
        >
          <Eye size={14} color={colors.primary} />
          <Text style={[styles.actionBtnText, { color: colors.primary }]}>Details</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.infoBg }]}
          onPress={() => onEdit(student)}
        >
          <Edit size={14} color={colors.info} />
          <Text style={[styles.actionBtnText, { color: colors.infoText }]}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.successBg }]}
          onPress={() => onAssessment(student)}
        >
          <Award size={14} color={colors.success} />
          <Text style={[styles.actionBtnText, { color: colors.successText }]}>Exam</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.bgTertiary }]}
          onPress={() => onManageTopics(student)}
        >
          <FileCheck size={14} color={colors.textSecondary} />
          <Text style={[styles.actionBtnText, { color: colors.textSecondary }]}>Topics</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.dangerBg }]}
          onPress={() => onDelete(student)}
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
  studentInfo: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  rollNumber: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 10,
  },
  detailsSection: {
    gap: 6,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  contactRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailText: {
    fontSize: 12,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
    borderTopWidth: 1,
    gap: 6,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    gap: 4,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: "600",
  },
});

export default StudentCard;

