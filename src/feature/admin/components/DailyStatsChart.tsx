// src/feature/admin/components/DailyStatsChart.tsx

import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Card } from "../../../components/ui/Card";
import { DailyData } from "../types/admin.types";

interface DailyStatsChartProps {
  dailyData: DailyData[];
  selectedDateRange: string;
  onDateRangeChange: (range: string) => void;
}

export function DailyStatsChart({
  dailyData,
  selectedDateRange,
  onDateRangeChange,
}: DailyStatsChartProps) {
  const { colors } = useTheme();

  const maxRegistrations = Math.max(
    ...dailyData.map((d) => d.registrations || 0),
    1
  );

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Activity & Trends
          </Text>
          <Text style={[styles.subtitle, { color: colors.textTertiary }]}>
            Registrations, payments & revenue
          </Text>
        </View>

        {/* Date Range Selector */}
        <View style={[styles.rangeContainer, { backgroundColor: colors.bgTertiary }]}>
          {["7d", "30d", "1y", "all"].map((range) => {
            const isSelected = selectedDateRange === range;
            return (
              <Text
                key={range}
                onPress={() => onDateRangeChange(range)}
                style={[
                  styles.rangeBtn,
                  isSelected && {
                    backgroundColor: colors.primary,
                    color: "#FFFFFF",
                  },
                  !isSelected && { color: colors.textSecondary },
                ]}
              >
                {range}
              </Text>
            );
          })}
        </View>
      </View>

      {/* Bar Chart List */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chartScroll}>
        {dailyData.length === 0 ? (
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
            No activity data available for this range
          </Text>
        ) : (
          dailyData.map((item, index) => {
            const barHeight = Math.max(
              ((item.registrations || 0) / maxRegistrations) * 90,
              6
            );
            const dateStr = item._id ? item._id.slice(5) : `#${index + 1}`;

            return (
              <View key={item._id || index} style={styles.barColumn}>
                <Text style={[styles.barVal, { color: colors.textTertiary }]}>
                  {item.registrations || 0}
                </Text>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: barHeight,
                        backgroundColor: colors.primary,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.barDate, { color: colors.textSecondary }]}>
                  {dateStr}
                </Text>
                <Text style={[styles.revenueText, { color: colors.success }]}>
                  ₹{item.revenue || 0}
                </Text>
              </View>
            );
          })
        )}
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  rangeContainer: {
    flexDirection: "row",
    borderRadius: 8,
    padding: 2,
  },
  rangeBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 11,
    fontWeight: "600",
    overflow: "hidden",
  },
  chartScroll: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingVertical: 8,
    gap: 12,
    minHeight: 140,
  },
  barColumn: {
    alignItems: "center",
    width: 44,
  },
  barVal: {
    fontSize: 10,
    fontWeight: "600",
    marginBottom: 4,
  },
  barTrack: {
    height: 90,
    width: 14,
    backgroundColor: "#F1F5F9",
    borderRadius: 7,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    borderRadius: 7,
  },
  barDate: {
    fontSize: 10,
    marginTop: 6,
    fontWeight: "500",
  },
  revenueText: {
    fontSize: 9,
    fontWeight: "700",
    marginTop: 2,
  },
  emptyText: {
    padding: 20,
    fontSize: 13,
    textAlign: "center",
    width: "100%",
  },
});

export default DailyStatsChart;

