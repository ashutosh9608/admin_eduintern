// src/feature/admin/components/DistributionCard.tsx

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Card } from "../../../components/ui/Card";

interface DistributionItem {
  _id: string;
  count: number;
  totalAmount: number;
}

interface DistributionCardProps {
  title: string;
  subtitle: string;
  items: DistributionItem[];
  emptyMessage?: string;
}

export function DistributionCard({
  title,
  subtitle,
  items,
  emptyMessage = "No distribution data available",
}: DistributionCardProps) {
  const { colors } = useTheme();

  const maxCount = Math.max(...items.map((i) => i.count || 0), 1);

  return (
    <Card style={styles.card}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: colors.textTertiary }]}>
        {subtitle}
      </Text>

      <View style={styles.list}>
        {items.length === 0 ? (
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
            {emptyMessage}
          </Text>
        ) : (
          items.slice(0, 8).map((item, index) => {
            const percentage = Math.round(((item.count || 0) / maxCount) * 100);

            return (
              <View key={item._id || index} style={styles.itemRow}>
                <View style={styles.infoRow}>
                  <Text
                    style={[styles.itemName, { color: colors.textPrimary }]}
                    numberOfLines={1}
                  >
                    {item._id || "Unknown"}
                  </Text>
                  <Text style={[styles.itemCount, { color: colors.primary }]}>
                    {item.count} students (₹{item.totalAmount ? (item.totalAmount / 100).toFixed(0) : 0})
                  </Text>
                </View>

                {/* Progress Bar */}
                <View style={[styles.progressTrack, { backgroundColor: colors.bgTertiary }]}>
                  <View
                    style={[
                      styles.progressBar,
                      {
                        width: `${percentage}%`,
                        backgroundColor: colors.primary,
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
    marginBottom: 14,
  },
  list: {
    gap: 12,
  },
  itemRow: {
    gap: 4,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemName: {
    fontSize: 13,
    fontWeight: "600",
    flex: 1,
    marginRight: 8,
  },
  itemCount: {
    fontSize: 12,
    fontWeight: "700",
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 3,
  },
  emptyText: {
    fontSize: 13,
    textAlign: "center",
    paddingVertical: 12,
  },
});

export default DistributionCard;

