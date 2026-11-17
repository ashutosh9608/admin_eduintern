// src/feature/admin/components/EditVideoModal.tsx

import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X, Edit, Radio } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { TOPICS } from "../../../constants/topics";
import { Video } from "../types/admin.types";
import { extractYouTubeId } from "./VideoCard";

interface EditVideoModalProps {
  visible: boolean;
  video: Video | null;
  onClose: () => void;
  onSubmit: (id: string, data: Partial<Video>) => Promise<void>;
  loading?: boolean;
}

export function EditVideoModal({
  visible,
  video,
  onClose,
  onSubmit,
  loading = false,
}: EditVideoModalProps) {
  const { colors } = useTheme();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [isLive, setIsLive] = useState(false);
  const [urlError, setUrlError] = useState("");

  useEffect(() => {
    if (video) {
      setTitle(video.title || "");
      setDescription(video.description || "");
      setYoutubeUrl(video.youtubeUrl || "");
      setTopic(video.topic || TOPICS[0]);
      setIsLive(video.isLive || false);
      setUrlError("");
    }
  }, [video]);

  if (!video) return null;

  const handleUpdate = async () => {
    if (!title.trim() || !youtubeUrl.trim()) return;

    if (!extractYouTubeId(youtubeUrl.trim())) {
      setUrlError("Invalid YouTube URL or ID format.");
      return;
    }
    setUrlError("");

    await onSubmit(video._id, {
      title: title.trim(),
      description: description.trim(),
      youtubeUrl: youtubeUrl.trim(),
      topic,
      isLive,
    });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.titleRow}>
              <Edit size={20} color={colors.primary} />
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Edit Video / Session
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Input
              label="Session Title *"
              value={title}
              onChangeText={setTitle}
            />

            <Input
              label="YouTube Video / Stream URL *"
              value={youtubeUrl}
              onChangeText={(t) => {
                setYoutubeUrl(t);
                setUrlError("");
              }}
              error={urlError}
            />

            <Input
              label="Description"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
            />

            {/* Live Toggle */}
            <TouchableOpacity
              onPress={() => setIsLive(!isLive)}
              style={styles.checkboxRow}
            >
              <Radio size={18} color={isLive ? colors.danger : colors.textTertiary} />
              <Text style={[styles.checkboxLabel, { color: colors.textPrimary }]}>
                Mark as Active Live Class
              </Text>
            </TouchableOpacity>

            {/* Topic Selector */}
            <Text style={[styles.topicHeading, { color: colors.textPrimary }]}>
              Topic
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.topicsRow}
            >
              {TOPICS.map((t) => {
                const isSelected = topic === t;
                return (
                  <TouchableOpacity
                    key={t}
                    onPress={() => setTopic(t)}
                    style={[
                      styles.topicChip,
                      {
                        backgroundColor: isSelected ? colors.primary : colors.bgTertiary,
                        borderColor: isSelected ? colors.primary : colors.borderPrimary,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.topicText,
                        { color: isSelected ? "#FFFFFF" : colors.textSecondary },
                      ]}
                    >
                      {t}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </ScrollView>

          <View style={[styles.modalFooter, { borderTopColor: colors.borderPrimary }]}>
            <Button
              title="Cancel"
              variant="secondary"
              onPress={onClose}
              style={{ flex: 1 }}
              disabled={loading}
            />
            <Button
              title={loading ? "Saving..." : "Save Changes"}
              variant="primary"
              onPress={handleUpdate}
              loading={loading}
              style={{ flex: 1.5 }}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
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
  modalHeader: {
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
  modalTitle: {
    fontSize: 17,
    fontWeight: "bold",
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 16,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
    paddingVertical: 6,
  },
  checkboxLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  topicHeading: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  topicsRow: {
    flexDirection: "row",
    gap: 8,
    paddingBottom: 16,
  },
  topicChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  topicText: {
    fontSize: 12,
    fontWeight: "500",
  },
  modalFooter: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default EditVideoModal;

