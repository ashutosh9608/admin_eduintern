// src/feature/admin/screens/AdminCashPaymentsScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { CreditCard, CheckCircle2, Clock, Wallet } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import {
  useGetCashPaymentsQuery,
  useApproveOrRejectCashPaymentMutation,
} from "../api/adminApi";
import { AdminHeader } from "../components/AdminHeader";
import { CashPaymentCard } from "../components/CashPaymentCard";
import { RejectPaymentModal } from "../components/RejectPaymentModal";
import { CashPayment } from "../types/admin.types";
import { AuthErrorFallback } from "../../auth/components/AuthErrorFallback";

export function AdminCashPaymentsScreen() {
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();

  const [activeTab, setActiveTab] = useState<"all" | "pending" | "approved">("all");
  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [rejectingStudentId, setRejectingStudentId] = useState<string | null>(null);

  const { data, isLoading, isFetching, error, refetch } = useGetCashPaymentsQuery();
  const isAuthError = (error as any)?.status === 401 || (error as any)?.status === 403;
  const [approveOrReject, { isLoading: isActionLoading }] =
    useApproveOrRejectCashPaymentMutation();

  const payments = data?.payments || [];

  // Metrics
  const totalPending = payments.filter((p) => p.status === "pending").length;
  const totalApproved = payments.filter((p) => p.status === "paid").length;
  const totalAmount = payments.reduce(
    (sum, p) => sum + (p.amount ? p.amount / 100 : 0),
    0
  );

  const filteredPayments = payments.filter((payment) => {
    if (activeTab === "pending") return payment.status === "pending";
    if (activeTab === "approved") return payment.status === "paid";
    return true;
  });

  const handleApprove = async (studentId: string) => {
    try {
      const res = await approveOrReject({
        studentId,
        action: "approve",
      }).unwrap();
      if (res.success) {
        showSuccess("Cash payment approved successfully! Payment ID generated.");
        refetch();
      }
    } catch (err: any) {
      showError(err?.data?.error || "Failed to approve payment");
    }
  };

  const handleOpenReject = (studentId: string) => {
    setRejectingStudentId(studentId);
    setRejectModalVisible(true);
  };

  const handleConfirmReject = async (studentId: string, reason: string) => {
    try {
      const res = await approveOrReject({
        studentId,
        action: "reject",
        rejectionReason: reason,
      }).unwrap();
      if (res.success) {
        showSuccess("Payment rejected.");
        setRejectModalVisible(false);
        setRejectingStudentId(null);
        refetch();
      }
    } catch (err: any) {
      showError(err?.data?.error || "Failed to reject payment");
    }
  };

  if (isAuthError) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <AdminHeader title="Cash Payments" />
        <AuthErrorFallback
          title="Session Expired"
          message="Your administrative session has expired. Please sign in again to review cash payments."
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
        title="Cash Payments"
        subtitle="Review, approve, and verify physical cash submissions"
        onRefresh={refetch}
      />

      {/* Stats Overview Bar */}
      <View style={[styles.statsBar, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        <View style={styles.statTile}>
          <Text style={[styles.statVal, { color: colors.primary }]}>{payments.length}</Text>
          <Text style={[styles.statLbl, { color: colors.textTertiary }]}>Total</Text>
        </View>

        <View style={styles.statTile}>
          <Text style={[styles.statVal, { color: colors.warningText }]}>{totalPending}</Text>
          <Text style={[styles.statLbl, { color: colors.textTertiary }]}>Pending</Text>
        </View>

        <View style={styles.statTile}>
          <Text style={[styles.statVal, { color: colors.success }]}>{totalApproved}</Text>
          <Text style={[styles.statLbl, { color: colors.textTertiary }]}>Approved</Text>
        </View>

        <View style={styles.statTile}>
          <Text style={[styles.statVal, { color: colors.textPrimary }]}>₹{totalAmount.toLocaleString("en-IN")}</Text>
          <Text style={[styles.statLbl, { color: colors.textTertiary }]}>Volume</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={[styles.tabsRow, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        {(["all", "pending", "approved"] as const).map((tab) => {
          const isSelected = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tabBtn,
                isSelected && {
                  borderBottomColor: colors.primary,
                  borderBottomWidth: 2,
                },
              ]}
            >
              <Text
                style={[
                  styles.tabBtnText,
                  {
                    color: isSelected ? colors.primary : colors.textTertiary,
                    fontWeight: isSelected ? "700" : "500",
                  },
                ]}
              >
                {tab === "all" ? "All Payments" : tab === "pending" ? `Pending (${totalPending})` : `Approved (${totalApproved})`}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* List */}
      <FlatList
        data={filteredPayments}
        keyExtractor={(item) => item.studentId}
        renderItem={({ item }) => (
          <CashPaymentCard
            payment={item}
            onApprove={handleApprove}
            onReject={handleOpenReject}
            actionLoading={isActionLoading}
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
                Loading cash payments...
              </Text>
            </View>
          ) : (
            <View style={styles.centerContainer}>
              <CreditCard size={48} color={colors.textTertiary} />
              <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                No {activeTab} cash payments found
              </Text>
              <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
                {activeTab === "pending"
                  ? "All cash payment submissions have been processed!"
                  : "No payment records exist under this view."}
              </Text>
            </View>
          )
        }
      />

      {/* Reject Modal */}
      <RejectPaymentModal
        visible={rejectModalVisible}
        studentId={rejectingStudentId}
        onClose={() => {
          setRejectModalVisible(false);
          setRejectingStudentId(null);
        }}
        onConfirmReject={handleConfirmReject}
        loading={isActionLoading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statsBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  statTile: {
    alignItems: "center",
  },
  statVal: {
    fontSize: 16,
    fontWeight: "bold",
  },
  statLbl: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 2,
  },
  tabsRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  tabBtnText: {
    fontSize: 13,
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

export default AdminCashPaymentsScreen;

