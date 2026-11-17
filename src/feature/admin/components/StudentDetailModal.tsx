// src/feature/admin/components/StudentDetailModal.tsx

import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { X, User, BookOpen, GraduationCap, Phone, Award, Shield } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { Student } from "../types/admin.types";

interface StudentDetailModalProps {
  visible: boolean;
  student: Student | null;
  onClose: () => void;
}

export function StudentDetailModal({
  visible,
  student,
  onClose,
}: StudentDetailModalProps) {
  const { colors } = useTheme();

  if (!student) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          {/* Header */}
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                {student.fullName}
              </Text>
              <Text style={[styles.modalSubtitle, { color: colors.primary }]}>
                Roll Number: {student.rollNumber}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            {/* Academic Info */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.primary }]}>
                Academic Information
              </Text>
              <View style={[styles.grid, { backgroundColor: colors.bgPrimary }]}>
                <DetailRow label="College" value={student.collegeName} />
                <DetailRow label="University" value={student.universityName} />
                <DetailRow label="Degree" value={student.degree} />
                <DetailRow label="Department" value={student.department} />
                <DetailRow label="Major Subject" value={student.majorSubject} />
                <DetailRow label="Semester" value={student.classSemester} />
                <DetailRow label="Session" value={student.session} />
                <DetailRow label="Univ Reg No" value={student.universityRegistrationNumber} />
                <DetailRow label="Internship Topic" value={student.internshipTopic} />
              </View>
            </View>

            {/* Personal & Contact Info */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.primary }]}>
                Contact & Personal
              </Text>
              <View style={[styles.grid, { backgroundColor: colors.bgPrimary }]}>
                <DetailRow label="Email" value={student.email} />
                <DetailRow label="Phone" value={student.contactNumber} />
                <DetailRow label="Gender" value={student.gender} />
                <DetailRow label="Parent Name" value={student.parentName} />
                <DetailRow label="Password" value={student.password || "••••••••"} />
              </View>
            </View>

            {/* Emergency Contact */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.primary }]}>
                Emergency Contact
              </Text>
              <View style={[styles.grid, { backgroundColor: colors.bgPrimary }]}>
                <DetailRow label="Name" value={student.emergencyContactName} />
                <DetailRow label="Phone" value={student.emergencyContactNumber} />
                <DetailRow label="Relation" value={student.emergencyRelation} />
              </View>
            </View>

            {/* Payment Details */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.primary }]}>
                Payment Information
              </Text>
              <View style={[styles.grid, { backgroundColor: colors.bgPrimary }]}>
                <DetailRow
                  label="Status"
                  value={student.payment?.status || (student.hasPaid ? "Paid" : "Pending")}
                />
                <DetailRow
                  label="Amount"
                  value={student.payment?.amount ? `₹${student.payment.amount / 100}` : "N/A"}
                />
                <DetailRow label="Payment ID" value={student.payment?.paymentId} />
                <DetailRow label="Order ID" value={student.payment?.orderId} />
                <DetailRow label="Method" value={student.payment?.method} />
                {student.referral?.agentCode && (
                  <DetailRow label="Referred By" value={student.referral.agentCode} />
                )}
              </View>
            </View>

            {/* Topic Progress & Certificates */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.primary }]}>
                Topic Progress & Certifications
              </Text>
              {student.topicProgress && student.topicProgress.length > 0 ? (
                student.topicProgress.map((tp, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.topicCard,
                      { backgroundColor: colors.bgPrimary, borderColor: colors.borderPrimary },
                    ]}
                  >
                    <View style={styles.topicHeader}>
                      <Text style={[styles.topicName, { color: colors.textPrimary }]}>
                        {tp.topic}
                      </Text>
                      <Badge
                        label={tp.certificateIssued ? "Certified" : "In Progress"}
                        variant={tp.certificateIssued ? "success" : "warning"}
                      />
                    </View>
                    <View style={styles.topicMeta}>
                      <Text style={[styles.topicMetaText, { color: colors.textSecondary }]}>
                        Score: {tp.assessmentScore ?? "N/A"}% • Grade: {tp.grade || "N/A"}
                      </Text>
                      {tp.certificateId && (
                        <Text style={[styles.certId, { color: colors.primary }]}>
                          Certificate ID: {tp.certificateId}
                        </Text>
                      )}
                    </View>
                  </View>
                ))
              ) : (
                <Text style={[styles.emptyText, { color: colors.textMuted }]}>
                  No topic progress records found.
                </Text>
              )}
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={[styles.modalFooter, { borderTopColor: colors.borderPrimary }]}>
            <Button title="Close" variant="secondary" onPress={onClose} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

function DetailRow({ label, value }: { label: string; value?: string | number }) {
  const { colors } = useTheme();
  return (
    <View style={styles.detailRow}>
      <Text style={[styles.detailLabel, { color: colors.textTertiary }]}>{label}</Text>
      <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
        {value ? String(value) : "—"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalBox: {
    maxHeight: "90%",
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
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  modalSubtitle: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  grid: {
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: "500",
    flex: 1,
  },
  detailValue: {
    fontSize: 12,
    fontWeight: "600",
    flex: 2,
    textAlign: "right",
  },
  topicCard: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
    gap: 6,
  },
  topicHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  topicName: {
    fontSize: 14,
    fontWeight: "bold",
    flex: 1,
  },
  topicMeta: {
    gap: 2,
  },
  topicMetaText: {
    fontSize: 12,
  },
  certId: {
    fontSize: 11,
    fontWeight: "700",
  },
  emptyText: {
    fontSize: 12,
    fontStyle: "italic",
    paddingVertical: 6,
  },
  modalFooter: {
    padding: 16,
    borderTopWidth: 1,
  },
});

export default StudentDetailModal;

