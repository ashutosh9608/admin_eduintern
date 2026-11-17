// src/feature/admin/screens/AdminFacultyScreen.tsx

import React, { useState } from "react";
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
import { useRouter } from "expo-router";
import { Search, Plus, GraduationCap } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import {
  useGetFacultyQuery,
  useCreateFacultyMutation,
  useUpdateFacultyMutation,
  useDeleteFacultyMutation,
} from "../api/adminApi";
import { AdminHeader } from "../components/AdminHeader";
import { FacultyCard } from "../components/FacultyCard";
import { CreateFacultyModal } from "../components/CreateFacultyModal";
import { EditFacultyModal } from "../components/EditFacultyModal";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Faculty } from "../types/admin.types";
import { AuthErrorFallback } from "../../auth/components/AuthErrorFallback";

export function AdminFacultyScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();

  const [search, setSearch] = useState("");
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);

  const { data, isLoading, isFetching, error, refetch } = useGetFacultyQuery();
  const isAuthError = (error as any)?.status === 401 || (error as any)?.status === 403;
  const [createFaculty, { isLoading: isCreating }] = useCreateFacultyMutation();
  const [updateFaculty, { isLoading: isUpdating }] = useUpdateFacultyMutation();
  const [deleteFaculty, { isLoading: isDeleting }] = useDeleteFacultyMutation();

  const facultyList = data?.faculty || [];

  const filteredFaculty = facultyList.filter((f) =>
    `${f.fullName} ${f.email} ${f.assignedTopic} ${f.contactNumber}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleCreate = async (formData: Partial<Faculty> & { password?: string }) => {
    try {
      await createFaculty(formData).unwrap();
      showSuccess("Faculty created successfully!");
      setCreateModalVisible(false);
      refetch();
    } catch (err: any) {
      showError(err?.data?.error || "Failed to create faculty");
    }
  };

  const handleUpdate = async (id: string, formData: Partial<Faculty>) => {
    try {
      await updateFaculty({ id, data: formData }).unwrap();
      showSuccess("Faculty updated successfully!");
      setEditModalVisible(false);
      setSelectedFaculty(null);
      refetch();
    } catch (err: any) {
      showError(err?.data?.error || "Failed to update faculty");
    }
  };

  const handleDelete = (faculty: Faculty) => {
    Alert.alert(
      "Delete Faculty",
      `Are you sure you want to delete ${faculty.fullName}? This will also disassociate their recorded sessions.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteFaculty(faculty._id).unwrap();
              showSuccess("Faculty deleted successfully");
              refetch();
            } catch (err: any) {
              showError(err?.data?.error || "Failed to delete faculty");
            }
          },
        },
      ]
    );
  };

  const handleViewClasses = (faculty: Faculty) => {
    router.push({
      pathname: "/(app)/classes",
      params: { topic: faculty.assignedTopic },
    } as any);
  };

  if (isAuthError) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <AdminHeader title="Faculty Management" />
        <AuthErrorFallback
          title="Session Expired"
          message="Your administrative session has expired. Please sign in again to manage faculty."
          onRetry={refetch}
          isRetrying={isFetching}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      {/* Header */}
      <AdminHeader
        title="Faculty Management"
        subtitle={`Total: ${facultyList.length} faculty instructors`}
        onRefresh={refetch}
        rightAction={
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={() => setCreateModalVisible(true)}
          >
            <Plus size={16} color="#FFFFFF" />
            <Text style={styles.addBtnText}>Add Faculty</Text>
          </TouchableOpacity>
        }
      />

      {/* Search Bar */}
      <View style={[styles.searchBox, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        <Input
          placeholder="Search faculty by name, topic, email..."
          value={search}
          onChangeText={setSearch}
          containerStyle={{ marginBottom: 0 }}
          leftIcon={<Search size={16} color={colors.textTertiary} />}
        />
      </View>

      {/* List */}
      <FlatList
        data={filteredFaculty}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <FacultyCard
            faculty={item}
            onViewClasses={handleViewClasses}
            onEdit={(f) => {
              setSelectedFaculty(f);
              setEditModalVisible(true);
            }}
            onDelete={handleDelete}
            deleting={isDeleting}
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
                Loading faculty instructors...
              </Text>
            </View>
          ) : (
            <View style={styles.centerContainer}>
              <GraduationCap size={48} color={colors.textTertiary} />
              <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                No faculty found
              </Text>
              <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
                {search ? "No faculty match your search filter." : "Click Add Faculty to add instructors."}
              </Text>
              <Button
                title="Add New Faculty"
                variant="primary"
                onPress={() => setCreateModalVisible(true)}
                style={{ marginTop: 12 }}
              />
            </View>
          )
        }
      />

      {/* Modals */}
      <CreateFacultyModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        onSubmit={handleCreate}
        loading={isCreating}
      />

      <EditFacultyModal
        visible={editModalVisible}
        faculty={selectedFaculty}
        onClose={() => {
          setEditModalVisible(false);
          setSelectedFaculty(null);
        }}
        onSubmit={handleUpdate}
        loading={isUpdating}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  addBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  searchBox: {
    padding: 12,
    borderBottomWidth: 1,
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
});

export default AdminFacultyScreen;

