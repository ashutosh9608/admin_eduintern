// src/feature/admin/screens/AdminDashboardScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Users,
  CheckCircle2,
  Clock,
  IndianRupee,
  CreditCard,
  Wallet,
  Calendar,
  Award,
  BookOpen,
  GraduationCap,
  Video,
  TrendingUp,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../../auth/hook/useAuth";
import { useGetStatsQuery } from "../api/adminApi";
import { AdminHeader } from "../components/AdminHeader";
import { StatCard } from "../components/StatCard";
import { DailyStatsChart } from "../components/DailyStatsChart";
import { DistributionCard } from "../components/DistributionCard";
import { AuthErrorFallback } from "../../auth/components/AuthErrorFallback";
import { Card } from "../../../components/ui/Card";

export function AdminDashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { currentUser } = useAuth();

  const [session, setSession] = useState("all");
  const [dateRange, setDateRange] = useState("7d");

  const { data, isLoading, isFetching, error, refetch } = useGetStatsQuery({
    session,
    dateRange,
  });

  const stats = data?.stats;
  const availableSessions = stats?.sessions || [];

  const isAuthError =
    (error as any)?.status === 401 || (error as any)?.status === 403;

  if (isAuthError) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <AdminHeader title="Admin Dashboard" />
        <AuthErrorFallback
          title="Session Expired"
          message="Your administrative session has expired or your permissions could not be verified. Please sign in again."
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
        title="Admin Dashboard"
        adminName={currentUser?.fullName || currentUser?.email || ""}
        onRefresh={refetch}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={refetch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      >
        {/* Session Filter Bar */}
        <View style={styles.filterSection}>
          <Text style={[styles.filterLabel, { color: colors.textSecondary }]}>
            Academic Session:
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sessionScroll}
          >
            <TouchableOpacity
              onPress={() => setSession("all")}
              style={[
                styles.sessionChip,
                {
                  backgroundColor: session === "all" ? colors.primary : colors.bgCard,
                  borderColor: session === "all" ? colors.primary : colors.borderPrimary,
                },
              ]}
            >
              <Text
                style={[
                  styles.sessionChipText,
                  { color: session === "all" ? "#FFFFFF" : colors.textPrimary },
                ]}
              >
                All Sessions
              </Text>
            </TouchableOpacity>

            {availableSessions.map((s) => {
              const isSelected = session === s;
              return (
                <TouchableOpacity
                  key={s}
                  onPress={() => setSession(s)}
                  style={[
                    styles.sessionChip,
                    {
                      backgroundColor: isSelected ? colors.primary : colors.bgCard,
                      borderColor: isSelected ? colors.primary : colors.borderPrimary,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.sessionChipText,
                      { color: isSelected ? "#FFFFFF" : colors.textPrimary },
                    ]}
                  >
                    {s}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.textTertiary }]}>
              Loading admin dashboard metrics...
            </Text>
          </View>
        ) : !stats ? (
          <View style={styles.errorContainer}>
            <Text style={[styles.errorText, { color: colors.danger }]}>
              Unable to load statistics. Please pull down to retry.
            </Text>
          </View>
        ) : (
          <>
            {/* Quick Navigation Cards */}
            <View style={styles.navGrid}>
              <TouchableOpacity
                style={[styles.navTile, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}
                onPress={() => router.push("/(app)/students" as any)}
              >
                <Users size={20} color={colors.primary} />
                <Text style={[styles.navTileText, { color: colors.textPrimary }]}>Students</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.navTile, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}
                onPress={() => router.push("/(app)/faculty" as any)}
              >
                <GraduationCap size={20} color={colors.primary} />
                <Text style={[styles.navTileText, { color: colors.textPrimary }]}>Faculty</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.navTile, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}
                onPress={() => router.push("/(app)/agents" as any)}
              >
                <Award size={20} color={colors.primary} />
                <Text style={[styles.navTileText, { color: colors.textPrimary }]}>Agents</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.navTile, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}
                onPress={() => router.push("/(app)/classes" as any)}
              >
                <Video size={20} color={colors.primary} />
                <Text style={[styles.navTileText, { color: colors.textPrimary }]}>Classes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.navTile, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}
                onPress={() => router.push("/(app)/cash-payments" as any)}
              >
                <Wallet size={20} color={colors.primary} />
                <Text style={[styles.navTileText, { color: colors.textPrimary }]}>Cash Pay</Text>
              </TouchableOpacity>
            </View>

            {/* Primary Metrics Grid */}
            <View style={styles.grid2}>
              <StatCard
                title="Total Students"
                value={stats.totalStudents || 0}
                subtitle={`${stats.paidStudents || 0} paid • ${stats.unpaidStudents || 0} pending`}
                icon={<Users size={16} color={colors.primary} />}
                accentColor={colors.primary}
              />
              <StatCard
                title="Total Revenue"
                value={`₹${stats.totalRevenue ? (stats.totalRevenue / 100).toLocaleString("en-IN") : 0}`}
                subtitle={`Online: ₹${stats.razorpayRevenue ? (stats.razorpayRevenue / 100).toLocaleString("en-IN") : 0}`}
                icon={<IndianRupee size={16} color={colors.success} />}
                accentColor={colors.success}
              />
            </View>

            {/* Daily Stats Grid */}
            <View style={styles.grid3}>
              <StatCard
                title="Today Reg."
                value={stats.dailyRegistrations || 0}
                icon={<Calendar size={14} color={colors.info} />}
                accentColor={colors.info}
              />
              <StatCard
                title="Today Paid"
                value={stats.dailyPaid || 0}
                icon={<CheckCircle2 size={14} color={colors.success} />}
                accentColor={colors.success}
              />
              <StatCard
                title="Today Rev."
                value={`₹${stats.dailyRevenue ? (stats.dailyRevenue / 100).toLocaleString("en-IN") : 0}`}
                icon={<TrendingUp size={14} color={colors.primary} />}
                accentColor={colors.primary}
              />
            </View>

            {/* Payment Method Breakdown Card */}
            <Card style={styles.paymentCard}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
                Payment Channels Breakdown
              </Text>
              <View style={styles.paymentRows}>
                <View style={[styles.paymentMethodItem, { backgroundColor: colors.bgPrimary }]}>
                  <CreditCard size={18} color={colors.info} />
                  <View style={styles.paymentMethodInfo}>
                    <Text style={[styles.methodName, { color: colors.textPrimary }]}>
                      Razorpay Online
                    </Text>
                    <Text style={[styles.methodCount, { color: colors.textTertiary }]}>
                      {stats.razorpayStudents || 0} students
                    </Text>
                  </View>
                  <Text style={[styles.methodRevenue, { color: colors.success }]}>
                    ₹{stats.razorpayRevenue ? (stats.razorpayRevenue / 100).toLocaleString("en-IN") : 0}
                  </Text>
                </View>

                <View style={[styles.paymentMethodItem, { backgroundColor: colors.bgPrimary }]}>
                  <Wallet size={18} color={colors.warning} />
                  <View style={styles.paymentMethodInfo}>
                    <Text style={[styles.methodName, { color: colors.textPrimary }]}>
                      Cash Payments
                    </Text>
                    <Text style={[styles.methodCount, { color: colors.textTertiary }]}>
                      {stats.cashStudents || 0} students
                    </Text>
                  </View>
                  <Text style={[styles.methodRevenue, { color: colors.success }]}>
                    ₹{stats.cashRevenue ? (stats.cashRevenue / 100).toLocaleString("en-IN") : 0}
                  </Text>
                </View>
              </View>
            </Card>

            {/* Activity Chart & Trends */}
            <DailyStatsChart
              dailyData={stats.dailyData || []}
              selectedDateRange={dateRange}
              onDateRangeChange={setDateRange}
            />

            {/* Agent Performance Summary */}
            <Card style={styles.agentSummaryCard}>
              <View style={styles.agentHeader}>
                <Award size={18} color={colors.primary} />
                <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
                  Agent Network Overview
                </Text>
              </View>
              <View style={styles.agentStatsGrid}>
                <View style={styles.agentStatItem}>
                  <Text style={[styles.agentStatVal, { color: colors.primary }]}>
                    {stats.totalAgents || 0}
                  </Text>
                  <Text style={[styles.agentStatLbl, { color: colors.textTertiary }]}>
                    Active Agents
                  </Text>
                </View>
                <View style={styles.agentStatItem}>
                  <Text style={[styles.agentStatVal, { color: colors.info }]}>
                    {stats.totalAgentReferrals || 0}
                  </Text>
                  <Text style={[styles.agentStatLbl, { color: colors.textTertiary }]}>
                    Total Referrals
                  </Text>
                </View>
                <View style={styles.agentStatItem}>
                  <Text style={[styles.agentStatVal, { color: colors.success }]}>
                    {stats.totalPaidAgentReferrals || 0}
                  </Text>
                  <Text style={[styles.agentStatLbl, { color: colors.textTertiary }]}>
                    Paid Referrals
                  </Text>
                </View>
                <View style={styles.agentStatItem}>
                  <Text style={[styles.agentStatVal, { color: colors.warningText }]}>
                    ₹{stats.totalAgentCommission || 0}
                  </Text>
                  <Text style={[styles.agentStatLbl, { color: colors.textTertiary }]}>
                    Commission
                  </Text>
                </View>
              </View>
            </Card>

            {/* Distribution Cards */}
            <DistributionCard
              title="Students by University"
              subtitle="Breakdown of student registrations per university"
              items={stats.studentsByUniversity || []}
            />

            <DistributionCard
              title="Students by College"
              subtitle="Top colleges by student volume"
              items={stats.studentsByCollege || []}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  filterSection: {
    marginBottom: 14,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 6,
  },
  sessionScroll: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 2,
  },
  sessionChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  sessionChipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  navGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 6,
  },
  navTile: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
  },
  navTileText: {
    fontSize: 10,
    fontWeight: "700",
  },
  grid2: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  grid3: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  paymentCard: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 12,
  },
  paymentRows: {
    gap: 10,
  },
  paymentMethodItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    gap: 12,
  },
  paymentMethodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 13,
    fontWeight: "600",
  },
  methodCount: {
    fontSize: 11,
    marginTop: 2,
  },
  methodRevenue: {
    fontSize: 15,
    fontWeight: "700",
  },
  agentSummaryCard: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },
  agentHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  agentStatsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  agentStatItem: {
    alignItems: "center",
  },
  agentStatVal: {
    fontSize: 18,
    fontWeight: "bold",
  },
  agentStatLbl: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 2,
  },
  loadingContainer: {
    padding: 40,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  errorContainer: {
    padding: 40,
    alignItems: "center",
  },
  errorText: {
    fontSize: 14,
    textAlign: "center",
  },
});

export default AdminDashboardScreen;

