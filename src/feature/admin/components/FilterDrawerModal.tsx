// src/feature/admin/components/FilterDrawerModal.tsx

import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { X, RotateCcw, Filter } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Button } from "../../../components/ui/Button";
import { UniqueFilterOptions } from "../types/admin.types";

interface FilterDrawerModalProps {
  visible: boolean;
  filters: any;
  uniqueOptions: UniqueFilterOptions | null;
  onClose: () => void;
  onApplyFilters: (newFilters: any) => void;
  onClearFilters: () => void;
}

export function FilterDrawerModal({
  visible,
  filters,
  uniqueOptions,
  onClose,
  onApplyFilters,
  onClearFilters,
}: FilterDrawerModalProps) {
  const { colors } = useTheme();
  const [localFilters, setLocalFilters] = React.useState(filters);

  React.useEffect(() => {
    setLocalFilters(filters);
  }, [filters, visible]);

  const update = (key: string, val: any) => {
    setLocalFilters((prev: any) => ({ ...prev, [key]: val }));
  };

  const apply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const renderChipGroup = (
    title: string,
    filterKey: string,
    options: { label: string; value: string }[]
  ) => {
    const selected = localFilters[filterKey] || "all";

    return (
      <View style={styles.groupContainer}>
        <Text style={[styles.groupTitle, { color: colors.textPrimary }]}>{title}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {options.map((opt) => {
            const isSelected = selected === opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                onPress={() => update(filterKey, opt.value)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.bgTertiary,
                    borderColor: isSelected ? colors.primary : colors.borderPrimary,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: isSelected ? "#FFFFFF" : colors.textSecondary },
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          {/* Header */}
          <View style={[styles.header, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.headerLeft}>
              <Filter size={20} color={colors.primary} />
              <Text style={[styles.title, { color: colors.textPrimary }]}>Filter Students</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            {/* Payment Filter */}
            {renderChipGroup("Payment Status", "paymentFilter", [
              { label: "All", value: "all" },
              { label: "Paid", value: "paid" },
              { label: "Pending", value: "unpaid" },
            ])}

            {/* Certificate Filter */}
            {renderChipGroup("Certificate Status", "certificateFilter", [
              { label: "All", value: "all" },
              { label: "Issued", value: "issued" },
              { label: "Not Issued", value: "not-issued" },
            ])}

            {/* Test / Pass-Fail */}
            {renderChipGroup("Assessment Test", "passFailFilter", [
              { label: "All", value: "all" },
              { label: "Passed (>=33%)", value: "pass" },
              { label: "Failed (<33%)", value: "fail" },
            ])}

            {/* Gender Filter */}
            {renderChipGroup("Gender", "genderFilter", [
              { label: "All", value: "all" },
              { label: "Male", value: "Male" },
              { label: "Female", value: "Female" },
              { label: "Other", value: "Other" },
            ])}

            {/* Sort Order */}
            {renderChipGroup("Sort Order", "sortOrder", [
              { label: "Descending", value: "desc" },
              { label: "Ascending", value: "asc" },
            ])}

            {/* Sort By */}
            {renderChipGroup("Sort Field", "sortBy", [
              { label: "Roll Number", value: "rollNumber" },
              { label: "Created Date", value: "createdAt" },
              { label: "Full Name", value: "fullName" },
              { label: "College", value: "collegeName" },
            ])}

            {/* Sessions if available */}
            {uniqueOptions?.sessions && uniqueOptions.sessions.length > 0 && (
              renderChipGroup(
                "Academic Session",
                "sessionFilter",
                [
                  { label: "All Sessions", value: "all" },
                  ...uniqueOptions.sessions.map((s) => ({ label: s, value: s })),
                ]
              )
            )}

            {/* Topics */}
            {uniqueOptions?.topics && uniqueOptions.topics.length > 0 && (
              renderChipGroup(
                "Internship Topic",
                "topicFilter",
                [
                  { label: "All Topics", value: "all" },
                  ...uniqueOptions.topics.map((t) => ({ label: t, value: t })),
                ]
              )
            )}

            {/* Colleges */}
            {uniqueOptions?.colleges && uniqueOptions.colleges.length > 0 && (
              renderChipGroup(
                "Colleges",
                "collegeFilter",
                [
                  { label: "All Colleges", value: "all" },
                  ...uniqueOptions.colleges.slice(0, 15).map((c) => ({ label: c, value: c })),
                ]
              )
            )}

            {/* Universities */}
            {uniqueOptions?.universities && uniqueOptions.universities.length > 0 && (
              renderChipGroup(
                "Universities",
                "universityFilter",
                [
                  { label: "All Universities", value: "all" },
                  ...uniqueOptions.universities.slice(0, 15).map((u) => ({ label: u, value: u })),
                ]
              )
            )}
          </ScrollView>

          {/* Footer */}
          <View style={[styles.footer, { borderTopColor: colors.borderPrimary }]}>
            <Button
              title="Reset All"
              variant="secondary"
              icon={<RotateCcw size={16} color={colors.textPrimary} />}
              onPress={() => {
                onClearFilters();
                onClose();
              }}
              style={{ flex: 1 }}
            />
            <Button
              title="Apply Filters"
              variant="primary"
              onPress={apply}
              style={{ flex: 1.5 }}
            />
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
  headerLeft: {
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
    gap: 16,
  },
  groupContainer: {
    gap: 8,
  },
  groupTitle: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  chipRow: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default FilterDrawerModal;

