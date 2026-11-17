// src/feature/admin/components/VideoCard.tsx

import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Linking } from "react-native";
import {
  Video as VideoIcon,
  Radio,
  Play,
  Edit,
  Trash2,
  ExternalLink,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Video } from "../types/admin.types";

interface VideoCardProps {
  video: Video;
  onToggleLive: (video: Video) => void;
  onEdit: (video: Video) => void;
  onDelete: (video: Video) => void;
  toggling?: boolean;
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/shorts\/)([^&\n?#]+)/,
    /youtube\.com\/live\/([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1] && match[1].length === 11) {
      return match[1];
    }
  }
  const idMatch = url.match(/[a-zA-Z0-9_-]{11}/);
  return idMatch ? idMatch[0] : null;
}

export function VideoCard({
  video,
  onToggleLive,
  onEdit,
  onDelete,
  toggling = false,
}: VideoCardProps) {
  const { colors } = useTheme();

  const youtubeId = extractYouTubeId(video.youtubeUrl);
  const thumbnailUrl = youtubeId
    ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
    : null;

  const openYouTube = () => {
    if (video.youtubeUrl) {
      Linking.openURL(video.youtubeUrl);
    }
  };

  return (
    <Card style={styles.card}>
      {/* Thumbnail or Video Placeholder */}
      <TouchableOpacity
        style={styles.thumbnailContainer}
        onPress={openYouTube}
        activeOpacity={0.8}
      >
        {thumbnailUrl ? (
          <Image
            source={{ uri: thumbnailUrl }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.placeholder, { backgroundColor: colors.bgTertiary }]}>
            <VideoIcon size={32} color={colors.textTertiary} />
          </View>
        )}

        {/* Play Overlay */}
        <View style={styles.playOverlay}>
          <Play size={20} color="#FFFFFF" fill="#FFFFFF" />
        </View>

        {/* Live Badge */}
        <View style={styles.badgeOverlay}>
          <Badge
            label={video.isLive ? "LIVE NOW" : "RECORDED"}
            variant={video.isLive ? "live" : "neutral"}
          />
        </View>
      </TouchableOpacity>

      {/* Title & Topic */}
      <View style={styles.content}>
        <View style={styles.topicRow}>
          <Badge label={video.topic} variant="primary" />
          <TouchableOpacity onPress={openYouTube} style={styles.linkBtn}>
            <ExternalLink size={13} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={2}>
          {video.title}
        </Text>

        {video.description ? (
          <Text style={[styles.description, { color: colors.textTertiary }]} numberOfLines={2}>
            {video.description}
          </Text>
        ) : null}
      </View>

      {/* Actions Toolbar */}
      <View style={[styles.actionsRow, { borderTopColor: colors.borderPrimary }]}>
        <TouchableOpacity
          style={[
            styles.actionBtn,
            { backgroundColor: video.isLive ? colors.warningBg : colors.dangerBg },
          ]}
          onPress={() => onToggleLive(video)}
          disabled={toggling}
        >
          <Radio size={14} color={video.isLive ? colors.warningText : colors.danger} />
          <Text
            style={[
              styles.actionBtnText,
              { color: video.isLive ? colors.warningText : colors.dangerText },
            ]}
          >
            {video.isLive ? "End Live" : "Go Live"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.infoBg }]}
          onPress={() => onEdit(video)}
        >
          <Edit size={14} color={colors.info} />
          <Text style={[styles.actionBtnText, { color: colors.infoText }]}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.dangerBg }]}
          onPress={() => onDelete(video)}
        >
          <Trash2 size={14} color={colors.danger} />
        </TouchableOpacity>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0,
    borderRadius: 14,
    marginBottom: 14,
    overflow: "hidden",
  },
  thumbnailContainer: {
    width: "100%",
    height: 160,
    backgroundColor: "#000",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  playOverlay: {
    position: "absolute",
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeOverlay: {
    position: "absolute",
    top: 10,
    left: 10,
  },
  content: {
    padding: 14,
    gap: 6,
  },
  topicRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  linkBtn: {
    padding: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
    lineHeight: 20,
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: 12,
    borderTopWidth: 1,
    gap: 8,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    gap: 5,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: "600",
  },
});

export default VideoCard;

