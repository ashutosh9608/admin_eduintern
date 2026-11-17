// src/feature/admin/components/EditStudentModal.tsx

import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Student } from "../types/admin.types";

interface EditStudentModalProps {
  visible: boolean;
  student: Student | null;
  onClose: () => void;
  onSubmit: (id: string, data: Partial<Student>) => Promise<void>;
  loading?: boolean;
}

export function EditStudentModal({
  visible,
  student,
  onClose,
  onSubmit,
  loading = false,
}: EditStudentModalProps) {
  const { colors } = useTheme();

  const [formData, setFormData] = useState({
    fullName: "",
    gender: "Male",
    parentName: "",
    contactNumber: "",
    email: "",
    rollNumber: "",
    universityRegistrationNumber: "",
    collegeName: "",
    universityName: "",
    degree: "",
    department: "",
    majorSubject: "",
    classSemester: "",
    session: "",
    internshipTopic: "",
    password: "",
    internshipStart: "",
    internshipEnd: "",
    emergencyContactName: "",
    emergencyContactNumber: "",
    emergencyRelation: "",
  });

  useEffect(() => {
    if (student) {
      setFormData({
        fullName: student.fullName || "",
        gender: student.gender || "Male",
        parentName: student.parentName || "",
        contactNumber: student.contactNumber || "",
        email: student.email || "",
        rollNumber: student.rollNumber || "",
        universityRegistrationNumber: student.universityRegistrationNumber || "",
        collegeName: student.collegeName || "",
        universityName: student.universityName || "",
        degree: student.degree || "",
        department: student.department || "",
        majorSubject: student.majorSubject || "",
        classSemester: student.classSemester || "",
        session: student.session || "",
        internshipTopic: student.internshipTopic || "",
        password: student.password || "",
        internshipStart: student.internshipStart
          ? String(student.internshipStart).split("T")[0]
          : "",
        internshipEnd: student.internshipEnd
          ? String(student.internshipEnd).split("T")[0]
          : "",
        emergencyContactName: student.emergencyContactName || "",
        emergencyContactNumber: student.emergencyContactNumber || "",
        emergencyRelation: student.emergencyRelation || "",
      });
    }
  }, [student]);

  if (!student) return null;

  const handleSave = async () => {
    await onSubmit(student._id, formData);
  };

  const updateField = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          {/* Header */}
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Edit Student Details
              </Text>
              <Text style={[styles.modalSubtitle, { color: colors.primary }]}>
                Roll: {student.rollNumber}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={[styles.sectionHeading, { color: colors.primary }]}>Personal Details</Text>
            <Input
              label="Full Name"
              value={formData.fullName}
              onChangeText={(t) => updateField("fullName", t)}
            />
            <Input
              label="Email"
              value={formData.email}
              onChangeText={(t) => updateField("email", t)}
              keyboardType="email-address"
            />
            <Input
              label="Contact Number"
              value={formData.contactNumber}
              onChangeText={(t) => updateField("contactNumber", t)}
              keyboardType="phone-pad"
            />
            <Input
              label="Parent / Guardian Name"
              value={formData.parentName}
              onChangeText={(t) => updateField("parentName", t)}
            />
            <Input
              label="Gender (Male / Female / Other)"
              value={formData.gender}
              onChangeText={(t) => updateField("gender", t)}
            />

            <Text style={[styles.sectionHeading, { color: colors.primary }]}>Academic Details</Text>
            <Input
              label="Roll Number"
              value={formData.rollNumber}
              onChangeText={(t) => updateField("rollNumber", t)}
            />
            <Input
              label="University Registration Number"
              value={formData.universityRegistrationNumber}
              onChangeText={(t) => updateField("universityRegistrationNumber", t)}
            />
            <Input
              label="College Name"
              value={formData.collegeName}
              onChangeText={(t) => updateField("collegeName", t)}
            />
            <Input
              label="University Name"
              value={formData.universityName}
              onChangeText={(t) => updateField("universityName", t)}
            />
            <Input
              label="Degree (e.g. BCA, B.Tech, B.Sc)"
              value={formData.degree}
              onChangeText={(t) => updateField("degree", t)}
            />
            <Input
              label="Department"
              value={formData.department}
              onChangeText={(t) => updateField("department", t)}
            />
            <Input
              label="Major Subject"
              value={formData.majorSubject}
              onChangeText={(t) => updateField("majorSubject", t)}
            />
            <Input
              label="Semester"
              value={formData.classSemester}
              onChangeText={(t) => updateField("classSemester", t)}
            />
            <Input
              label="Session"
              value={formData.session}
              onChangeText={(t) => updateField("session", t)}
            />
            <Input
              label="Internship Topic"
              value={formData.internshipTopic}
              onChangeText={(t) => updateField("internshipTopic", t)}
            />

            <Text style={[styles.sectionHeading, { color: colors.primary }]}>Dates & Credentials</Text>
            <Input
              label="Internship Start Date (YYYY-MM-DD)"
              value={formData.internshipStart}
              onChangeText={(t) => updateField("internshipStart", t)}
            />
            <Input
              label="Internship End Date (YYYY-MM-DD)"
              value={formData.internshipEnd}
              onChangeText={(t) => updateField("internshipEnd", t)}
            />
            <Input
              label="Student Password"
              value={formData.password}
              onChangeText={(t) => updateField("password", t)}
            />

            <Text style={[styles.sectionHeading, { color: colors.primary }]}>Emergency Contact</Text>
            <Input
              label="Emergency Contact Name"
              value={formData.emergencyContactName}
              onChangeText={(t) => updateField("emergencyContactName", t)}
            />
            <Input
              label="Emergency Contact Number"
              value={formData.emergencyContactNumber}
              onChangeText={(t) => updateField("emergencyContactNumber", t)}
              keyboardType="phone-pad"
            />
            <Input
              label="Relation"
              value={formData.emergencyRelation}
              onChangeText={(t) => updateField("emergencyRelation", t)}
            />
          </ScrollView>

          {/* Footer Buttons */}
          <View style={[styles.modalFooter, { borderTopColor: colors.borderPrimary }]}>
            <Button
              title="Cancel"
              variant="secondary"
              onPress={onClose}
              style={{ flex: 1 }}
              disabled={loading}
            />
            <Button
              title={loading ? "Saving..." : "Save Changes"}
              variant="primary"
              onPress={handleSave}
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
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 16,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 10,
    marginBottom: 8,
  },
  modalFooter: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default EditStudentModal;

