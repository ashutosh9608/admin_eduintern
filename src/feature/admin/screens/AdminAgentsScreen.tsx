// src/feature/admin/screens/AdminAgentsScreen.tsx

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
import { Search, Plus, Award, Users, Key } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import {
  useGetAgentsQuery,
  useCreateAgentMutation,
  useUpdateAgentMutation,
  useDeleteAgentMutation,
} from "../api/adminApi";
import { AdminHeader } from "../components/AdminHeader";
import { AgentCard } from "../components/AgentCard";
import { CreateAgentModal } from "../components/CreateAgentModal";
import { EditAgentModal } from "../components/EditAgentModal";
import { EditAgentCodeModal } from "../components/EditAgentCodeModal";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { Agent } from "../types/admin.types";
import { AuthErrorFallback } from "../../auth/components/AuthErrorFallback";

export function AdminAgentsScreen() {
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();

  const [search, setSearch] = useState("");
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editCodeModalVisible, setEditCodeModalVisible] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const { data, isLoading, isFetching, error, refetch } = useGetAgentsQuery();
  const isAuthError = (error as any)?.status === 401 || (error as any)?.status === 403;
  const [createAgent, { isLoading: isCreating }] = useCreateAgentMutation();
  const [updateAgent, { isLoading: isUpdating }] = useUpdateAgentMutation();
  const [deleteAgent, { isLoading: isDeleting }] = useDeleteAgentMutation();

  const agents = data?.agents || [];

  // Summary Metrics
  const totalAgents = agents.length;
  const totalReferrals = agents.reduce((sum, a) => sum + (a.totalReferrals || 0), 0);
  const totalPaidReferrals = agents.reduce((sum, a) => sum + (a.totalPaidReferrals || 0), 0);
  const totalCommission = agents.reduce((sum, a) => sum + (a.totalCommissionEarned || 0), 0);

  const filteredAgents = agents.filter(
    (a) =>
      a.fullName.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase()) ||
      a.agentCode.toLowerCase().includes(search.toLowerCase()) ||
      a.contactNumber.includes(search)
  );

  const handleCreate = async (formData: Partial<Agent> & { password?: string }) => {
    try {
      await createAgent(formData).unwrap();
      showSuccess("Agent created successfully!");
      setCreateModalVisible(false);
      refetch();
    } catch (err: any) {
      showError(err?.data?.error || "Failed to create agent");
    }
  };

  const handleUpdate = async (id: string, formData: Partial<Agent>) => {
    try {
      await updateAgent({ id, data: formData }).unwrap();
      showSuccess("Agent updated successfully!");
      setEditModalVisible(false);
      setSelectedAgent(null);
      refetch();
    } catch (err: any) {
      showError(err?.data?.error || "Failed to update agent");
    }
  };

  const handleUpdateCode = async (id: string, newCode: string) => {
    try {
      await updateAgent({ id, data: { agentCode: newCode } }).unwrap();
      showSuccess("Agent referral code updated successfully!");
      setEditCodeModalVisible(false);
      setSelectedAgent(null);
      refetch();
    } catch (err: any) {
      showError(err?.data?.error || "Failed to update agent code");
    }
  };

  const handleToggleStatus = (agent: Agent) => {
    const nextStatus = !agent.isActive;
    Alert.alert(
      "Update Status",
      `Are you sure you want to ${nextStatus ? "activate" : "deactivate"} ${agent.fullName}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: nextStatus ? "Activate" : "Deactivate",
          onPress: async () => {
            try {
              await updateAgent({ id: agent._id, data: { isActive: nextStatus } }).unwrap();
              showSuccess(`Agent ${nextStatus ? "activated" : "deactivated"}`);
              refetch();
            } catch (err: any) {
              showError(err?.data?.error || "Failed to change agent status");
            }
          },
        },
      ]
    );
  };

  const handleDelete = (agent: Agent) => {
    Alert.alert(
      "Delete Agent",
      `Are you sure you want to delete ${agent.fullName} (${agent.agentCode})? This action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteAgent(agent._id).unwrap();
              showSuccess("Agent deleted successfully");
              refetch();
            } catch (err: any) {
              showError(err?.data?.error || "Failed to delete agent");
            }
          },
        },
      ]
    );
  };

  if (isAuthError) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <AdminHeader title="Agents Management" />
        <AuthErrorFallback
          title="Session Expired"
          message="Your administrative session has expired. Please sign in again to view agents."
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
        title="Agents Management"
        subtitle="Manage commission agents and referral codes"
        onRefresh={refetch}
        rightAction={
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={() => setCreateModalVisible(true)}
          >
            <Plus size={16} color="#FFFFFF" />
            <Text style={styles.addBtnText}>Create Agent</Text>
          </TouchableOpacity>
        }
      />

      {/* Summary Header Metrics */}
      <View style={[styles.metricsContainer, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        <View style={styles.metricTile}>
          <Text style={[styles.metricVal, { color: colors.primary }]}>{totalAgents}</Text>
          <Text style={[styles.metricLbl, { color: colors.textTertiary }]}>Agents</Text>
        </View>
        <View style={styles.metricTile}>
          <Text style={[styles.metricVal, { color: colors.info }]}>{totalReferrals}</Text>
          <Text style={[styles.metricLbl, { color: colors.textTertiary }]}>Referrals</Text>
        </View>
        <View style={styles.metricTile}>
          <Text style={[styles.metricVal, { color: colors.success }]}>{totalPaidReferrals}</Text>
          <Text style={[styles.metricLbl, { color: colors.textTertiary }]}>Paid</Text>
        </View>
        <View style={styles.metricTile}>
          <Text style={[styles.metricVal, { color: colors.warningText }]}>₹{totalCommission}</Text>
          <Text style={[styles.metricLbl, { color: colors.textTertiary }]}>Commission</Text>
        </View>
      </View>

      {/* Search Input */}
      <View style={[styles.searchBox, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        <Input
          placeholder="Search by name, email, or agent code..."
          value={search}
          onChangeText={setSearch}
          containerStyle={{ marginBottom: 0 }}
          leftIcon={<Search size={16} color={colors.textTertiary} />}
        />
      </View>

      {/* Agent List */}
      <FlatList
        data={filteredAgents}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <AgentCard
            agent={item}
            onEditCode={(a) => {
              setSelectedAgent(a);
              setEditCodeModalVisible(true);
            }}
            onEdit={(a) => {
              setSelectedAgent(a);
              setEditModalVisible(true);
            }}
            onToggleStatus={handleToggleStatus}
            onDelete={handleDelete}
            actionLoading={isUpdating || isDeleting}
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
                Loading agents...
              </Text>
            </View>
          ) : (
            <View style={styles.centerContainer}>
              <Users size={48} color={colors.textTertiary} />
              <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                No agents found
              </Text>
              <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
                {search ? "No agents match your search term." : "Click Create Agent to onboard new partners."}
              </Text>
              <Button
                title="Create New Agent"
                variant="primary"
                onPress={() => setCreateModalVisible(true)}
                style={{ marginTop: 12 }}
              />
            </View>
          )
        }
      />

      {/* Modals */}
      <CreateAgentModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        onSubmit={handleCreate}
        loading={isCreating}
      />

      <EditAgentModal
        visible={editModalVisible}
        agent={selectedAgent}
        onClose={() => {
          setEditModalVisible(false);
          setSelectedAgent(null);
        }}
        onSubmit={handleUpdate}
        loading={isUpdating}
      />

      <EditAgentCodeModal
        visible={editCodeModalVisible}
        agent={selectedAgent}
        onClose={() => {
          setEditCodeModalVisible(false);
          setSelectedAgent(null);
        }}
        onSubmit={handleUpdateCode}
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
  metricsContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    justifyContent: "space-between",
  },
  metricTile: {
    alignItems: "center",
  },
  metricVal: {
    fontSize: 16,
    fontWeight: "bold",
  },
  metricLbl: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 2,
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

export default AdminAgentsScreen;

