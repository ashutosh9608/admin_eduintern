// src/feature/admin/components/BulkDocumentModal.tsx

import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import {
  X,
  FileCheck,
  FileText,
  CalendarCheck,
  Download,
  AlertCircle,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Button } from "../../../components/ui/Button";

interface BulkDocumentModalProps {
  visible: boolean;
  studentCount: number;
  onClose: () => void;
  onSelectType: (type: string) => void;
  isDownloading?: boolean;
}

const DOCUMENT_TYPES = [
  {
    type: "certificate",
    title: "Download Certificates",
    desc: "Bulk certificates for students with issued status",
    icon: FileCheck,
    color: "#059669",
    bgColor: "#ECFDF5",
  },
  {
    type: "marksheet",
    title: "Download Marksheets",
    desc: "Grade marksheets for completed assessments",
    icon: FileText,
    color: "#4F46E5",
    bgColor: "#EEF2FF",
  },
  {
    type: "attendance",
    title: "Download Attendance",
    desc: "Monthly attendance sheets for students",
    icon: CalendarCheck,
    color: "#2563EB",
    bgColor: "#EFF6FF",
  },
  {
    type: "acceptance-letter",
    title: "Download Acceptance Letters",
    desc: "Formal internship acceptance letters",
    icon: FileText,
    color: "#9333EA",
    bgColor: "#FAF5FF",
  },
  {
    type: "consent-letter",
    title: "Download Consent Letters",
    desc: "Parent and college consent documents",
    icon: FileCheck,
    color: "#D97706",
    bgColor: "#FFFBEB",
  },
  {
    type: "cover-page",
    title: "Download Cover Pages",
    desc: "Official report cover pages",
    icon: FileText,
    color: "#0284C7",
    bgColor: "#F0F9FF",
  },
];

export function BulkDocumentModal({
  visible,
  studentCount,
  onClose,
  onSelectType,
  isDownloading = false,
}: BulkDocumentModalProps) {
  const { colors } = useTheme();

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.header, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.titleRow}>
              <Download size={20} color={colors.primary} />
              <Text style={[styles.title, { color: colors.textPrimary }]}>
                Bulk Document Generation
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <View style={[styles.infoBanner, { backgroundColor: colors.bgPrimary }]}>
              <AlertCircle size={16} color={colors.primary} />
              <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                Selected for current batch of <Text style={{ fontWeight: "700" }}>{studentCount}</Text> students on this page.
              </Text>
            </View>

            <View style={styles.list}>
              {DOCUMENT_TYPES.map((doc) => {
                const IconComponent = doc.icon;
                return (
                  <TouchableOpacity
                    key={doc.type}
                    style={[
                      styles.docCard,
                      { backgroundColor: colors.bgPrimary, borderColor: colors.borderPrimary },
                    ]}
                    onPress={() => onSelectType(doc.type)}
                    disabled={isDownloading}
                  >
                    <View style={[styles.iconBox, { backgroundColor: doc.bgColor }]}>
                      <IconComponent size={20} color={doc.color} />
                    </View>
                    <View style={styles.docTextCol}>
                      <Text style={[styles.docTitle, { color: colors.textPrimary }]}>
                        {doc.title}
                      </Text>
                      <Text style={[styles.docDesc, { color: colors.textTertiary }]}>
                        {doc.desc}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <View style={[styles.footer, { borderTopColor: colors.borderPrimary }]}>
            <Button title="Close" variant="secondary" onPress={onClose} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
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
    fontSize: 18,
    fontWeight: "bold",
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 16,
    gap: 12,
  },
  infoBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    gap: 10,
  },
  infoText: {
    fontSize: 12,
    flex: 1,
  },
  list: {
    gap: 10,
  },
  docCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  docTextCol: {
    flex: 1,
  },
  docTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  docDesc: {
    fontSize: 11,
    marginTop: 2,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
  },
});

export default BulkDocumentModal;

