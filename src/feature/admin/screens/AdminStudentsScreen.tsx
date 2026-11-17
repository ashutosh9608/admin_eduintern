// src/feature/admin/screens/AdminStudentsScreen.tsx

import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import {
  Search,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
  Users,
  RotateCcw,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import {
  useGetStudentsQuery,
  useGetFilterOptionsQuery,
  useUpdateStudentMutation,
  useDeleteStudentMutation,
  useCompleteAssessmentMutation,
  useUpdateTopicProgressMutation,
  useDeleteTopicProgressMutation,
} from "../api/adminApi";
import { AdminHeader } from "../components/AdminHeader";
import { StudentCard } from "../components/StudentCard";
import { StudentDetailModal } from "../components/StudentDetailModal";
import { EditStudentModal } from "../components/EditStudentModal";
import { UpdateAssessmentModal } from "../components/UpdateAssessmentModal";
import { ManageTopicModal } from "../components/ManageTopicModal";
import { FilterDrawerModal } from "../components/FilterDrawerModal";
import { BulkDocumentModal } from "../components/BulkDocumentModal";
import { AuthErrorFallback } from "../../auth/components/AuthErrorFallback";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Student, StudentFilterParams } from "../types/admin.types";

export function AdminStudentsScreen() {
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();

  // Search & Filter State
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(25);
  const [filters, setFilters] = useState<StudentFilterParams>({
    sortBy: "rollNumber",
    sortOrder: "asc",
    paymentFilter: "all",
    genderFilter: "all",
    collegeFilter: "all",
    universityFilter: "all",
    topicFilter: "all",
    feedbackFilter: "all",
    semesterFilter: "all",
    agentFilter: "all",
    sessionFilter: "all",
    gradeFilter: "all",
    certificateFilter: "all",
    passFailFilter: "all",
    amountFilter: "all",
  });

  // Modals state
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [assessmentModalVisible, setAssessmentModalVisible] = useState(false);
  const [manageTopicModalVisible, setManageTopicModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [bulkModalVisible, setBulkModalVisible] = useState(false);

  // API Queries
  const { data: filterData } = useGetFilterOptionsQuery();
  const {
    data: studentsData,
    isLoading,
    isFetching,
    error: studentsError,
    refetch,
  } = useGetStudentsQuery({
    page: currentPage,
    limit: itemsPerPage,
    search: search.trim(),
    ...filters,
  });

  const isAuthError =
    (studentsError as any)?.status === 401 || (studentsError as any)?.status === 403;

  if (isAuthError) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <AdminHeader title="Students Management" />
        <AuthErrorFallback
          title="Session Expired"
          message="Your administrative session has expired. Please sign in again to view student records."
          onRetry={refetch}
          isRetrying={isFetching}
        />
      </View>
    );
  }

  // Mutations
  const [updateStudent, { isLoading: isUpdating }] = useUpdateStudentMutation();
  const [deleteStudent] = useDeleteStudentMutation();
  const [completeAssessment, { isLoading: isSubmittingExam }] = useCompleteAssessmentMutation();
  const [updateTopicProgress, { isLoading: isUpdatingTopic }] = useUpdateTopicProgressMutation();
  const [deleteTopicProgress] = useDeleteTopicProgressMutation();

  const students = studentsData?.students || [];
  const pagination = studentsData?.pagination;
  const totalPages = pagination?.totalPages || 1;
  const totalStudents = pagination?.total || 0;

  // Handlers
  const handleView = (s: Student) => {
    setSelectedStudent(s);
    setDetailModalVisible(true);
  };

  const handleEdit = (s: Student) => {
    setSelectedStudent(s);
    setEditModalVisible(true);
  };

  const handleAssessment = (s: Student) => {
    setSelectedStudent(s);
    setAssessmentModalVisible(true);
  };

  const handleManageTopics = (s: Student) => {
    setSelectedStudent(s);
    setManageTopicModalVisible(true);
  };

  const handleDelete = (s: Student) => {
    Alert.alert(
      "Confirm Deletion",
      `Are you sure you want to delete ${s.fullName} (${s.rollNumber})? This action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const res = await deleteStudent(s._id).unwrap();
              if (res.ok) {
                showSuccess("Student deleted successfully");
                refetch();
              }
            } catch (err: any) {
              showError(err?.data?.error || "Failed to delete student");
            }
          },
        },
      ]
    );
  };

  const handleSaveStudent = async (id: string, updateData: Partial<Student>) => {
    try {
      const res = await updateStudent({ id, data: updateData }).unwrap();
      if (res.ok) {
        showSuccess("Student updated successfully");
        setEditModalVisible(false);
        refetch();
      }
    } catch (err: any) {
      showError(err?.data?.error || "Failed to update student");
    }
  };

  const handleCompleteAssessment = async (examData: {
    topic: string;
    score: number | string;
    grade: string;
    passed: boolean;
  }) => {
    if (!selectedStudent) return;
    try {
      const res = await completeAssessment({
        id: selectedStudent._id,
        ...examData,
      }).unwrap();
      if (res.ok) {
        showSuccess("Assessment updated successfully");
        setAssessmentModalVisible(false);
        refetch();
      }
    } catch (err: any) {
      showError(err?.data?.error || "Failed to submit assessment");
    }
  };

  const handleUpdateTopic = async (
    oldTopic: string,
    newTopic: string,
    score: any,
    grade: string
  ) => {
    if (!selectedStudent) return;
    try {
      const res = await updateTopicProgress({
        id: selectedStudent._id,
        oldTopic,
        newTopic,
        score,
        grade,
      }).unwrap();
      if (res.ok) {
        showSuccess("Topic record updated successfully");
        refetch();
      }
    } catch (err: any) {
      showError(err?.data?.error || "Failed to update topic");
    }
  };

  const handleDeleteTopic = async (topic: string) => {
    if (!selectedStudent) return;
    Alert.alert("Delete Topic", `Remove ${topic} from student progress?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const res = await deleteTopicProgress({
              id: selectedStudent._id,
              topic,
            }).unwrap();
            if (res.ok) {
              showSuccess("Topic removed");
              refetch();
            }
          } catch (err: any) {
            showError(err?.data?.error || "Failed to delete topic");
          }
        },
      },
    ]);
  };

  const handleBulkDocumentSelect = async (type: string) => {
    showSuccess(`Bulk generation request queued for ${type}`);
    setBulkModalVisible(false);
  };

  const clearAllFilters = () => {
    setFilters({
      sortBy: "rollNumber",
      sortOrder: "asc",
      paymentFilter: "all",
      genderFilter: "all",
      collegeFilter: "all",
      universityFilter: "all",
      topicFilter: "all",
      feedbackFilter: "all",
      semesterFilter: "all",
      agentFilter: "all",
      sessionFilter: "all",
      gradeFilter: "all",
      certificateFilter: "all",
      passFailFilter: "all",
      amountFilter: "all",
    });
    setSearch("");
    setCurrentPage(1);
  };

  const activeFilterCount = Object.values(filters).filter(
    (v) => v !== "all" && v !== "rollNumber" && v !== "asc"
  ).length;

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      {/* Header */}
      <AdminHeader
        title="Students Management"
        subtitle={`Total: ${totalStudents} registered students`}
        onRefresh={refetch}
      />

      {/* Search and Action Bar */}
      <View style={[styles.searchBarContainer, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        <View style={styles.searchInputRow}>
          <Input
            placeholder="Search by name, roll, email, phone..."
            value={search}
            onChangeText={(t) => {
              setSearch(t);
              setCurrentPage(1);
            }}
            containerStyle={{ flex: 1, marginBottom: 0 }}
            leftIcon={<Search size={16} color={colors.textTertiary} />}
          />

          <TouchableOpacity
            style={[
              styles.filterBtn,
              {
                backgroundColor: activeFilterCount > 0 ? colors.primary : colors.bgTertiary,
              },
            ]}
            onPress={() => setFilterModalVisible(true)}
          >
            <Filter
              size={18}
              color={activeFilterCount > 0 ? "#FFFFFF" : colors.textSecondary}
            />
            {activeFilterCount > 0 && (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.bulkBtn, { backgroundColor: colors.primary + "15" }]}
            onPress={() => setBulkModalVisible(true)}
          >
            <Download size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Active Filter Clear Tag */}
        {activeFilterCount > 0 && (
          <View style={styles.activeFilterRow}>
            <Text style={[styles.activeFilterText, { color: colors.textSecondary }]}>
              {activeFilterCount} active filters applied
            </Text>
            <TouchableOpacity onPress={clearAllFilters} style={styles.clearBtn}>
              <RotateCcw size={12} color={colors.primary} />
              <Text style={[styles.clearBtnText, { color: colors.primary }]}>Reset</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Students List */}
      <FlatList
        data={students}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <StudentCard
            student={item}
            onView={handleView}
            onEdit={handleEdit}
            onAssessment={handleAssessment}
            onManageTopics={handleManageTopics}
            onDelete={handleDelete}
          />
        )}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={refetch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          isLoading ? (
            <View style={styles.centerContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
                Loading students database...
              </Text>
            </View>
          ) : (
            <View style={styles.centerContainer}>
              <Users size={48} color={colors.textTertiary} />
              <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                No students found
              </Text>
              <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
                Try adjusting your search criteria or resetting filters.
              </Text>
              {activeFilterCount > 0 && (
                <Button
                  title="Reset Filters"
                  variant="outline"
                  size="sm"
                  onPress={clearAllFilters}
                  style={{ marginTop: 12 }}
                />
              )}
            </View>
          )
        }
        ListFooterComponent={
          totalPages > 1 ? (
            <View style={styles.paginationBar}>
              <TouchableOpacity
                onPress={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                style={[
                  styles.pageBtn,
                  { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary },
                  currentPage === 1 && { opacity: 0.4 },
                ]}
              >
                <ChevronLeft size={16} color={colors.textPrimary} />
                <Text style={[styles.pageBtnText, { color: colors.textPrimary }]}>Prev</Text>
              </TouchableOpacity>

              <Text style={[styles.pageInfo, { color: colors.textSecondary }]}>
                Page {currentPage} of {totalPages}
              </Text>

              <TouchableOpacity
                onPress={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                style={[
                  styles.pageBtn,
                  { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary },
                  currentPage === totalPages && { opacity: 0.4 },
                ]}
              >
                <Text style={[styles.pageBtnText, { color: colors.textPrimary }]}>Next</Text>
                <ChevronRight size={16} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
          ) : null
        }
      />

      {/* Modals */}
      <StudentDetailModal
        visible={detailModalVisible}
        student={selectedStudent}
        onClose={() => setDetailModalVisible(false)}
      />

      <EditStudentModal
        visible={editModalVisible}
        student={selectedStudent}
        onClose={() => setEditModalVisible(false)}
        onSubmit={handleSaveStudent}
        loading={isUpdating}
      />

      <UpdateAssessmentModal
        visible={assessmentModalVisible}
        student={selectedStudent}
        onClose={() => setAssessmentModalVisible(false)}
        onSubmit={handleCompleteAssessment}
        loading={isSubmittingExam}
      />

      <ManageTopicModal
        visible={manageTopicModalVisible}
        student={selectedStudent}
        onClose={() => setManageTopicModalVisible(false)}
        onUpdateTopic={handleUpdateTopic}
        onDeleteTopic={handleDeleteTopic}
        loading={isUpdatingTopic}
      />

      <FilterDrawerModal
        visible={filterModalVisible}
        filters={filters}
        uniqueOptions={filterData?.filterOptions || null}
        onClose={() => setFilterModalVisible(false)}
        onApplyFilters={(newFilters) => {
          setFilters(newFilters);
          setCurrentPage(1);
        }}
        onClearFilters={clearAllFilters}
      />

      <BulkDocumentModal
        visible={bulkModalVisible}
        studentCount={students.length}
        onClose={() => setBulkModalVisible(false)}
        onSelectType={handleBulkDocumentSelect}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBarContainer: {
    padding: 12,
    borderBottomWidth: 1,
  },
  searchInputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  filterBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#EF4444",
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },
  bulkBtn: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  activeFilterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  activeFilterText: {
    fontSize: 12,
    fontWeight: "500",
  },
  clearBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  clearBtnText: {
    fontSize: 12,
    fontWeight: "700",
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  centerContainer: {
    padding: 40,
    alignItems: "center",
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
  },
  emptyText: {
    fontSize: 13,
    textAlign: "center",
  },
  paginationBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
    paddingVertical: 10,
  },
  pageBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
  },
  pageBtnText: {
    fontSize: 12,
    fontWeight: "600",
  },
  pageInfo: {
    fontSize: 13,
    fontWeight: "600",
  },
});

export default AdminStudentsScreen;

